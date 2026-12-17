const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { ROLES } = require('../utils/constants');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false keeps the hash out of query results
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'STUDENT', index: true },
    studentId: { type: String, trim: true },
    department: { type: String, trim: true },
    hostel: { type: String, trim: true },
  },
  { timestamps: true }
);

userSchema.index({ name: 1 });

// Hash the password before saving it
userSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
