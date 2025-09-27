// src/models/User.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: {
    type: DataTypes.ENUM('system_admin', 'institution_admin', 'counselor', 'student'),
    defaultValue: 'student',
  },
  isVerified: { type: DataTypes.BOOLEAN, defaultValue: false },
  premium: { type: DataTypes.BOOLEAN, defaultValue: false },
});

module.exports = User;
