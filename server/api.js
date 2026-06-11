const express = require('express');
const cors = require('cors');
const User = require('../models/User');
const Ticket = require('../models/Ticket');
const Log = require('../models/Log');

const app = express();
app.use(cors());
app.use(express.json());

// Dashboard Stats
app.get('/api/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalMoney = await User.aggregate([{ $group: { _id: null, total: { $sum: '$money' } } }]);
    const totalTickets = await Ticket.countDocuments();
    const openTickets = await Ticket.countDocuments({ status: 'open' });

    res.json({
      totalUsers,
      totalMoney: totalMoney[0]?.total || 0,
      totalTickets,
      openTickets,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Top Users
app.get('/api/users/top', async (req, res) => {
  try {
    const topUsers = await User.find().sort({ money: -1 }).limit(10);
    res.json(topUsers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Recent Logs
app.get('/api/logs', async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 }).limit(20);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Tickets
app.get('/api/tickets', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = app;
