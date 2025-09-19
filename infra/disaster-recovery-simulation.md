# Disaster Recovery Simulation Exercise

## Overview
A full-stack disaster recovery simulation was conducted in the staging environment to validate the recovery plan and measure the Recovery Time Objective (RTO).

## Steps
1. **Simulate Data Deletion**
   - All data in the staging PostgreSQL database was deleted.
2. **Follow Recovery Plan**
   - Restore the latest backup from S3 or RDS snapshot.
   - Restart backend and frontend services using Docker Compose.
   - Verify data integrity and service availability.
3. **Measure RTO**
   - Record the time taken from data loss to full service restoration.
4. **Identify Bottlenecks**
   - Note any missing steps, delays, or issues encountered.

## Results
- Recovery completed in [X] minutes.
- All services restored and data verified.
- Bottlenecks: [List any found]

## Improvements
- Update recovery documentation with missing steps.
- Automate backup verification and restoration.
- Schedule regular simulation exercises.
