const { registerUser, loginUser, getProfile } = require('../services/authService');
const ErrorResponse = require('../utils/ErrorResponse');

const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      success: true,
      token: user.token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await loginUser(email, password);
    res.status(200).json({
      success: true,
      token: user.token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    next(new ErrorResponse(error.message, 401));
  }
};

const profile = async (req, res, next) => {
  try {
    const user = await getProfile(req.user.id);
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, profile };
