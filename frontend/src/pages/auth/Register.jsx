import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { ErrorMessage } from '../../components/common/Feedback';
import { Field } from '../../components/common/Fields';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../services/api';
import { HOME_PATHS } from '../../utils/constants';

const EMPTY = { name: '', email: '', password: '', confirm: '', studentId: '', department: '', hostel: '' };

export default function Register() {
  const { user, register } = useAuth();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={HOME_PATHS[user.role]} replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const input = (name, label, props) => <Field label={label} name={name} value={form[name]} onChange={change} {...props} />;

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setBusy(true);
    setError('');
    try {
      const { confirm, ...data } = form;
      await register(data);
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Create student account" subtitle="Staff accounts are created by the administrator">
      <form onSubmit={submit} className="space-y-3">
        <ErrorMessage message={error} />
        {input('name', 'Full name', { required: true, minLength: 2, maxLength: 80 })}
        {input('email', 'Email', { type: 'email', required: true })}
        {input('password', 'Password (at least 8 characters)', { type: 'password', required: true, minLength: 8, maxLength: 72, autoComplete: 'new-password' })}
        {input('confirm', 'Confirm password', { type: 'password', required: true, autoComplete: 'new-password' })}
        {input('studentId', 'Student ID (optional)', { maxLength: 30 })}
        {input('department', 'Department (optional)', { maxLength: 80 })}
        {input('hostel', 'Hostel (optional)', { maxLength: 80 })}
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Creating account...' : 'Register'}</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">
        Already registered? <Link className="link" to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}
