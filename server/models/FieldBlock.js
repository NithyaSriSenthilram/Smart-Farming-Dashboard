const mongoose = require('mongoose');

const FieldBlockSchema = new mongoose.Schema({
  blockName: { type: String, required: true, maxlength: 100 },
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true },
  crop: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop', required: false }
}, { timestamps: true });

module.exports = mongoose.model('FieldBlock', FieldBlockSchema);
