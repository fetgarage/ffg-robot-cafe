const express = require('express');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/products
// @desc    Obtenir tous les produits
router.get('/', async (req, res) => {
  try {
    const { category, featured, lang = 'fr' } = req.query;
    const query = { active: true };

    if (category) query.category = category;
    if (featured === 'true') query.featured = true;

    const products = await Product.find(query).sort({ createdAt: -1 });

    const formattedProducts = products.map(product => ({
      ...product.toObject(),
      name: product.name[lang] || product.name.fr,
      description: product.description[lang] || product.description.fr,
      shortDescription: product.shortDescription?.[lang] || product.shortDescription?.fr
    }));

    res.json({
      success: true,
      count: formattedProducts.length,
      data: formattedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   GET /api/products/:id
// @desc    Obtenir un produit par ID
router.get('/:id', async (req, res) => {
  try {
    const { lang = 'fr' } = req.query;
    const product = await Product.findById(req.params.id);

    if (!product || !product.active) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé'
      });
    }

    const formattedProduct = {
      ...product.toObject(),
      name: product.name[lang] || product.name.fr,
      description: product.description[lang] || product.description.fr,
      shortDescription: product.shortDescription?.[lang] || product.shortDescription?.fr
    };

    res.json({
      success: true,
      data: formattedProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   POST /api/products
// @desc    Créer un produit (Admin)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création',
      error: error.message
    });
  }
});

// @route   PUT /api/products/:id
// @desc    Mettre à jour un produit (Admin)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour',
      error: error.message
    });
  }
});

// @route   DELETE /api/products/:id
// @desc    Supprimer un produit (Admin)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { active: false },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Produit désactivé'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression',
      error: error.message
    });
  }
});

module.exports = router;

