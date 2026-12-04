import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ExpenseForm from '../components/ExpenseForm';
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense
} from '../services/expenseService';

export default function Expenses() {
  const location = useLocation();

  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function loadExpenses() {
    setLoading(true);
    setError('');

    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load expenses.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExpenses();
  }, []);

  useEffect(() => {
    if (location.pathname === '/expenses/add') {
      openAddForm();
    }
  }, [location.pathname]);

  function openAddForm() {
    setSelectedExpense(null);
    setShowForm(true);
  }

  function openEditForm(expense) {
    setSelectedExpense(expense);
    setShowForm(true);
  }

  async function handleSave(formData) {
    setSaving(true);
    setError('');

    try {
      if (selectedExpense) {
        await updateExpense(selectedExpense.id, formData);
      } else {
        await createExpense(formData);
      }

      setShowForm(false);
      setSelectedExpense(null);
      await loadExpenses();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save expense.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(expense) {
    const confirmed = window.confirm(`Delete "${expense.title}"?`);
    if (!confirmed) return;

    try {
      await deleteExpense(expense.id);
      await loadExpenses();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete expense.');
    }
  }

  const categories = ['All', ...new Set(expenses.map((expense) => expense.category))];

  const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory = categoryFilter === 'All' || expense.category === categoryFilter;
    const searchText = search.toLowerCase();
    const matchesSearch =
      expense.title.toLowerCase().includes(searchText) ||
      expense.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  function formatMoney(amount) {
    return `R ${Number(amount).toFixed(2)}`;
  }

  return (
    <main className="app-layout">
      <Sidebar />

      <section className="dashboard-content">
        <header className="page-header">
          <div>
            <p className="page-label">Expense management</p>
            <h1>All Expenses</h1>
          </div>

          <button className="primary-button add-button" onClick={openAddForm}>
            Add expense
          </button>
        </header>

        {error && <div className="form-message error">{error}</div>}

        {showForm && (
          <article className="content-card expense-form-card">
            <h2>{selectedExpense ? 'Edit expense' : 'Add expense'}</h2>
            <ExpenseForm
              expense={selectedExpense}
              onSubmit={handleSave}
              loading={saving}
            />
          </article>
        )}

        <article className="content-card expense-table-card">
          <div className="expense-tools">
            <input
              type="search"
              placeholder="Search expenses..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="loading-text">Loading expenses...</p>
          ) : filteredExpenses.length === 0 ? (
            <p className="empty-text">No expenses match your search.</p>
          ) : (
            <div className="expense-table-wrap">
              <table className="expense-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExpenses.map((expense) => (
                    <tr key={expense.id}>
                      <td>
                        <strong>{expense.title}</strong>
                        {expense.description && <small>{expense.description}</small>}
                      </td>
                      <td>{expense.category}</td>
                      <td>{expense.expense_date?.substring(0, 10)}</td>
                      <td>{formatMoney(expense.amount)}</td>
                      <td>
                        <button className="table-button edit" onClick={() => openEditForm(expense)}>Edit</button>
                        <button className="table-button delete" onClick={() => handleDelete(expense)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>
      </section>
    </main>
  );
}
