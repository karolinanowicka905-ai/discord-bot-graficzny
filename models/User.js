const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  username: String,
  money: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  experience: { type: Number, default: 0 },
  warns: { type: Number, default: 0 },
  boost: { type: Boolean, default: false },
  joinDate: { type: Date, default: Date.now },
  lastDaily: Date,
  inventory: [String],
});

module.exports = mongoose.model('User', userSchema);
