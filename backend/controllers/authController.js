const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const validate = require('../utils/validate');

const signToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d', algorithm: 'HS256' });

// Public registration always creates a STUDENT. Any "role" sent by the client is ignored.
async function register(req, res) {
  const { name, email, password, studentId, department, hostel } = req.body;
  const user = await User.create({
    name: validate.text(name, 'Name', { min: 2, max: 80 }),
    email: validate.email(email),
    password: validate.password(password),
    studentId: validate.text(studentId, 'Student ID', { optional: true, max: 30 }),
    department: validate.text(department, 'Department', { optional: true, max: 80 }),
    hostel: validate.text(hostel, 'Hostel', { optional: true, max: 80 }),
    role: 'STUDENT',
  });
  res.status(201).json({ success: true, data: { token: signToken(user), user } });
}

async function login(req, res) {
  const email = validate.email(req.body.email);
  const { password } = req.body;
  if (typeof password !== 'string' || !password) throw new ApiError(400, 'Password is required');

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, 'Incorrect email or password');
  }
  res.json({ success: true, data: { token: signToken(user), user } });
}

function getMe(req, res) {
  res.json({ success: true, data: req.user });
}

async function updateMe(req, res) {
  const { name, department, hostel } = req.body;
  req.user.name = validate.text(name, 'Name', { min: 2, max: 80 });
  req.user.department = validate.text(department, 'Department', { optional: true, max: 80 });
  req.user.hostel = validate.text(hostel, 'Hostel', { optional: true, max: 80 });
  await req.user.save();
  res.json({ success: true, message: 'Profile updated', data: req.user });
}

module.exports = { register, login, getMe, updateMe };
