const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const SavingsGoal = sequelize.define('SavingsGoal', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  targetAmount: { type: DataTypes.FLOAT, allowNull: false },
  savedAmount: { type: DataTypes.FLOAT, defaultValue: 0 },
  targetDate: { type: DataTypes.DATE, allowNull: true },
  emoji: { type: DataTypes.STRING, defaultValue: '🎯' },
  color: { type: DataTypes.STRING, defaultValue: '#3b82f6' },
  status: { type: DataTypes.ENUM('active', 'completed'), defaultValue: 'active' },
}, { timestamps: true });

module.exports = SavingsGoal;
