const express = require('express');
const { rateLimit } = require('express-rate-limit');
const authController = require('../controllers/auth.controller.js');
const authMiddleware = require('../middlewares/auth.middleware.js');

const authRouter = express.Router();

// Max 10 login attempts per IP every 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: 'Too many login attempts. Try again later.' },
});

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post('/register', authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login an existing user
 * @access Public
 */
authRouter.post('/login', loginLimiter, authController.loginUserController);

/**
 * @route POST /api/auth/logout
 * @desc Logout a user and blacklist the token
 * @access Public
 */
authRouter.post('/logout', authController.logoutUserController);
 

/**
 * @route POST /api/auth/get-me
 * @desc Get the currently logged-in user's information
 * @access Private
 */
authRouter.post('/get-me', authMiddleware.authUser, authController.getMeController);
   

module.exports = authRouter;