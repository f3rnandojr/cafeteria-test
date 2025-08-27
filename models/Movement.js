const mongoose = require('mongoose');

const movementProductSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  }
});

const movementSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  time: String,
  cafeteria: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['nota_fiscal', 'ajuste'],
    required: true
  },
  products: [movementProductSchema],
  invoiceNumber: String,
  reason: String,
  user: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Movement', movementSchema);