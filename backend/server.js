const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');

const app = express(); 

// Middleware
app.use(cors());
app.use(express.json());

// Test API route
app.get('/', (req, res) => {
    res.send('Personal Expense Tracker API is running!');
});
// Test database connection
app.get('/test-db', async (req, res) => {
    let connection;
    try {
        connection = await db.getConnection();
        res.send('MySql Database connection successful!');
    } catch (error) {
        console.error('Error connecting to the database:', error);
        res.status(500).json({
            message: 'Error connecting to the database',
            error: error.message
        });
    } finally {
        if (connection) connection.release();
    }
});

// Authentication routes
app.use('/auth', authRoutes);

// Protected expense routes
app.use('/expenses', expenseRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});