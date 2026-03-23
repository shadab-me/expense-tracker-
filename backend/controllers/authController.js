const db = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { randomUUID } = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '30d' });
};

exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const existing = db.get('users').find({ email }).value();
        if (existing) return res.status(400).json({ message: 'User already exists' });

        const hashed = bcrypt.hashSync(password, 10);
        const user = { _id: randomUUID(), name, email, password: hashed, role: role || 'employee' };
        db.get('users').push(user).write();

        res.status(201).json({ _id: user._id, name, email, role: user.role, token: generateToken(user._id, user.role) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = db.get('users').find({ email }).value();
        if (!user) return res.status(401).json({ message: 'Invalid email or password' });

        const match = bcrypt.compareSync(password, user.password);
        if (!match) return res.status(401).json({ message: 'Invalid email or password' });

        res.json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id, user.role) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
