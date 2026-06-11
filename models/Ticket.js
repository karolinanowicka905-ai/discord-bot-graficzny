const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  ticketId: String,
  channelId: String,
  userId: String,
  category: String,
  description: String,
  status: { type: String, enum: ['open', 'in-progress', 'closed'], default: 'open' },
  assignedTo: String,
  createdAt: { type: Date, default: Date.now },
  closedAt: Date,
  messages: [String],
});

module.exports = mongoose.model('Ticket', ticketSchema);
