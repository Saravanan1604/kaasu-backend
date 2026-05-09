const express = require('express');
const { Budget, Transaction, Category } = require('../models');
const auth = require('../middleware/auth');
const { Op } = require('sequelize');
const router = express.Router();

// GET budgets for a month
router.get('/', auth, async (req, res) => {
  try {
    const month = parseInt(req.query.month) || new Date().getMonth() + 1;
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const budgets = await Budget.findAll({
      where: { userId: req.user.id, month, year },
      order: [['categoryName', 'ASC']],
    });

    // Get actual spending per category for this month
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const transactions = await Transaction.findAll({
      where: {
        userId: req.user.id,
        type: 'expense',
        date: { [Op.between]: [startDate, endDate] },
      },
      include: [{ model: Category, as: 'category' }],
    });

    // Sum spending by categoryId
    const spendingMap = {};
    transactions.forEach(t => {
      const key = t.categoryId || 'uncategorized';
      spendingMap[key] = (spendingMap[key] || 0) + t.amount;
    });

    const enriched = budgets.map(b => ({
      ...b.toJSON(),
      spent: spendingMap[b.categoryId] || 0,
    }));

    res.json(enriched);
  } catch (e) { console.error(e); res.status(500).json({ message: 'Server Error' }); }
});

// POST create/update budget
router.post('/', auth, async (req, res) => {
  try {
    const { categoryId, categoryName, amount, month, year } = req.body;

    // Upsert: update if exists for same category+month+year
    const [budget, created] = await Budget.findOrCreate({
      where: { userId: req.user.id, categoryId: categoryId || null, month, year },
      defaults: { categoryName, amount, userId: req.user.id },
    });

    if (!created) {
      budget.amount = amount;
      budget.categoryName = categoryName;
      await budget.save();
    }

    res.status(201).json(budget);
  } catch (e) { console.error(e); res.status(500).json({ message: 'Server Error' }); }
});

// DELETE budget
router.delete('/:id', auth, async (req, res) => {
  try {
    const budget = await Budget.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!budget) return res.status(404).json({ message: 'Not found' });
    await budget.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

module.exports = router;
