const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('✅ MongoDB połączony');
  } catch (error) {
    console.error('❌ Błąd MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
