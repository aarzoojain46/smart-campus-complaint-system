import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorMessage } from '../../components/common/Feedback';
import { Field, Select } from '../../components/common/Fields';
import PageHeader from '../../components/common/PageHeader';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../services/api';
import { createComplaint } from '../../services/complaintService';
import { CATEGORIES, PRIORITIES } from '../../utils/constants';

export default function SubmitComplaint() {
  const [form, setForm] = useState({ title: '', description: '', category: '', priority: 'Medium' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const complaint = await createComplaint(form);
      toast(`Complaint ${complaint.complaintId} submitted`);
      navigate(`/student/complaints/${complaint._id}`);
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <PageHeader title="Submit a complaint" subtitle="Describe the problem and where it is" />
      <form onSubmit={submit} className="card space-y-4">
        <ErrorMessage message={error} />
        <Field label="Title" name="title" required minLength={5} maxLength={120} placeholder="e.g. Fan not working in room A-204" value={form.title} onChange={change} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Category" name="category" placeholder="Choose a category" options={CATEGORIES} required value={form.category} onChange={change} />
          <Select label="Priority" name="priority" options={PRIORITIES} value={form.priority} onChange={change} />
        </div>
        <label className="block">
          <span className="label">Description</span>
          <textarea className="input" name="description" rows={6} required minLength={10} maxLength={2000} value={form.description} onChange={change} />
          <span className="text-xs text-slate-400">{form.description.length}/2000</span>
        </label>
        <button className="btn-primary" disabled={busy}>{busy ? 'Submitting...' : 'Submit complaint'}</button>
      </form>
    </div>
  );
}
