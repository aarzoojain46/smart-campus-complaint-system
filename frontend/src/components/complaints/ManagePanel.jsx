import { useEffect, useState } from 'react';
import { useToast } from '../../context/ToastContext';
import useFetch from '../../hooks/useFetch';
import { getUsers } from '../../services/adminService';
import { getErrorMessage } from '../../services/api';
import { assignComplaint, updateStaffStatus, updateStatus } from '../../services/complaintService';
import { STATUSES } from '../../utils/constants';
import { Select } from '../common/Fields';

// Saves a change and shows the result
function useSave(onChange) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const save = async (request, message) => {
    setBusy(true);
    try {
      onChange(await request());
      toast(message);
    } catch (error) {
      toast(getErrorMessage(error), 'error');
    } finally {
      setBusy(false);
    }
  };
  return [save, busy];
}

export function AssignPanel({ complaint, onChange }) {
  const { data, error } = useFetch(() => getUsers({ role: 'STAFF', limit: 100 }));
  const [save, busy] = useSave(onChange);
  const closed = ['Resolved', 'Rejected'].includes(complaint.status);
  const staff = data?.data.map((s) => ({ value: s._id, text: s.department ? `${s.name} (${s.department})` : s.name })) || [];

  return (
    <div className="card">
      <h2 className="mb-3 font-semibold">Assign staff</h2>
      <Select
        placeholder="Unassigned"
        options={staff}
        value={complaint.assignedTo?._id || ''}
        disabled={busy || closed || !data}
        onChange={(e) => save(() => assignComplaint(complaint._id, e.target.value || null), 'Assignment updated')}
      />
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {closed && <p className="mt-2 text-xs text-slate-500">Reopen the complaint to change the assignment.</p>}
    </div>
  );
}

export function StatusPanel({ complaint, onChange, isStaff }) {
  const options = isStaff ? ['In Progress', 'Resolved'] : STATUSES;
  const initial = () => ({
    status: options.includes(complaint.status) ? complaint.status : 'In Progress',
    resolutionNotes: complaint.resolutionNotes,
  });
  const [form, setForm] = useState(initial);
  const [save, busy] = useSave(onChange);
  const closing = ['Resolved', 'Rejected'].includes(form.status);

  useEffect(() => setForm(initial()), [complaint.updatedAt]);

  if (isStaff && complaint.status === 'Rejected') {
    return <div className="card text-sm text-slate-500">This complaint was rejected. Only an admin can reopen it.</div>;
  }

  const submit = (e) => {
    e.preventDefault();
    const send = isStaff ? updateStaffStatus : updateStatus;
    save(() => send(complaint._id, form), 'Complaint updated');
  };

  return (
    <form className="card space-y-3" onSubmit={submit}>
      <h2 className="font-semibold">Update status</h2>
      <Select label="Status" options={options} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
      <label className="block">
        <span className="label">Resolution notes{closing && ' (required)'}</span>
        <textarea className="input" rows={4} maxLength={2000} required={closing} value={form.resolutionNotes} onChange={(e) => setForm({ ...form, resolutionNotes: e.target.value })} />
      </label>
      <button className="btn-primary w-full" disabled={busy}>{busy ? 'Saving...' : 'Save changes'}</button>
    </form>
  );
}
