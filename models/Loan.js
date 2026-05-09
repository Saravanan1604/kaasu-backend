const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Loan = sequelize.define('Loan', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  loanType: {
    type: DataTypes.ENUM('personal', 'gold', 'home', 'vehicle', 'education', 'other'),
    allowNull: false,
  },
  lenderName: { type: DataTypes.STRING, allowNull: false },
  principalAmount: { type: DataTypes.FLOAT, allowNull: false },
  remainingBalance: { type: DataTypes.FLOAT, allowNull: false },
  interestRate: { type: DataTypes.FLOAT, allowNull: true }, // % per annum
  emiAmount: { type: DataTypes.FLOAT, allowNull: true },
  dueDate: { type: DataTypes.DATE, allowNull: true },
  startDate: { type: DataTypes.DATE, allowNull: true },
  tenureMonths: { type: DataTypes.INTEGER, allowNull: true },
  status: { type: DataTypes.ENUM('active', 'closed'), defaultValue: 'active' },
  // Gold loan specific fields
  goldWeight: { type: DataTypes.FLOAT, allowNull: true }, // grams
  goldPurity: { type: DataTypes.STRING, allowNull: true }, // e.g. "22K"
  pawnDetails: { type: DataTypes.TEXT, allowNull: true },
  notes: { type: DataTypes.TEXT, allowNull: true },
}, { timestamps: true });

module.exports = Loan;
