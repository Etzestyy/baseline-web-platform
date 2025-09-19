// AWS Lambda handler for feature status query
const { db } = require('./dbService');

exports.handler = async (event) => {
  const featureId = event.featureId;
  try {
    const feature = await db('web_features').where({ id: featureId }).select('id', 'name', 'status').first();
    if (!feature) {
      return { statusCode: 404, body: JSON.stringify({ error: 'Feature not found' }) };
    }
    return { statusCode: 200, body: JSON.stringify({ id: feature.id, name: feature.name, status: feature.status }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) };
  }
};
