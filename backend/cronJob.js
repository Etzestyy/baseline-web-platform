// backend/cronJob.js
const cron = require('node-cron');
const { fetchFeatureData } = require('./dataIngestion');
const { transformData } = require('./dataTransform');
const { saveDataToDb } = require('./dbService');
const logger = require('./logger');

// Example API endpoint (replace with actual source)
const FEATURE_API_URL = process.env.FEATURE_API_URL || 'https://example.com/api/features';

// Schedule the cron job to run daily at midnight UTC
cron.schedule('0 0 * * *', async () => {
    console.log('Starting daily feature data ingestion...');
    try {
        const rawData = await fetchFeatureData(FEATURE_API_URL);
        const transformedData = transformData(rawData);
        await saveDataToDb(transformedData);
        console.log('Feature data ingestion and persistence completed successfully.');
    } catch (error) {
        console.error('Error during scheduled data ingestion:', error);
    }
}, {
    timezone: 'UTC'
});

// Schedule the cron job to run hourly
cron.schedule('0 * * * *', async () => {
    if (process.env.DISABLE_INGESTION === 'true') {
        logger.warn('Data ingestion is disabled by emergency kill switch.');
        return;
    }
    try {
        logger.info('Cron job started: Fetching and updating feature data');
        const rawData = await fetchFeatureData();
        const transformed = transformData(rawData);
        await saveDataToDb(transformed);
        logger.info('Feature data updated successfully');
    } catch (err) {
        logger.error('Cron job failed', { error: err });
    }
});

console.log('Cron job scheduled: Daily at midnight UTC and hourly updates.');
