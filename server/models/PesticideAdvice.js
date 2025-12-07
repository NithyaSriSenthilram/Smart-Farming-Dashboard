const mongoose = require('mongoose');

const PesticideAdviceSchema = new mongoose.Schema({
  crop: { type: String, required: true, maxlength: 100 },
  soilType: { type: String, required: true, maxlength: 50 },
  problem: { type: String, required: true, maxlength: 100 },
  season: { type: String, required: false, maxlength: 50 },
  pesticide: { type: String, required: true, maxlength: 200 },
  dosage: { type: String, required: false, maxlength: 100 },
  applicationMethod: { type: String, required: false, maxlength: 200 },
  tips: { type: String, required: false, maxlength: 500 }
}, { timestamps: true });

module.exports = mongoose.model('PesticideAdvice', PesticideAdviceSchema);
