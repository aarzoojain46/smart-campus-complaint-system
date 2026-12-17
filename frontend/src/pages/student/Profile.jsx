import { useState } from 'react';
import { Field } from '../../components/common/Fields';
import PageHeader from '../../components/common/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../services/api';
import { updateProfile } from '../../services/authService';

export default function Profile() {
  const { user, setUser } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: user.name, department: user.department || '', hostel: user.hostel || '' });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      setUser(await updateProfile(form));
      toast('Profile updated');
    } catch (error) {
      toast(getErrorMessage(error), 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-xl">
      <PageHeader title="Profile" />
      <form onSubmit={submit} className="card space-y-4">
        <Field label="Email" value={user.email} disabled readOnly />
        <Field label="Student ID" value={user.studentId || 'Not provided'} disabled readOnly />
        <Field label="Full name" name="name" required minLength={2} maxLength={80} value={form.name} onChange={change} />
        <Field label="Department" name="department" maxLength={80} value={form.department} onChange={change} />
        <Field label="Hostel" name="hostel" maxLength={80} value={form.hostel} onChange={change} />
        <button className="btn-primary" disabled={busy}>Save profile</button>
      </form>
    </div>
  );
}
