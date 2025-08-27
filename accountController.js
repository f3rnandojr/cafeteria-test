const Account = require('../models/Account');

exports.getAllAccounts = async (req, res) => {
  try {
    const { monthYear, employee, department, status } = req.query;
    let filter = {};

    if (monthYear) filter.monthYear = monthYear;
    if (employee) filter.employeeId = employee;
    if (department) filter.department = department;
    if (status) filter.status = status;

    const accounts = await Account.find(filter).populate('employeeId');
    res.json(accounts);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar contas' });
  }
};

exports.updateAccountStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const account = await Account.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!account) {
      return res.status(404).json({ message: 'Conta não encontrada' });
    }
    res.json(account);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar conta' });
  }
};

exports.bulkUpdateAccounts = async (req, res) => {
  try {
    const { accountIds, status } = req.body;
    await Account.updateMany(
      { _id: { $in: accountIds } },
      { status }
    );
    res.json({ message: 'Contas atualizadas com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar contas' });
  }
};