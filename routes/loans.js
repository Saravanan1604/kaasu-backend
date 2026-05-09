const express = require('express');
const { Loan } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const loans = await Loan.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
    res.json(loans);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const loan = await Loan.create({ ...req.body, userId: req.user.id });
    res.status(201).json(loan);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const loan = await Loan.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!loan) return res.status(404).json({ message: 'Not found' });
    await loan.update(req.body);
    res.json(loan);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const loan = await Loan.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!loan) return res.status(404).json({ message: 'Not found' });
    await loan.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

module.exports = router;
