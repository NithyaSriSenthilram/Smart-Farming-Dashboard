const express = require('express');
const Sensor = require('../models/Sensor');
const FieldBlock = require('../models/FieldBlock');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/sensors - optional query: farm, fieldBlock
router.get('/', auth, async (req, res) => {
  try {
    const filter = {};
    if (req.query.farm) filter.farm = req.query.farm;
    if (req.query.fieldBlock) filter.fieldBlock = req.query.fieldBlock;
    const sensors = await Sensor.find(filter).lean();
    res.json(sensors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/sensors
router.post('/', auth, async (req, res) => {
  try {
    const { sensorType, installationDate, status, fieldBlock } = req.body;
    const fieldBlockDoc = await FieldBlock.findById(fieldBlock);
    if (!fieldBlockDoc) return res.status(400).json({ error: 'Invalid fieldBlock' });
    const s = new Sensor({ sensorType, installationDate, status, fieldBlock, farm: fieldBlockDoc.farm });
    await s.save();
    res.status(201).json(s);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
