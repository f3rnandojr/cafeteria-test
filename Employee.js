const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  department: {
    type: String,
    enum: ['TI', 'RH', 'Vendas', 'Financeiro'],
    required: true
  },
  maxAmount: {
    type: Number,
    default: null
  },
  availableBalance: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Employee', employeeSchema);