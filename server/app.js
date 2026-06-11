const express = require('express');
const path = require('path');
const api = require('./api');
require('dotenv').config();

const app = express();
const PORT = process.env.DASHBOARD_PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', api);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🌐 Dashboard dostępny na http://localhost:${PORT}`);
});
