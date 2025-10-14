const mongoose = require('mongoose');

const ControlDeviceSchema = new mongoose.Schema({
  deviceType: { type: String, required: true, maxlength: 50 },
  status: { type: String, required: false, maxlength: 50 },
  fieldBlock: { type: mongoose.Schema.Types.ObjectId, ref: 'FieldBlock', required: false },
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true }
}, { timestamps: true });

module.exports = mongoose.model('ControlDevice', ControlDeviceSchema);
