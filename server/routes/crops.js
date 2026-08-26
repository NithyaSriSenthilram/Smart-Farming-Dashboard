const express = require('express');
const Crop = require('../models/Crop');
const Farm = require('../models/Farm');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/crops - list all crops for the authenticated user's farms
router.get('/', auth, async (req, res) => {
  try {
    // Find farms owned by the user
    const farms = await Farm.find({ owner: req.user.id }).select('_id');
    const farmIds = farms.map(f => f._id);

    // Find crops belonging to those farms
    const crops = await Crop.find({ farm: { $in: farmIds } })
      .populate('farm', 'farmName location')
      .populate('fieldBlock', 'blockName')  // ✅ populate fieldBlock
      .lean();

    res.json(crops);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/crops/farm/:farmId - list crops for a specific farm
router.get('/farm/:farmId', auth, async (req, res) => {
  try {
    const crops = await Crop.find({ farm: req.params.farmId })
      .populate('farm', 'farmName location')
      .populate('fieldBlock', 'blockName')  // ✅ populate fieldBlock
      .lean();

    res.json(crops);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/crops/:id - get a single crop
router.get('/:id', auth, async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id)
      .populate('farm', 'farmName location')
      .populate('fieldBlock', 'blockName')  // ✅ populate fieldBlock
      .lean();

    if (!crop) return res.status(404).json({ msg: 'Crop not found' });
    res.json(crop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/crops - create a new crop
router.post('/', auth, async (req, res) => {
  try {
    const { cropName, plantingDate, harvestDate, expectedYield, farm, fieldBlock } = req.body;

    const crop = new Crop({
      cropName,
      plantingDate,
      harvestDate,
      expectedYield,
      farm,
      fieldBlock
    });

    await crop.save();

    // Return populated crop
    const populatedCrop = await Crop.findById(crop._id)
      .populate('farm', 'farmName location')
      .populate('fieldBlock', 'blockName');

    res.status(201).json(populatedCrop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT /api/crops/:id - update a crop
router.put('/:id', auth, async (req, res) => {
  try {
    const { cropName, plantingDate, harvestDate, expectedYield, farm, fieldBlock } = req.body;
    const updates = {};

    if (cropName !== undefined) updates.cropName = cropName;
    if (plantingDate !== undefined) updates.plantingDate = plantingDate;
    if (harvestDate !== undefined) updates.harvestDate = harvestDate;
    if (expectedYield !== undefined) updates.expectedYield = expectedYield;
    if (farm !== undefined) updates.farm = farm;
    if (fieldBlock !== undefined) updates.fieldBlock = fieldBlock;

    const crop = await Crop.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    )
      .populate('farm', 'farmName location')
      .populate('fieldBlock', 'blockName');  // ✅ populate fieldBlock

    if (!crop) return res.status(404).json({ msg: 'Crop not found' });
    res.json(crop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE /api/crops/:id - delete a crop
router.delete('/:id', auth, async (req, res) => {
  try {
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Crop deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
