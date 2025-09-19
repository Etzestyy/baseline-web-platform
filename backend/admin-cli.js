#!/usr/bin/env node
const { Command } = require('commander');
const { fetchFeatureData } = require('./dataIngestion');
const { transformData } = require('./dataTransform');
const { saveDataToDb } = require('./dbService');
const { db } = require('./dbService');

const program = new Command();

program
  .command('ingest:run')
  .description('Manually trigger data ingestion')
  .action(async () => {
    const rawData = await fetchFeatureData();
    const transformed = transformData(rawData);
    await saveDataToDb(transformed);
    console.log('Data ingestion complete');
  });

program
  .command('db:status')
  .description('Check database connection status')
  .action(async () => {
    try {
      await db.raw('SELECT 1');
      console.log('Database connection OK');
    } catch (err) {
      console.error('Database connection failed:', err.message);
    }
  });

program.parse(process.argv);
