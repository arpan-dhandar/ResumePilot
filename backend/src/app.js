const express = require('express');
const authRouter = require('./routes/auth.route.js');
const cookieParser = require('cookie-parser');
const cors = require('cors');


const app = express();

app.use(cors({
  origin: 'http://localhost:5173', // Replace with your frontend URL
  credentials: true, // Allow cookies to be sent
}));

// Middleware
app.use(express.json());


app.use(cookieParser());

// Routes
app.use('/api/auth', authRouter);

// Health check / Root route
app.get('/', (_req, res) => {
  res.json({ message: 'ResumePilot API is running' });
});

module.exports = app;