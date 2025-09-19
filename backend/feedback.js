const express = require('express');
const router = express.Router();
const { db } = require('./dbService');
const authMiddleware = require('./authMiddleware');
const { sendAdminEmail } = require('./emailService');

// POST /api/feedback
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { type, content } = req.body;
    const userId = req.user.id;
    await db('feedback').insert({ user_id: userId, type, content });
    await sendAdminEmail('New User Feedback', `Type: ${type}\nContent: ${content}`);
    res.status(201).json({ message: 'Feedback submitted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

module.exports = router;
