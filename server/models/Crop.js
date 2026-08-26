const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
  cropName: { type: String, required: true },
  plantingDate: Date,
  harvestDate: Date,
  expectedYield: mongoose.Decimal128,
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true },
  // models/Crop.js
  fieldBlock: { type: mongoose.Schema.Types.ObjectId, ref: 'FieldBlock', required: true }


});


module.exports = mongoose.model('Crop', CropSchema);
