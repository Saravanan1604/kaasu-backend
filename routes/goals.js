const express = require('express');
const { SavingsGoal } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try { res.json(await SavingsGoal.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] })); }
  catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.post('/', auth, async (req, res) => {
  try { res.status(201).json(await SavingsGoal.create({ ...req.body, userId: req.user.id })); }
  catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const g = await SavingsGoal.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!g) return res.status(404).json({ message: 'Not found' });
    await g.update(req.body);
    res.json(g);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const g = await SavingsGoal.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!g) return res.status(404).json({ message: 'Not found' });
    await g.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

module.exports = router;
