const mongoose = require('mongoose');

const SensorSchema = new mongoose.Schema({
  sensorType: { type: String, required: true, maxlength: 50 },
  installationDate: { type: Date, required: false },
  status: { type: String, required: false, maxlength: 50 },
  fieldBlock: { type: mongoose.Schema.Types.ObjectId, ref: 'FieldBlock', required: false },
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Sensor', SensorSchema);
