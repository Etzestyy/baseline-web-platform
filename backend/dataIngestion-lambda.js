// AWS Lambda handler for data ingestion
const { fetchFeatureData } = require('./dataIngestion');
const { transformData } = require('./dataTransform');
const { saveDataToDb } = require('./dbService');

exports.handler = async (event) => {
  try {
    const rawData = await fetchFeatureData();
    const transformed = transformData(rawData);
    await saveDataToDb(transformed);
    return { statusCode: 200, body: 'Data ingestion complete' };
  } catch (err) {
    return { statusCode: 500, body: 'Data ingestion failed: ' + err.message };
  }
};
