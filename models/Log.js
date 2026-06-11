const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  action: String,
  moderator: String,
  target: String,
  reason: String,
  timestamp: { type: Date, default: Date.now },
  details: mongoose.Schema.Types.Mixed,
});

module.exports = mongoose.model('Log', logSchema);
