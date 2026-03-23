const { randomUUID } = require('crypto');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const bcrypt = require('bcryptjs');
const path = require('path');

const adapter = new FileSync(path.join(__dirname, '../data/db.json'));
const db = low(adapter);

// Seed default data
db.defaults({
    users: [],
    expenses: []
}).write();

// Seed demo users if empty
if (db.get('users').value().length === 0) {
    const managerPassword = bcrypt.hashSync('password123', 10);
    const empPassword = bcrypt.hashSync('password123', 10);

    db.get('users').push({
        _id: randomUUID(),
        name: 'Sarah Manager',
        email: 'manager@demo.com',
        password: managerPassword,
        role: 'manager'
    }).push({
        _id: 'user-emp-001',
        name: 'John Employee',
        email: 'employee@demo.com',
        password: empPassword,
        role: 'employee'
    }).write();

    // Seed sample expenses
    const sampleExpenses = [
        { _id: 'exp-001', userId: 'user-emp-001', userName: 'John Employee', title: 'Flight to NYC Client Meeting', amount: 420.50, category: 'Travel', status: 'Approved', date: '2026-03-10' },
        { _id: 'exp-002', userId: 'user-emp-001', userName: 'John Employee', title: 'Team Lunch at Bistro', amount: 95.00, category: 'Meals', status: 'Approved', date: '2026-03-12' },
        { _id: 'exp-003', userId: 'user-emp-001', userName: 'John Employee', title: 'Adobe Creative Cloud', amount: 54.99, category: 'Software', status: 'Pending', date: '2026-03-14' },
        { _id: 'exp-004', userId: 'user-emp-001', userName: 'John Employee', title: 'Office Supplies Bundle', amount: 78.30, category: 'Supplies', status: 'Pending', date: '2026-03-15' },
        { _id: 'exp-005', userId: 'user-emp-001', userName: 'John Employee', title: 'Taxi to Airport', amount: 32.00, category: 'Travel', status: 'Rejected', date: '2026-03-08' },
        { _id: 'exp-006', userId: 'user-emp-001', userName: 'John Employee', title: 'Client Dinner', amount: 185.00, category: 'Meals', status: 'Approved', date: '2026-03-11' },
        { _id: 'exp-007', userId: 'user-emp-001', userName: 'John Employee', title: 'GitHub Copilot Subscription', amount: 19.00, category: 'Software', status: 'Pending', date: '2026-03-16' },
        { _id: 'exp-008', userId: 'user-emp-001', userName: 'John Employee', title: 'Hotel Stay (2 nights)', amount: 310.00, category: 'Travel', status: 'Approved', date: '2026-03-09' },
        { _id: 'exp-009', userId: 'user-emp-001', userName: 'John Employee', title: 'Printer Cartridges', amount: 42.50, category: 'Supplies', status: 'Rejected', date: '2026-03-07' },
        { _id: 'exp-010', userId: 'user-emp-001', userName: 'John Employee', title: 'Zoom Pro Plan', amount: 14.99, category: 'Software', status: 'Approved', date: '2026-03-05' },
        { _id: 'exp-011', userId: 'user-emp-001', userName: 'John Employee', title: 'API Conference Ticket', amount: 499.00, category: 'Other', status: 'Pending', date: '2026-03-17' },
        { _id: 'exp-012', userId: 'user-emp-001', userName: 'John Employee', title: 'Standing Desk Mat', amount: 55.00, category: 'Supplies', status: 'Approved', date: '2026-03-06' },
    ];

    db.get('expenses').push(...sampleExpenses).write();
    console.log('✅ Demo data seeded. Login with: manager@demo.com / password123 or employee@demo.com / password123');
}

module.exports = db;
