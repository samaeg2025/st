const express = require('express');
const router = express.Router();
const llmService = require('../services/llmService');
const characterRoutes = require('./characters');
const storyRoutes = require('./stories');
const wrestlingRoutes = require('./wrestling');
const settingsRoutes = require('./settings');

// Root path
router.get("/", (req, res) => {
  res.status(200).send("Welcome to Your Backend API!");
});

// Ping route to check server status
router.get("/ping", (req, res) => {
  res.status(200).send("pong");
});

// Route to interact with Gemini AI
router.post("/ask-gemini", async (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).send({ error: 'Message is required' });
  }

  try {
    const response = await llmService.sendRequestToGemini(message);
    res.status(200).send({ response });
  } catch (error) {
    res.status(500).send({ error: 'Failed to interact with Gemini' });
  }
});

router.use('/characters', characterRoutes);
router.use('/stories', storyRoutes);
router.use('/wrestling', wrestlingRoutes);
router.use('/settings', settingsRoutes);

module.exports = router;
