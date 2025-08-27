const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const token = generateToken(user._id);
    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        cafeteria: user.cafeteria
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

exports.register = async (req, res) => {
  try {
    const { username, password, role, cafeteria } = req.body;

    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: 'Usuário já existe' });
    }

    const user = await User.create({
      username,
      password,
      role,
      cafeteria
    });

    const token = generateToken(user._id);
    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        cafeteria: user.cafeteria
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};