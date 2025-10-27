const express = require('express');
const { initDb } = require('./db/connect');
const professionalRoutes = require('./routes/professional');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.use('/professional', professionalRoutes);

initDb((err) => {
  if (err) {
    console.error('MongoDB connection failed:', err);
  } else {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  }
});