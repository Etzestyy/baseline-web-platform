const { db } = require('./dbService');
const logger = require('./logger');

async function generateFeatureUsageReport() {
  try {
    const features = await db('web_features').select('name', 'usage_count');
    logger.info('Feature usage report generated', { features });
    return features;
  } catch (err) {
    logger.error('Failed to generate feature usage report', { error: err });
    throw err;
  }
}

module.exports = { generateFeatureUsageReport };
