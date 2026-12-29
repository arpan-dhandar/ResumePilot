const userModel = require('../models/user.model');

/**
 * @name registerUserController
 * @description Controller function to handle user registration
 * @route POST /api/auth/register
 * @access Public
 */
async function registerUserController(req, res) {
  try {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const isUserAlreadyExists = await userModel.findOne({ 
        $or: [{ username }, { email }]
     });

     if(isUserAlreadyExists) {
        return res.status(400).json({ message: 'User already exists' });
     }

  } catch (error) {
    return res.status(500).json({ message: 'Unable to register account.' });
  }
}