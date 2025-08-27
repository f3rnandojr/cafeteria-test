const mongoose = require('mongoose');

const saleItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  }
});

const saleSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  time: String,
  user: {
    type: String,
    required: true
  },
  items: [saleItemSchema],
  total: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['dinheiro', 'cartao', 'pix', 'debito'],
    required: true
  },
  cafeteria: {
    type: String,
    required: true
  },
  isEmployeeSale: {
    type: Boolean,
    default: false
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee'
  }
});

module.exports = mongoose.model('Sale', saleSchema);