const db = require('../config/db');
const { randomUUID } = require('crypto');

exports.createExpense = async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;
        if (amount <= 0) return res.status(400).json({ message: 'Amount must be greater than 0' });
        if (new Date(date) > new Date()) return res.status(400).json({ message: 'Date cannot be in the future' });

        const user = db.get('users').find({ _id: req.user.id }).value();
        const expense = {
            _id: randomUUID(),
            userId: req.user.id,
            userName: user?.name || 'Unknown',
            title, amount: parseFloat(amount), category,
            status: 'Pending',
            date,
            createdAt: new Date().toISOString()
        };
        db.get('expenses').push(expense).write();
        res.status(201).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getExpenses = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const { status, category } = req.query;

        let expenses = db.get('expenses').value();

        // Filter by role
        if (req.user.role === 'employee') {
            expenses = expenses.filter(e => e.userId === req.user.id);
        }
        if (status) expenses = expenses.filter(e => e.status === status);
        if (category) expenses = expenses.filter(e => e.category === category);

        // Sort by date desc
        expenses = expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

        const total = expenses.length;
        const paginated = expenses.slice((page - 1) * limit, page * limit);

        res.json({
            expenses: paginated.map(e => ({
                ...e,
                userId: { _id: e.userId, name: e.userName }
            })),
            page, pages: Math.ceil(total / limit), total
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateExpenseStatus = async (req, res) => {
    try {
        if (req.user.role !== 'manager') return res.status(403).json({ message: 'Not authorized' });
        const expense = db.get('expenses').find({ _id: req.params.id }).value();
        if (!expense) return res.status(404).json({ message: 'Expense not found' });

        db.get('expenses').find({ _id: req.params.id }).assign({ status: req.body.status }).write();
        res.json({ ...expense, status: req.body.status });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getExpenseReport = async (req, res) => {
    try {
        let expenses = db.get('expenses').value();
        if (req.user.role === 'employee') {
            expenses = expenses.filter(e => e.userId === req.user.id);
        }

        const grouped = expenses.reduce((acc, e) => {
            if (!acc[e.category]) acc[e.category] = { _id: e.category, totalAmount: 0, count: 0 };
            acc[e.category].totalAmount += e.amount;
            acc[e.category].count += 1;
            return acc;
        }, {});

        res.json(Object.values(grouped));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
