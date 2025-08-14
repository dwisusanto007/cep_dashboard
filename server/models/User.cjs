const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: false }, // Make password optional for Google OAuth
  email: { type: String, unique: true, sparse: true }, // Email for Google OAuth
  googleId: { type: String, unique: true, sparse: true }, // Google OAuth ID
  avatar: { type: String }, // Profile picture from Google
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
}, {
  timestamps: true
});

module.exports = mongoose.model('User', UserSchema);
