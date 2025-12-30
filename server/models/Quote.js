const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
  quoteNumber: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    type: {
      type: String,
      enum: ['purchase', 'rental'],
      required: true
    },
    rentalPeriod: {
      type: String,
      enum: ['daily', 'monthly', 'yearly']
    },
    price: {
      type: Number,
      required: true
    }
  }],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'sent', 'accepted', 'rejected', 'expired'],
    default: 'pending'
  },
  validUntil: {
    type: Date,
    default: function() {
      const date = new Date();
      date.setDate(date.getDate() + 30);
      return date;
    }
  },
  notes: {
    type: String
  },
  pdfPath: {
    type: String
  }
}, {
  timestamps: true
});

quoteSchema.pre('save', async function(next) {
  if (!this.quoteNumber) {
    const count = await mongoose.model('Quote').countDocuments();
    this.quoteNumber = `QUO-${Date.now()}-${count + 1}`;
  }
  next();
});

module.exports = mongoose.model('Quote', quoteSchema);

