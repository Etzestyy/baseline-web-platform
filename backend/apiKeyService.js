const { db } = require('./dbService');
const bcrypt = require('bcrypt');

async function generateApiKey(userId) {
  const apiKey = require('crypto').randomBytes(32).toString('hex');
  const keyHash = await bcrypt.hash(apiKey, 10);
  await db('api_keys').insert({ user_id: userId, key_hash: keyHash });
  return apiKey;
}

async function revokeApiKey(userId, apiKey) {
  const keyHash = await bcrypt.hash(apiKey, 10);
  await db('api_keys').where({ user_id: userId, key_hash: keyHash }).update({ revoked: true });
}

async function listApiKeys(userId) {
  return db('api_keys').where({ user_id: userId });
}

module.exports = { generateApiKey, revokeApiKey, listApiKeys };
