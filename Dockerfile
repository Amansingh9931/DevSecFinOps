
# Use official Node.js LTS image
FROM node:22-alpine

RUN npm install --global npm@latest

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source
COPY src/ ./src/

# set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Run as non-root user
USER node

# Expose application port
EXPOSE 3000

# Container health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Start application
CMD ["npm", "start"]
