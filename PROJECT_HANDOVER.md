# Project Handover Document: Baseline Web Platform

## Architecture Diagram
- Monorepo structure: backend, frontend, infra, cms
- Key services: Express API, GraphQL, WebSocket, Redis, PostgreSQL, Strapi CMS

## Database Schema
- See `backend/schema.sql` for all tables
- Migration scripts in `backend/migrations/`

## API Endpoints
- REST: `/api/features`, `/api/features/:id`, `/api/lint`, `/api/feedback`, `/api/api-keys`, etc.
- GraphQL: `/graphql`
- WebSocket: `/ws`

## Deployment Guide
- Use `docker-compose.yml` for local and production deployment
- CI/CD via GitHub Actions workflows
- Infrastructure as code: Terraform files in `infra/`

## Monitoring & Alerting
- Prometheus and Grafana dashboards (`infra/`)
- Sentry for error tracking

## Troubleshooting FAQ
- Common issues and solutions for backend, frontend, database, and deployment
- See `README.md` and docs for more details
