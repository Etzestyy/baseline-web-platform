const { db } = require('./dbService');
const logger = require('./logger');
const cron = require('node-cron');

cron.schedule('0 3 * * *', async () => {
  try {
    const threshold = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000); // 90 days ago
    const staleFeatures = await db('web_features').where('status_date', '<', threshold);
    if (staleFeatures.length > 0) {
      logger.warn(`Stale features detected: ${staleFeatures.map(f => f.name).join(', ')}`);
      // TODO: Send notification to team (e.g., Slack, email)
    }
  } catch (err) {
    logger.error('Stale data check failed', { error: err });
  }
});
