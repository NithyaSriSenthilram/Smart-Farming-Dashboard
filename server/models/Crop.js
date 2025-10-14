const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
  cropName: { type: String, required: true, maxlength: 100 },
  plantingDate: { type: Date, required: false },
  harvestDate: { type: Date, required: false },
  expectedYield: { type: mongoose.Decimal128, required: false },
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Crop', CropSchema);
