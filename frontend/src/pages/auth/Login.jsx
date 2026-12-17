import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { ErrorMessage } from '../../components/common/Feedback';
import { Field } from '../../components/common/Fields';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../services/api';
import { HOME_PATHS } from '../../utils/constants';

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) {
    // Return to the page that asked for login, if this role may open it
    const from = location.state?.from;
    const home = HOME_PATHS[user.role];
    return <Navigate to={from?.startsWith(home) ? from : home} replace />;
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(form);
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in as a student, admin or maintenance staff">
      <form onSubmit={submit} className="space-y-4">
        <ErrorMessage message={error} />
        <Field label="Email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
        <Field label="Password" name="password" type="password" autoComplete="current-password" required value={form.password} onChange={change} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Logging in...' : 'Log in'}</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">
        New student? <Link className="link" to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
