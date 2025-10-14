const mongoose = require('mongoose');

const FarmSchema = new mongoose.Schema({
  farmName: { type: String, required: true, maxlength: 100 },
  location: { type: String, required: false, maxlength: 200 },
  size: { type: mongoose.Decimal128, required: false },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Farm', FarmSchema);
