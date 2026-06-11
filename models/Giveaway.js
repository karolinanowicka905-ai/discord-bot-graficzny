const mongoose = require('mongoose');

const giveawaySchema = new mongoose.Schema({
  giveawayId: String,
  messageId: String,
  channelId: String,
  prize: String,
  winners: { type: Number, default: 1 },
  endTime: Date,
  participants: [String],
  completed: { type: Boolean, default: false },
  winnerIds: [String],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Giveaway', giveawaySchema);
