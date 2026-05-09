const sequelize = require('../database');
const User = require('./User');
const Category = require('./Category');
const Transaction = require('./Transaction');
const BankAccount = require('./BankAccount');
const Investment = require('./Investment');
const Loan = require('./Loan');
const Budget = require('./Budget');
const SavingsGoal = require('./SavingsGoal');

// Associations
User.hasMany(Category, { foreignKey: 'userId', as: 'categories' });
Category.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Transaction, { foreignKey: 'userId', as: 'transactions' });
Transaction.belongsTo(User, { foreignKey: 'userId' });

Category.hasMany(Transaction, { foreignKey: 'categoryId', as: 'transactions' });
Transaction.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

User.hasMany(BankAccount, { foreignKey: 'userId', as: 'accounts' });
BankAccount.belongsTo(User, { foreignKey: 'userId' });

// Link transactions to a bank account (optional)
BankAccount.hasMany(Transaction, { foreignKey: 'accountId', as: 'transactions' });
Transaction.belongsTo(BankAccount, { foreignKey: 'accountId', as: 'account' });

User.hasMany(Investment, { foreignKey: 'userId', as: 'investments' });
Investment.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Loan, { foreignKey: 'userId', as: 'loans' });
Loan.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Budget, { foreignKey: 'userId', as: 'budgets' });
Budget.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(SavingsGoal, { foreignKey: 'userId', as: 'goals' });
SavingsGoal.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, User, Category, Transaction, BankAccount, Investment, Loan, Budget, SavingsGoal };

