import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthIntro from '../components/AuthIntro';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
      setError('Please complete every field.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await register(form.fullName, form.email, form.password);
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 900);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to register.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <AuthIntro />

      <section className="auth-card">
        <div className="auth-brand">PET</div>
        <h1>Create account</h1>
        <p className="auth-intro">Start tracking your personal expenses.</p>

        {error && <div className="form-message error" role="alert">{error}</div>}
        {success && <div className="form-message success" role="status">{success}</div>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />

          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />

          <label htmlFor="confirmPassword">Confirm password</label>
          <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} />

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </section>
    </main>
  );
}
