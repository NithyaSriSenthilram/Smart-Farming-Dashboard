const mongoose = require('mongoose');

const FertilizerAdviceSchema = new mongoose.Schema({
  crop: { type: String, required: true, maxlength: 100 },
  soilType: { type: String, required: true, maxlength: 50 },
  season: { type: String, maxlength: 50 },

  fertilizer: { type: String, required: true, maxlength: 200 },

  dosage: { type: String, maxlength: 100 },
  applicationMethod: { type: String, maxlength: 200 },
  tips: { type: String, maxlength: 500 },

  // ✅ ADD THESE FIELDS
  problems: { type: [String], required: false },
  description: { type: String, required: false, maxlength: 1000 }
}, { timestamps: true });

module.exports = mongoose.model('FertilizerAdvice', FertilizerAdviceSchema);
