const express = require('express');
const Order = require('../models/Order');
const Quote = require('../models/Quote');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/orders
// @desc    Créer une commande
router.post('/', protect, async (req, res) => {
  try {
    const { quoteId, shippingAddress, billingAddress } = req.body;

    let orderData = {
      user: req.user._id,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress
    };

    if (quoteId) {
      const quote = await Quote.findById(quoteId);
      if (!quote || quote.user.toString() !== req.user._id.toString()) {
        return res.status(404).json({
          success: false,
          message: 'Devis non trouvé'
        });
      }

      orderData.quote = quoteId;
      orderData.items = quote.products.map(qp => ({
        product: qp.product,
        quantity: qp.quantity,
        price: qp.price,
        type: qp.type
      }));
      orderData.totalAmount = quote.totalAmount;
    } else {
      const { items, totalAmount } = req.body;
      orderData.items = items;
      orderData.totalAmount = totalAmount;
    }

    const order = await Order.create(orderData);

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la commande',
      error: error.message
    });
  }
});

// @route   GET /api/orders
// @desc    Obtenir les commandes
router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const orders = await Order.find(query)
      .populate('items.product', 'name images')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Obtenir une commande par ID
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product')
      .populate('user', 'name email company phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Mettre à jour le statut d'une commande (Admin)
router.put('/:id/status', protect, authorize('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour',
      error: error.message
    });
  }
});

module.exports = router;

