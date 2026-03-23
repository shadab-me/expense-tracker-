const express = require('express');
const { createExpense, getExpenses, updateExpenseStatus, getExpenseReport } = require('../controllers/expenseController');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/report').get(protect, getExpenseReport);
router.route('/').post(protect, createExpense).get(protect, getExpenses);
router.route('/:id/status').put(protect, updateExpenseStatus);

module.exports = router;
