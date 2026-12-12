
const request = require("supertest");
const app = require("../src/app");

describe("DevSecFinOps API Tests", () => {

  test("Home endpoint should return application details", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.application).toBe("AWS DevSecFinOps");
    expect(response.body.status).toBe("running");
  });

  test("Health endpoint should return healthy status", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("healthy");
  });

  test("Metrics endpoint should return Prometheus metrics", async () => {
    const response = await request(app).get("/metrics");

    expect(response.statusCode).toBe(200);
    expect(response.text).toContain("devsecfinops_http_requests_total");
  });

});
