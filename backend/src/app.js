const express = require('express');
const authRouter = require('./routes/auth.route.js');

const app = express();

// Middleware
app.use(express.json());

const cookieParser = require('cookie-parser');

app.use(cookieParser());

// Routes
app.use('/api/auth', authRouter);

// Health check / Root route
app.get('/', (_req, res) => {
  res.json({ message: 'ResumePilot API is running' });
});

module.exports = app;