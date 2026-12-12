
const express = require("express");
const client = require("prom-client");

const app = express();

// Middleware
app.use(express.json());

// Prometheus metrics
const register = new client.Registry();

client.collectDefaultMetrics({
  register,
  prefix: "devsecfinops_",
});

// Custom HTTP request counter
const httpRequestsTotal = new client.Counter({
  name: "devsecfinops_http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status"],
  registers: [register],
});

// Track HTTP requests
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequestsTotal.inc({
      method: req.method,
      route: req.route?.path || req.path,
      status: String(res.statusCode),
    });
  });

  next();
});

// Home endpoint
app.get("/", (req, res) => {
  res.json({
    application: "AWS DevSecFinOps",
    description: "Cloud Security and Cost Optimization Platform",
    status: "running",
    version: "1.0.0",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Prometheus metrics
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

module.exports = app;
