const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const tokenBlacklistModel = require('../models/blacklist.model'); // match your filename

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 60 * 60 * 1000,
};

const isFilled = (value) => typeof value === 'string' && value.trim() !== '';

function sendAuthResponse(res, status, message, user) {
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.cookie('token', token, cookieOptions);

  return res.status(status).json({
    message,
    user: { id: user._id, username: user.username, email: user.email },
  });
}

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
async function registerUserController(req, res) {
  try {
    const { username, email, password } = req.body || {};

    if (![username, email, password].every(isFilled)) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // bcrypt only uses the first 72 bytes of a password
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return res.status(400).json({ message: 'Password must be 8 to 72 characters' });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await userModel.findOne({
      $or: [{ username: cleanUsername }, { email: cleanEmail }],
    });

    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username: cleanUsername,
      email: cleanEmail,
      password: hash,
    });

    return sendAuthResponse(res, 201, 'User registered successfully', user);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'User already exists' });
    }
    console.error(error);
    return res.status(500).json({ message: 'Unable to register account.' });
  }
}

/**
 * @route POST /api/auth/login
 * @description Login an existing user
 * @access Public
 */
async function loginUserController(req, res) {
  try {
    const { email, password } = req.body || {};

    if (![email, password].every(isFilled)) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await userModel
      .findOne({ email: email.trim().toLowerCase() })
      .select('+password');

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    return sendAuthResponse(res, 200, 'Login successful', user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Unable to login.' });
  }
}

/**
 * @route POST /api/auth/logout
 * @access Public
 * @description Logout a user and blacklist the token
 */
async function logoutUserController(req, res) {
  try {
    const token = req.cookies?.token;

    if (token) {
      await tokenBlacklistModel.create({ token });
    }

    res.clearCookie('token');

    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Unable to logout.' });
  }
}


/**
 * @route POST /api/auth/get-me
 * @description Get the currently logged-in user's information
 * @access Private
 */
async function getMeController(req, res){

    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: 'User fetched successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
})
}
 

module.exports = { registerUserController, loginUserController, logoutUserController, getMeController };


