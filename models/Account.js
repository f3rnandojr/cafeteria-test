const mongoose = require('mongoose');

const accountItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  name: String,
  quantity: Number,
  price: Number
});

const accountSchema = new mongoose.Schema({
  saleDate: {
    type: Date,
    required: true
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  employeeName: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  items: [accountItemSchema],
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pendente', 'pago'],
    default: 'pendente'
  },
  monthYear: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Account', accountSchema);