const express = require('express');
const authRouter = require('./routes/authRouter');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);

// Health check / Root route
app.get('/', (_req, res) => {
  res.json({ message: 'ResumePilot API is running' });
});

module.exports = app;