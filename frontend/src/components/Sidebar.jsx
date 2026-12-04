import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-brand">
          <strong>PET</strong>
          <span>Expense Tracker</span>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/expenses">All Expenses</NavLink>
          <NavLink to="/expenses/add">Add Expense</NavLink>
        </nav>
      </div>

      <div className="sidebar-user">
        <p>{user?.full_name || 'User'}</p>
        <button type="button" onClick={handleLogout}>Logout</button>
      </div>
    </aside>
  );
}
