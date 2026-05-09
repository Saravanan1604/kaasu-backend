const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Budget = sequelize.define('Budget', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  categoryId: { type: DataTypes.INTEGER, allowNull: true },
  categoryName: { type: DataTypes.STRING, allowNull: false }, // denormalized for speed
  amount: { type: DataTypes.FLOAT, allowNull: false },
  month: { type: DataTypes.INTEGER, allowNull: false }, // 1–12
  year: { type: DataTypes.INTEGER, allowNull: false },
}, { timestamps: true });

module.exports = Budget;
