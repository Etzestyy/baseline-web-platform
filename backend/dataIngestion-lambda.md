# Serverless Data Ingestion

## Overview
The daily data ingestion and transformation process is migrated to a serverless function (AWS Lambda).

## Steps
1. Package `dataIngestion-lambda.js` and dependencies for deployment to AWS Lambda.
2. Configure AWS EventBridge (or CloudWatch Events) to trigger the Lambda daily at midnight.
3. Lambda connects to the hosted PostgreSQL database, fetches and transforms feature data, and performs upsert.
4. Function shuts down after completion, reducing operational overhead and cost.

## Notes
- See `dataIngestion-lambda.js` for the handler implementation.
- Update IAM roles to allow DB access.
- Monitor Lambda execution and failures via AWS CloudWatch.
