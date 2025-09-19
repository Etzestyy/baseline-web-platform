const express = require('express');
const router = express.Router();
const { db } = require('./dbService');
const authMiddleware = require('./authMiddleware');

// POST /api/features/submit
router.post('/submit', authMiddleware, async (req, res) => {
  const { name, status, browser } = req.body;
  const userId = req.user.id;
  await db('pending_features').insert({ name, status, browser, submitted_by: userId });
  res.status(201).json({ message: 'Feature submitted for review' });
});

// GET /api/features/pending (admin only)
router.get('/pending', authMiddleware, async (req, res) => {
  // Add admin check as needed
  const pending = await db('pending_features').where({ reviewed: false });
  res.json(pending);
});

// PUT /api/features/review/:id (admin only)
router.put('/review/:id', authMiddleware, async (req, res) => {
  // Add admin check as needed
  const { approved } = req.body;
  await db('pending_features').where({ id: req.params.id }).update({ reviewed: true, approved });
  res.json({ message: 'Feature review updated' });
});

module.exports = router;
