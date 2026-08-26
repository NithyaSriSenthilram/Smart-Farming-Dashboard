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
    if (!farmName || !String(farmName).trim()) {
      return res.status(400).json({ msg: 'Farm name is required' });
    }
    const farmData = { farmName, location, owner: req.user.id };
    if (size !== undefined && size !== null && String(size).trim() !== '') {
      const numericSize = Number(size);
      if (!Number.isFinite(numericSize) || numericSize < 0) {
        return res.status(400).json({ msg: 'Size must be a non-negative number' });
      }
      farmData.size = numericSize;
    }
    const farm = new Farm(farmData);
    await farm.save();
    res.status(201).json(farm);
  } catch (err) {
    console.error(err);
    res.status(400).json({ msg: err.message });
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
