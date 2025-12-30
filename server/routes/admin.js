const express = require('express');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Quote = require('../models/Quote');
const Contact = require('../models/Contact');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Toutes les routes nécessitent l'authentification et le rôle admin
router.use(protect);
router.use(authorize('admin'));

// @route   GET /api/admin/stats
// @desc    Obtenir les statistiques du dashboard
router.get('/stats', async (req, res) => {
  try {
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalQuotes,
      totalContacts,
      pendingOrders,
      pendingQuotes,
      newContacts
    ] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments({ active: true }),
      Order.countDocuments(),
      Quote.countDocuments(),
      Contact.countDocuments(),
      Order.countDocuments({ status: 'pending' }),
      Quote.countDocuments({ status: 'pending' }),
      Contact.countDocuments({ status: 'new' })
    ]);

    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentQuotes = await Quote.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        users: { total: totalUsers },
        products: { total: totalProducts },
        orders: { total: totalOrders, pending: pendingOrders },
        quotes: { total: totalQuotes, pending: pendingQuotes },
        contacts: { total: totalContacts, new: newContacts },
        recentOrders,
        recentQuotes
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   GET /api/admin/users
// @desc    Obtenir tous les utilisateurs
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      count: users.length,
      data: users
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

