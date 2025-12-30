const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: {
      fr: 'Robot Café Pro X1',
      en: 'Coffee Robot Pro X1'
    },
    description: {
      fr: 'Machine robot café de dernière génération avec intelligence artificielle intégrée. Préparation automatique de plus de 50 recettes différentes.',
      en: 'Latest generation coffee robot machine with integrated artificial intelligence. Automatic preparation of over 50 different recipes.'
    },
    shortDescription: {
      fr: 'Machine robot café haut de gamme avec IA',
      en: 'High-end coffee robot machine with AI'
    },
    price: 15999,
    rentalPrice: {
      monthly: 450,
      daily: 25
    },
    images: ['/images/robot-cafe-pro-x1.jpg'],
    category: 'robot-cafe',
    specifications: {
      capacity: '500 tasses/jour',
      dimensions: '120x80x180 cm',
      weight: '85 kg',
      power: '3500W',
      features: [
        'Intelligence artificielle intégrée',
        '50+ recettes préprogrammées',
        'Interface tactile 15 pouces',
        'Connexion WiFi et Bluetooth',
        'Maintenance automatique'
      ]
    },
    stock: 10,
    active: true,
    featured: true
  },
  {
    name: {
      fr: 'Robot Café Compact C2',
      en: 'Coffee Robot Compact C2'
    },
    description: {
      fr: 'Version compacte idéale pour les petits espaces. Toutes les fonctionnalités premium dans un format réduit.',
      en: 'Compact version ideal for small spaces. All premium features in a reduced format.'
    },
    shortDescription: {
      fr: 'Version compacte pour petits espaces',
      en: 'Compact version for small spaces'
    },
    price: 8999,
    rentalPrice: {
      monthly: 280,
      daily: 15
    },
    images: ['/images/robot-cafe-compact-c2.jpg'],
    category: 'robot-cafe',
    specifications: {
      capacity: '300 tasses/jour',
      dimensions: '80x60x150 cm',
      weight: '55 kg',
      power: '2500W',
      features: [
        'Format compact',
        '30+ recettes',
        'Interface tactile 10 pouces',
        'Connexion WiFi'
      ]
    },
    stock: 15,
    active: true,
    featured: true
  },
  {
    name: {
      fr: 'Kit Maintenance Premium',
      en: 'Premium Maintenance Kit'
    },
    description: {
      fr: 'Kit complet de maintenance pour vos machines robot café. Inclut tous les produits nécessaires pour un entretien optimal.',
      en: 'Complete maintenance kit for your coffee robot machines. Includes all products needed for optimal maintenance.'
    },
    shortDescription: {
      fr: 'Kit complet de maintenance',
      en: 'Complete maintenance kit'
    },
    price: 299,
    images: ['/images/kit-maintenance.jpg'],
    category: 'maintenance',
    specifications: {
      features: [
        'Détartrant professionnel',
        'Nettoyant pour groupe café',
        'Huile de graissage',
        'Filtres de remplacement'
      ]
    },
    stock: 50,
    active: true,
    featured: false
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ffg-robot-cafe');
    
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    
    console.log('✅ Produits créés avec succès');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
}

seedProducts();

