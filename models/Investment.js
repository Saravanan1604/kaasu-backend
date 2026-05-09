const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Investment = sequelize.define('Investment', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  type: {
    type: DataTypes.ENUM(
      'mutual_fund', 'stocks', 'sip', 'fixed_deposit',
      'gold', 'crypto', 'real_estate', 'ppf_epf', 'insurance', 'other'
    ),
    allowNull: false,
  },
  investedAmount: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  currentValue: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  units: { type: DataTypes.FLOAT, allowNull: true },
  purchaseDate: { type: DataTypes.DATE, allowNull: true },
  notes: { type: DataTypes.TEXT, allowNull: true },
  platform: { type: DataTypes.STRING, allowNull: true },
}, { timestamps: true });

module.exports = Investment;
