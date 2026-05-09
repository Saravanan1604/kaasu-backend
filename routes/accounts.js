const express = require('express');
const { BankAccount, Transaction } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();

// GET all accounts
router.get('/', auth, async (req, res) => {
  try {
    const accounts = await BankAccount.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'ASC']],
    });
    res.json(accounts);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

// POST create account
router.post('/', auth, async (req, res) => {
  try {
    const { bankName, nickname, accountType, balance, ifsc, color, icon } = req.body;
    const account = await BankAccount.create({
      userId: req.user.id, bankName, nickname, accountType, balance: balance || 0, ifsc, color, icon,
    });
    res.status(201).json(account);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

// PUT update account
router.put('/:id', auth, async (req, res) => {
  try {
    const account = await BankAccount.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!account) return res.status(404).json({ message: 'Not found' });
    await account.update(req.body);
    res.json(account);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

// DELETE account
router.delete('/:id', auth, async (req, res) => {
  try {
    const account = await BankAccount.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!account) return res.status(404).json({ message: 'Not found' });
    await account.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

// POST transfer between accounts
router.post('/transfer', auth, async (req, res) => {
  try {
    const { fromAccountId, toAccountId, amount, description } = req.body;
    const from = await BankAccount.findOne({ where: { id: fromAccountId, userId: req.user.id } });
    const to = await BankAccount.findOne({ where: { id: toAccountId, userId: req.user.id } });
    if (!from || !to) return res.status(404).json({ message: 'Account not found' });
    if (from.balance < amount) return res.status(400).json({ message: 'Insufficient balance' });

    from.balance -= parseFloat(amount);
    to.balance += parseFloat(amount);
    await from.save();
    await to.save();

    res.json({ message: 'Transfer successful', from, to });
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

module.exports = router;
