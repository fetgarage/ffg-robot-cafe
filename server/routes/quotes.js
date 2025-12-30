const express = require('express');
const Quote = require('../models/Quote');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const { generateQuotePDF } = require('../utils/pdfGenerator');
const { sendQuoteEmail } = require('../utils/emailService');

const router = express.Router();

// @route   POST /api/quotes
// @desc    Créer un devis
router.post('/', protect, async (req, res) => {
  try {
    const { products, notes, language = 'fr' } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Au moins un produit est requis'
      });
    }

    let totalAmount = 0;
    const quoteProducts = [];

    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product || !product.active) {
        return res.status(404).json({
          success: false,
          message: `Produit ${item.productId} non trouvé`
        });
      }

      let price = 0;
      if (item.type === 'purchase') {
        price = product.price * item.quantity;
      } else if (item.type === 'rental') {
        if (item.rentalPeriod === 'daily' && product.rentalPrice?.daily) {
          price = product.rentalPrice.daily * item.quantity;
        } else if (item.rentalPeriod === 'monthly' && product.rentalPrice?.monthly) {
          price = product.rentalPrice.monthly * item.quantity;
        }
      }

      totalAmount += price;
      quoteProducts.push({
        product: product._id,
        quantity: item.quantity,
        type: item.type,
        rentalPeriod: item.rentalPeriod,
        price
      });
    }

    const quote = await Quote.create({
      user: req.user._id,
      products: quoteProducts,
      totalAmount,
      notes,
      status: 'pending'
    });

    // Générer le PDF
    const pdfPath = await generateQuotePDF(quote, language);
    quote.pdfPath = pdfPath;
    await quote.save();

    // Envoyer par email
    await sendQuoteEmail(quote, req.user, language);

    res.status(201).json({
      success: true,
      data: quote
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du devis',
      error: error.message
    });
  }
});

// @route   GET /api/quotes
// @desc    Obtenir les devis de l'utilisateur
router.get('/', protect, async (req, res) => {
  try {
    const quotes = await Quote.find({ user: req.user._id })
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: quotes.length,
      data: quotes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   GET /api/quotes/:id
// @desc    Obtenir un devis par ID
router.get('/:id', protect, async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id)
      .populate('products.product')
      .populate('user', 'name email company phone');

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Devis non trouvé'
      });
    }

    if (quote.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé'
      });
    }

    res.json({
      success: true,
      data: quote
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

module.exports = router;

