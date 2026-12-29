const express = require('express');
const authController = require('../controllers/auth.controller.js');
const authRouter = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login an existing user
 * @access Public
 */
authRouter.post("/api/login", authController.loginUserController);

module.exports = authRouter; 