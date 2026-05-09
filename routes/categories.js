const express = require('express');
const { Category } = require('../models');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all categories for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const categories = await Category.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Create category
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, type, icon, color } = req.body;
    
    const newCategory = await Category.create({
      name,
      type,
      icon,
      color,
      userId: req.user.id
    });
    
    res.status(201).json(newCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update category
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, type, icon, color } = req.body;
    
    const category = await Category.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    category.name = name || category.name;
    category.type = type || category.type;
    category.icon = icon || category.icon;
    category.color = color || category.color;
    
    await category.save();
    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete category
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const category = await Category.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    await category.destroy();
    res.json({ message: 'Category removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
