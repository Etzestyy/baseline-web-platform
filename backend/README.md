# Baseline Web Platform Backend

## Overview
Node.js/Express backend for ingesting, transforming, and serving Baseline web feature data. Includes authentication, caching, real-time updates, and monitoring.

## Key Features
- REST API for web feature data
- JWT authentication
- Redis caching
- Real-time updates via socket.io
- Automated data ingestion and transformation
- Security audit and ethical data policy
- Monitoring with Prometheus/Grafana

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start PostgreSQL and Redis (see docker-compose.yml)
3. Run the backend:
   ```bash
   npm start
   ```
4. Run tests:
   ```bash
   npm test
   ```

## API Documentation
See `openapi.yml` for full API spec.

## Security & Ethics
- See `security-audit-checklist.md` and `ethical-policy.md` for compliance.

## Logging
- Winston logger writes to `logs/error.log` and `logs/combined.log`.

## Cron Job
- Automated data refresh runs hourly via `cronJob.js`.
