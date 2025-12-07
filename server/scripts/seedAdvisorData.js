const mongoose = require('mongoose');
const FertilizerAdvice = require('../models/FertilizerAdvice');
const PesticideAdvice = require('../models/PesticideAdvice');

mongoose.connect('mongodb://localhost:27017/iot_dashboard')
  .then(() => console.log('✅ MongoDB connected for seeding'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

const fertilizerData = [
  {
    crop: 'Rice',
    soilType: 'Clay',
    season: 'Monsoon',
    fertilizer: 'Urea (46% Nitrogen)',
    dosage: '120 kg/hectare',
    applicationMethod: 'Split application: 50% at planting, 25% at tillering, 25% at panicle initiation',
    tips: 'Maintain proper water level. Apply fertilizer when field has standing water for better absorption.'
  },
  {
    crop: 'Wheat',
    soilType: 'Loam',
    season: 'Winter',
    fertilizer: 'DAP (Di-Ammonium Phosphate)',
    dosage: '100 kg/hectare',
    applicationMethod: 'Apply at sowing time as basal dose',
    tips: 'Ensure proper soil moisture before application. Mix well with soil.'
  },
  {
    crop: 'Wheat',
    soilType: 'Sandy',
    season: 'Winter',
    fertilizer: 'NPK 12:32:16',
    dosage: '150 kg/hectare',
    applicationMethod: 'Apply 2/3 at sowing, 1/3 after first irrigation',
    tips: 'Sandy soil requires more frequent fertilizer application due to leaching.'
  },
  {
    crop: 'Corn',
    soilType: 'Loam',
    season: 'Summer',
    fertilizer: 'Urea + DAP Combination',
    dosage: '80 kg Urea + 60 kg DAP per hectare',
    applicationMethod: 'DAP at planting, Urea in 2 splits at V6 and V10 stages',
    tips: 'Side-dress nitrogen when corn is knee-high for maximum yield.'
  },
  {
    crop: 'Tomato',
    soilType: 'Sandy Loam',
    season: 'All Season',
    fertilizer: 'NPK 19:19:19',
    dosage: '200 kg/hectare',
    applicationMethod: 'Weekly fertigation through drip system',
    tips: 'Avoid excess nitrogen during flowering to prevent vegetative growth over fruiting.'
  },
  {
    crop: 'Cotton',
    soilType: 'Black Soil',
    season: 'Kharif',
    fertilizer: 'Potash (Muriate of Potash)',
    dosage: '50 kg/hectare',
    applicationMethod: 'Apply at square formation stage',
    tips: 'Potassium improves fiber quality and boll development in cotton.'
  }
];

const pesticideData = [
  {
    crop: 'Rice',
    soilType: 'Clay',
    problem: 'Pest Infection',
    season: 'Monsoon',
    pesticide: 'Chlorpyrifos 20% EC',
    dosage: '2.5 ml/liter of water',
    applicationMethod: 'Foliar spray during early morning or evening',
    tips: 'Avoid spraying during flowering. Maintain proper water level after spraying.'
  },
  {
    crop: 'Rice',
    soilType: 'Clay',
    problem: 'Fungal Disease',
    season: 'Monsoon',
    pesticide: 'Tricyclazole 75% WP',
    dosage: '0.6 g/liter of water',
    applicationMethod: 'Spray at blast appearance and repeat after 10 days',
    tips: 'Effective against rice blast. Drain field before spraying for better coverage.'
  },
  {
    crop: 'Wheat',
    soilType: 'Loam',
    problem: 'Pest Infection',
    season: 'Winter',
    pesticide: 'Neem Oil Spray',
    dosage: '5 ml/liter of water',
    applicationMethod: 'Spray once every 15 days during early growth',
    tips: 'Organic option. Spray during early morning. Avoid watering immediately after spraying.'
  },
  {
    crop: 'Wheat',
    soilType: 'Loam',
    problem: 'Aphids',
    season: 'Winter',
    pesticide: 'Imidacloprid 17.8% SL',
    dosage: '0.5 ml/liter of water',
    applicationMethod: 'Spray when aphid population reaches threshold',
    tips: 'Most effective during tillering to booting stage. Repeat if needed after 15 days.'
  },
  {
    crop: 'Tomato',
    soilType: 'Sandy Loam',
    problem: 'Fungal Disease',
    season: 'All Season',
    pesticide: 'Mancozeb 75% WP',
    dosage: '2 g/liter of water',
    applicationMethod: 'Preventive spray every 7-10 days',
    tips: 'Effective against early and late blight. Start spraying from 30 days after transplanting.'
  },
  {
    crop: 'Tomato',
    soilType: 'Sandy Loam',
    problem: 'Pest Infection',
    season: 'All Season',
    pesticide: 'Spinosad 45% SC',
    dosage: '0.3 ml/liter of water',
    applicationMethod: 'Spray targeting fruit borers and leaf miners',
    tips: 'Organic-approved pesticide. Safe for beneficial insects. Observe 3-day harvest interval.'
  },
  {
    crop: 'Cotton',
    soilType: 'Black Soil',
    problem: 'Bollworm',
    season: 'Kharif',
    pesticide: 'Emamectin Benzoate 5% SG',
    dosage: '0.4 g/liter of water',
    applicationMethod: 'Spray at egg hatching stage',
    tips: 'Highly effective against bollworms. Rotate with other insecticides to prevent resistance.'
  },
  {
    crop: 'Corn',
    soilType: 'Loam',
    problem: 'Fall Armyworm',
    season: 'Summer',
    pesticide: 'Chlorantraniliprole 18.5% SC',
    dosage: '0.3 ml/liter of water',
    applicationMethod: 'Spray in whorl when larvae are young',
    tips: 'Apply early morning. Target the whorl area. Repeat after 10 days if infestation persists.'
  }
];

async function seedData() {
  try {
    // Clear existing data
    await FertilizerAdvice.deleteMany({});
    await PesticideAdvice.deleteMany({});
    console.log('🗑️  Cleared existing advisor data');

    // Insert fertilizer advice
    await FertilizerAdvice.insertMany(fertilizerData);
    console.log(`✅ Inserted ${fertilizerData.length} fertilizer advice records`);

    // Insert pesticide advice
    await PesticideAdvice.insertMany(pesticideData);
    console.log(`✅ Inserted ${pesticideData.length} pesticide advice records`);

    console.log('🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
