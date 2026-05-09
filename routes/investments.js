const express = require('express');
const { Investment } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const investments = await Investment.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
    res.json(investments);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const inv = await Investment.create({ ...req.body, userId: req.user.id });
    res.status(201).json(inv);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const inv = await Investment.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!inv) return res.status(404).json({ message: 'Not found' });
    await inv.update(req.body);
    res.json(inv);
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const inv = await Investment.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!inv) return res.status(404).json({ message: 'Not found' });
    await inv.destroy();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

module.exports = router;
