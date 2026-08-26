const express = require('express');
const router = express.Router();
const FertilizerAdvice = require('../models/FertilizerAdvice');
const authMiddleware = require('../middleware/auth');

// Get fertilizer recommendation
router.post('/recommend', authMiddleware, async (req, res) => {
  try {
    const { crop, soilType, problem } = req.body;

    if (!crop || !soilType) {
      return res.status(400).json({ message: 'Crop and soil type are required' });
    }

    // Base query (crop + soil type)
    let query = {
      crop: new RegExp(`^${crop}`, 'i'),
      soilType: new RegExp(`^${soilType}`, 'i')
    };

    // Optional: filter by problem if provided
    if (problem && problem.trim() !== "") {
      query.problems = { $regex: new RegExp(problem, 'i') };
    }

    // Fetch matching fertilizer advice
    const advice = await FertilizerAdvice.find(query);

    if (advice.length === 0) {
      return res.status(404).json({
        message: `Sorry, we don't have fertilizer advice for ${crop} in ${soilType} soil${problem ? ` with problem '${problem}'` : ""}.`
      });
    }

    // Return full document including fertilizer, description, problems
    res.status(200).json(advice);

  } catch (error) {
    res.status(500).json({ message: 'Error fetching fertilizer advice', error: error.message });
  }
});

// Get all fertilizer advice (admin/seeding purposes)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const advice = await FertilizerAdvice.find();
    res.status(200).json(advice);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching fertilizer advice', error: error.message });
  }
});

// Add new fertilizer advice (admin)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const newAdvice = new FertilizerAdvice(req.body);
    await newAdvice.save();
    res.status(201).json(newAdvice);
  } catch (error) {
    res.status(400).json({ message: 'Error adding fertilizer advice', error: error.message });
  }
});

module.exports = router;
