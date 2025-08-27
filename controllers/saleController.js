const Sale = require('../models/Sale');
const Product = require('../models/Product');
const Employee = require('../models/Employee');
const Account = require('../models/Account');

exports.getAllSales = async (req, res) => {
  try {
    const { startDate, endDate, cafeteria, user } = req.query;
    let filter = {};

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    if (cafeteria) filter.cafeteria = cafeteria;
    if (user) filter.user = user;

    const sales = await Sale.find(filter).sort({ date: -1 });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar vendas' });
  }
};

exports.createSale = async (req, res) => {
  try {
    const { items, paymentMethod, cafeteria, isEmployeeSale, employeeId } = req.body;
    
    // Calcular total
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Atualizar estoque dos produtos
    for (const item of items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } }
      );
    }

    // Se for venda para colaborador, criar conta a receber
    if (isEmployeeSale && employeeId) {
      const employee = await Employee.findById(employeeId);
      if (employee) {
        // Atualizar saldo do colaborador
        await Employee.findByIdAndUpdate(
          employeeId,
          { $inc: { availableBalance: -total } }
        );

        // Criar conta a receber
        const currentDate = new Date();
        const monthYear = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}`;
        
        await Account.create({
          saleDate: currentDate,
          employeeId,
          employeeName: employee.name,
          department: employee.department,
          items,
          amount: total,
          status: 'pendente',
          monthYear
        });
      }
    }

    // Criar venda
    const currentTime = new Date().toLocaleTimeString('pt-BR');
    const sale = await Sale.create({
      ...req.body,
      total,
      time: currentTime
    });

    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar venda' });
  }
};