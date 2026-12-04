const db = require('../config/db');

// GET /expenses
exports.getExpenses = async (req, res) => {
    try {
        const [expenses] = await db.execute(
            `SELECT id, title, amount, category, expense_date, description, created_at
             FROM expenses
             WHERE user_id = ?
             ORDER BY expense_date DESC, created_at DESC`,
            [req.user.id]
        );

        return res.json(expenses);
    } catch (error) {
        console.error('Get expenses error:', error);
        return res.status(500).json({ message: 'Unable to retrieve expenses' });
    }
};

// POST /expenses
exports.createExpense = async (req, res) => {
    const { title, description, amount, category, expense_date } = req.body;

    if (!title || amount === undefined || !category || !expense_date) {
        return res.status(400).json({
            message: 'Title, amount, category, and expense date are required'
        });
    }

    if (Number(amount) <= 0) {
        return res.status(400).json({ message: 'Amount must be greater than zero' });
    }

    try {
        const [result] = await db.execute(
            `INSERT INTO expenses
             (user_id, title, amount, category, expense_date, description)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [req.user.id, title.trim(), amount, category.trim(), expense_date, description || '']
        );

        return res.status(201).json({
            id: result.insertId,
            user_id: req.user.id,
            title: title.trim(),
            amount,
            category: category.trim(),
            expense_date,
            description: description || ''
        });
    } catch (error) {
        console.error('Create expense error:', error);
        return res.status(500).json({ message: 'Unable to create expense' });
    }
};

// PUT /expenses/:id
exports.updateExpense = async (req, res) => {
    const { id } = req.params;
    const { title, description, amount, category, expense_date } = req.body;

    if (!title || amount === undefined || !category || !expense_date) {
        return res.status(400).json({
            message: 'Title, amount, category, and expense date are required'
        });
    }

    if (Number(amount) <= 0) {
        return res.status(400).json({ message: 'Amount must be greater than zero' });
    }

    try {
        const [result] = await db.execute(
            `UPDATE expenses
             SET title = ?, amount = ?, category = ?, expense_date = ?, description = ?
             WHERE id = ? AND user_id = ?`,
            [title.trim(), amount, category.trim(), expense_date, description || '', id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        return res.json({
            id: Number(id),
            user_id: req.user.id,
            title: title.trim(),
            amount,
            category: category.trim(),
            expense_date,
            description: description || ''
        });
    } catch (error) {
        console.error('Update expense error:', error);
        return res.status(500).json({ message: 'Unable to update expense' });
    }
};

// DELETE /expenses/:id
exports.deleteExpense = async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await db.execute(
            'DELETE FROM expenses WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        return res.json({ message: 'Expense deleted successfully' });
    } catch (error) {
        console.error('Delete expense error:', error);
        return res.status(500).json({ message: 'Unable to delete expense' });
    }
};
