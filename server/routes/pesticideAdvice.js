const express = require('express');
const router = express.Router();
const PesticideAdvice = require('../models/PesticideAdvice');
const authMiddleware = require('../middleware/auth');

// Get pesticide recommendation
router.post('/recommend', authMiddleware, async (req, res) => {
  try {
    const { crop, soilType } = req.body;

    if (!crop || !soilType) {
      return res.status(400).json({ message: 'Crop and soil type are required' });
    }

    // Build query - ONLY match crop and soil type
    const query = {
      crop: new RegExp(`^${crop}`, 'i'),
      soilType: new RegExp(`^${soilType}`, 'i')
    };

    // Find matching advice
    const advice = await PesticideAdvice.find(query);

    if (advice.length === 0) {
      return res.status(404).json({ 
        message: `Sorry, we don't have pesticide advice for ${crop} in ${soilType} soil yet.`
      });
    }

    res.status(200).json(advice);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pesticide advice', error: error.message });
  }
});

// Get all pesticide advice (admin/seeding purposes)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const advice = await PesticideAdvice.find();
    res.status(200).json(advice);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pesticide advice', error: error.message });
  }
});

// Add new pesticide advice (admin)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const newAdvice = new PesticideAdvice(req.body);
    await newAdvice.save();
    res.status(201).json(newAdvice);
  } catch (error) {
    res.status(400).json({ message: 'Error adding pesticide advice', error: error.message });
  }
});

module.exports = router;
