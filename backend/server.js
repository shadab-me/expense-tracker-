const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

// Initialize database (creates + seeds data on first run)
require('./config/db');

const app = express();

// Allow all origins — open CORS for demo app
app.use(cors({ origin: true, credentials: true }));

app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok', message: 'ExpenseHub API is running 🚀' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/expenses', require('./routes/expenseRoutes'));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 ExpenseHub API running on port ${PORT}`));
