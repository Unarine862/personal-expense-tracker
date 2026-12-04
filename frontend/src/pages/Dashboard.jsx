import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getExpenses } from '../services/expenseService';
import Sidebar from '../components/Sidebar';
import SummaryCard from '../components/SummaryCard';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadExpenses() {
      try {
        const data = await getExpenses();
        setExpenses(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load expenses.');
      } finally {
        setLoading(false);
      }
    }

    loadExpenses();
  }, []);

  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const recentExpenses = expenses.slice(0, 5);

  const categoryTotals = {};
  expenses.forEach((expense) => {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) + Number(expense.amount);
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
            <p className="page-label">Dashboard</p>
            <h1>Welcome, {user?.full_name || 'User'}</h1>
          </div>

          <button className="primary-button add-button" onClick={() => navigate('/expenses/add')}>
            Add expense
          </button>
        </header>

        {loading && <p className="loading-text">Loading expenses...</p>}
        {error && <div className="form-message error">{error}</div>}

        {!loading && !error && (
          <>
            <section className="summary-grid">
              <SummaryCard title="Total expenses" value={formatMoney(total)} detail="All recorded spending" />
              <SummaryCard title="Number of expenses" value={expenses.length} detail="Recorded transactions" />
              <SummaryCard title="Categories" value={Object.keys(categoryTotals).length} detail="Different spending groups" />
            </section>

            <section className="dashboard-grid">
              <article className="content-card">
                <h2>Recent expenses</h2>

                {recentExpenses.length === 0 ? (
                  <p className="empty-text">No expenses recorded yet.</p>
                ) : (
                  <div className="expense-preview-list">
                    {recentExpenses.map((expense) => (
                      <div className="expense-preview" key={expense.id}>
                        <div>
                          <strong>{expense.title}</strong>
                          <span>{expense.category} • {expense.expense_date}</span>
                        </div>
                        <b>{formatMoney(expense.amount)}</b>
                      </div>
                    ))}
                  </div>
                )}
              </article>

              <article className="content-card">
                <h2>Expense categories</h2>

                {Object.keys(categoryTotals).length === 0 ? (
                  <p className="empty-text">No categories yet.</p>
                ) : (
                  <div className="category-list">
                    {Object.entries(categoryTotals).map(([category, amount]) => (
                      <div className="category-row" key={category}>
                        <span>{category}</span>
                        <strong>{formatMoney(amount)}</strong>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </section>
          </>
        )}
      </section>
    </main>
  );
}
