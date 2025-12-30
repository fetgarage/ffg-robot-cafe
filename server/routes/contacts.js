const express = require('express');
const Contact = require('../models/Contact');
const { sendAutoReplyEmail } = require('../utils/emailService');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/contacts
// @desc    Créer un message de contact
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message, language = 'fr' } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Tous les champs requis doivent être remplis'
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      company,
      subject,
      message,
      language
    });

    // Envoi de réponse automatique
    await sendAutoReplyEmail(contact, language);

    res.status(201).json({
      success: true,
      message: 'Message envoyé avec succès',
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'envoi du message',
      error: error.message
    });
  }
});

// @route   GET /api/contacts
// @desc    Obtenir tous les messages (Admin)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};

    const contacts = await Contact.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});

// @route   PUT /api/contacts/:id/status
// @desc    Mettre à jour le statut d'un message (Admin)
router.put('/:id/status', protect, authorize('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Message non trouvé'
      });
    }

    res.json({
      success: true,
      data: contact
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

