// src/index.js
const express = require('express');
require('dotenv').config();
const sequelize = require('./config/db');
const User = require('./models/User'); // Register User model

const app = express();
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('CAMSCAR Backend is running 🚀');
});

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');
    await sequelize.sync({ alter: true }); // Auto create tables in dev
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Unable to connect to DB:', err);
  }
}

start();
