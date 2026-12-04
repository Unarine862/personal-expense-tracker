const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense
} = require('../controllers/expenseController');

const router = express.Router();

// Every expense route requires a valid JWT.
router.use(authMiddleware);

router.get('/', getExpenses);
router.post('/', createExpense);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
