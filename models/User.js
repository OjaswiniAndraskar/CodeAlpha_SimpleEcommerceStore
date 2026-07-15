// User model - stores registered users
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String, // stored hashed
});

module.exports = mongoose.model('User', userSchema);
