const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const BankAccount = sequelize.define('BankAccount', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  bankName: { type: DataTypes.STRING, allowNull: false },
  nickname: { type: DataTypes.STRING, allowNull: false },
  accountType: {
    type: DataTypes.ENUM('savings', 'current', 'credit_card', 'wallet', 'cash'),
    defaultValue: 'savings',
  },
  balance: { type: DataTypes.FLOAT, defaultValue: 0.0 },
  ifsc: { type: DataTypes.STRING, allowNull: true },
  color: { type: DataTypes.STRING, defaultValue: '#3b82f6' },
  icon: { type: DataTypes.STRING, defaultValue: '🏦' },
  isDefault: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { timestamps: true });

module.exports = BankAccount;
