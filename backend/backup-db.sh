#!/bin/bash
# Automated PostgreSQL backup script
DATE=$(date +"%Y-%m-%d_%H-%M-%S")
PGUSER=postgres
PGDATABASE=baseline_db
PGHOST=localhost
PGPASSWORD=yourpassword
BACKUP_FILE="/tmp/${PGDATABASE}_backup_${DATE}.sql"

pg_dump -U $PGUSER -h $PGHOST $PGDATABASE > $BACKUP_FILE
aws s3 cp $BACKUP_FILE s3://your-s3-bucket/backups/
rm $BACKUP_FILE
