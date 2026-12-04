import { useEffect, useState } from 'react';

const emptyExpense = {
  title: '',
  amount: '',
  category: '',
  expense_date: '',
  description: ''
};

export default function ExpenseForm({ expense, onSubmit, loading }) {
  const [form, setForm] = useState(emptyExpense);
  const [error, setError] = useState('');

  useEffect(() => {
    if (expense) {
      setForm({
        title: expense.title || '',
        amount: expense.amount || '',
        category: expense.category || '',
        expense_date: expense.expense_date?.substring(0, 10) || '',
        description: expense.description || ''
      });
    } else {
      setForm(emptyExpense);
    }
  }, [expense]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title || !form.amount || !form.category || !form.expense_date) {
      setError('Title, amount, category, and expense date are required.');
      return;
    }

    if (Number(form.amount) <= 0) {
      setError('Amount must be greater than zero.');
      return;
    }

    setError('');
    onSubmit({
      ...form,
      amount: Number(form.amount)
    });
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      {error && <div className="form-message error">{error}</div>}

      <label htmlFor="title">Description</label>
      <input id="title" name="title" value={form.title} onChange={handleChange} />

      <label htmlFor="amount">Amount (R)</label>
      <input id="amount" name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={handleChange} />

      <label htmlFor="category">Category</label>
      <select id="category" name="category" value={form.category} onChange={handleChange}>
        <option value="">Select a category</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Housing">Housing</option>
        <option value="Utilities">Utilities</option>
        <option value="Health">Health</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Shopping">Shopping</option>
        <option value="Other">Other</option>
      </select>

      <label htmlFor="expense_date">Expense date</label>
      <input id="expense_date" name="expense_date" type="date" value={form.expense_date} onChange={handleChange} />

      <label htmlFor="description">Notes</label>
      <textarea id="description" name="description" rows="3" value={form.description} onChange={handleChange} />

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? 'Saving...' : (expense ? 'Save changes' : 'Add expense')}
      </button>
    </form>
  );
}
