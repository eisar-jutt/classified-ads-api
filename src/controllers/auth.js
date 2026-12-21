const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { fail } = require('../utils');

const send = (res, status, user) => res.status(status).json({
  success: true,
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user,
});

exports.register = async (req, res) => {
  const data = { ...req.data };
  if (data.email === process.env.ADMIN_EMAIL?.toLowerCase()) data.role = 'admin';
  send(res, 201, await User.create({ ...data, password: await bcrypt.hash(data.password, 10) }));
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.data.email }).select('+password');
  if (!user || !(await bcrypt.compare(req.data.password, user.password))) fail(401, 'Invalid email or password');
  send(res, 200, user);
};
