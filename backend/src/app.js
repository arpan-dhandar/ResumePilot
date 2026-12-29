const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Health check / Root route
app.get('/', (_req, res) => {
  res.json({ message: 'ResumePilot API is running' });
});

module.exports = app;