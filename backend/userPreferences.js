const express = require('express');
const router = express.Router();
const { db } = require('./dbService');
const authMiddleware = require('./authMiddleware');

// PUT /api/users/preferences
router.put('/', authMiddleware, async (req, res) => {
  const { preferred_browser, preferred_status } = req.body;
  const userId = req.user.id;
  await db('user_preferences')
    .insert({ user_id: userId, preferred_browser, preferred_status })
    .onConflict('user_id')
    .merge();
  res.json({ message: 'Preferences saved' });
});

// GET /api/users/preferences
router.get('/', authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const prefs = await db('user_preferences').where({ user_id: userId }).first();
  res.json(prefs || {});
});

module.exports = router;
