const Movement = require('../models/Movement');
const Product = require('../models/Product');

exports.getAllMovements = async (req, res) => {
  try {
    const { startDate, endDate, cafeteria, type } = req.query;
    let filter = {};

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    if (cafeteria) filter.cafeteria = cafeteria;
    if (type) filter.type = type;

    const movements = await Movement.find(filter).sort({ date: -1 });
    res.json(movements);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar movimentações' });
  }
};

exports.createMovement = async (req, res) => {
  try {
    const { products, cafeteria, type, invoiceNumber, reason, user } = req.body;
    
    // Atualizar estoque dos produtos
    for (const product of products) {
      await Product.findByIdAndUpdate(
        product.productId,
        { $inc: { stock: product.quantity } }
      );
    }

    // Criar movimentação
    const currentTime = new Date().toLocaleTimeString('pt-BR');
    const movement = await Movement.create({
      products,
      cafeteria,
      type,
      invoiceNumber: type === 'nota_fiscal' ? invoiceNumber : undefined,
      reason: type === 'ajuste' ? reason : undefined,
      user,
      time: currentTime
    });

    res.status(201).json(movement);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar movimentação' });
  }
};