# Automated Database Backup

## Overview
A daily backup of the PostgreSQL database is performed using a shell script and stored in an S3 bucket.

## Setup
1. Edit `backup-db.sh` with your database credentials and S3 bucket name.
2. Make the script executable:
   ```bash
   chmod +x backup-db.sh
   ```
3. Add a cron job to run the script daily:
   ```bash
   0 2 * * * /path/to/backup-db.sh
   ```
4. Verify backups in your S3 bucket.

## Notes
- For AWS RDS, enable automated snapshots in the AWS console.
- Monitor backup success and failures via email or monitoring tools.
