const express = require('express');
const Farm = require('../models/Farm');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/farms - list farms owned by user
router.get('/', auth, async (req, res) => {
  try {
    const farms = await Farm.find({ owner: req.user.id }).populate('owner', 'username email').lean();
    res.json(farms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/farms/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id).populate('owner', 'username email').lean();
    if (!farm) return res.status(404).json({ msg: 'Farm not found' });
    res.json(farm);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/farms
router.post('/', auth, async (req, res) => {
  try {
    const { farmName, location, size } = req.body;
    const farm = new Farm({ farmName, location, size, owner: req.user.id });
    await farm.save();
    res.status(201).json(farm);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT /api/farms/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const updates = (({ farmName, location, size }) => ({ farmName, location, size }))(req.body);
    const farm = await Farm.findByIdAndUpdate(req.params.id, updates, { new: true }).lean();
    res.json(farm);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE /api/farms/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await Farm.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Farm deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
