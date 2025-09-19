const express = require('express');
const router = express.Router();
const authMiddleware = require('./authMiddleware');
const { generateApiKey, revokeApiKey, listApiKeys } = require('./apiKeyService');

// GET /api/api-keys
router.get('/', authMiddleware, async (req, res) => {
  const keys = await listApiKeys(req.user.id);
  res.json(keys);
});

// POST /api/api-keys
router.post('/', authMiddleware, async (req, res) => {
  const apiKey = await generateApiKey(req.user.id);
  res.json({ apiKey });
});

// DELETE /api/api-keys
router.delete('/', authMiddleware, async (req, res) => {
  const { apiKey } = req.body;
  await revokeApiKey(req.user.id, apiKey);
  res.json({ message: 'API key revoked' });
});

module.exports = router;
