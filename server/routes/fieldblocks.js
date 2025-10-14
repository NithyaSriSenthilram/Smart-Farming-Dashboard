const express = require('express');
const FieldBlock = require('../models/FieldBlock');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/fieldblocks?farm=<id>
router.get('/', auth, async (req, res) => {
  try {
    const filter = {};
    if (req.query.farm) filter.farm = req.query.farm;
    const blocks = await FieldBlock.find(filter).lean();
    res.json(blocks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/fieldblocks
router.post('/', auth, async (req, res) => {
  try {
    const { blockName, farm, crop } = req.body;
    const fb = new FieldBlock({ blockName, farm, crop });
    await fb.save();
    res.status(201).json(fb);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/fieldblocks/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const block = await FieldBlock.findById(req.params.id).lean();
    if (!block) return res.status(404).json({ msg: 'FieldBlock not found' });
    res.json(block);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT /api/fieldblocks/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const updates = (({ blockName, crop }) => ({ blockName, crop }))(req.body);
    const updated = await FieldBlock.findByIdAndUpdate(req.params.id, updates, { new: true }).lean();
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE /api/fieldblocks/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await FieldBlock.findByIdAndDelete(req.params.id);
    res.json({ msg: 'FieldBlock deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
