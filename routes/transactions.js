const express = require('express');
const { Transaction, Category } = require('../models');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all transactions for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      where: { userId: req.user.id },
      include: [{ model: Category, as: 'category' }],
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });
    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Create transaction
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { amount, type, date, description, categoryId } = req.body;
    
    const newTransaction = await Transaction.create({
      amount,
      type,
      date: date || new Date(),
      description,
      categoryId,
      userId: req.user.id
    });
    
    // Fetch with category data to return
    const transactionWithCategory = await Transaction.findByPk(newTransaction.id, {
      include: [{ model: Category, as: 'category' }]
    });
    
    res.status(201).json(transactionWithCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update transaction
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { amount, type, date, description, categoryId } = req.body;
    
    const transaction = await Transaction.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    
    transaction.amount = amount || transaction.amount;
    transaction.type = type || transaction.type;
    transaction.date = date || transaction.date;
    transaction.description = description !== undefined ? description : transaction.description;
    transaction.categoryId = categoryId !== undefined ? categoryId : transaction.categoryId;
    
    await transaction.save();
    
    const updatedTransaction = await Transaction.findByPk(transaction.id, {
      include: [{ model: Category, as: 'category' }]
    });
    
    res.json(updatedTransaction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete transaction
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    
    await transaction.destroy();
    res.json({ message: 'Transaction removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
