const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    fr: { type: String, required: true },
    en: { type: String, required: true }
  },
  description: {
    fr: { type: String, required: true },
    en: { type: String, required: true }
  },
  shortDescription: {
    fr: { type: String },
    en: { type: String }
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  rentalPrice: {
    monthly: { type: Number, min: 0 },
    daily: { type: Number, min: 0 }
  },
  images: [{
    type: String
  }],
  category: {
    type: String,
    enum: ['robot-cafe', 'accessories', 'maintenance'],
    required: true
  },
  specifications: {
    capacity: String,
    dimensions: String,
    weight: String,
    power: String,
    features: [String]
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);

