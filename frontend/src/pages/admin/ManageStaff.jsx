import { useState } from 'react';
import ConfirmModal from '../../components/common/ConfirmModal';
import { Field } from '../../components/common/Fields';
import PageHeader from '../../components/common/PageHeader';
import UserTable from '../../components/common/UserTable';
import { useToast } from '../../context/ToastContext';
import { createStaff, deleteStaff } from '../../services/adminService';
import { getErrorMessage } from '../../services/api';

const EMPTY = { name: '', email: '', password: '', department: '' };

export default function ManageStaff() {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const run = async (request, message) => {
    setBusy(true);
    try {
      await request();
      toast(message);
      setRefreshKey((k) => k + 1);
      return true;
    } catch (error) {
      toast(getErrorMessage(error), 'error');
      return false;
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (await run(() => createStaff(form), 'Staff account created')) setForm(EMPTY);
  };

  const remove = async () => {
    await run(() => deleteStaff(selected._id), 'Staff account deleted');
    setSelected(null);
  };

  const input = (name, label, props) => <Field label={label} name={name} value={form[name]} onChange={change} {...props} />;

  return (
    <>
      <PageHeader title="Manage Staff" subtitle="Maintenance staff accounts" />
      <form onSubmit={submit} className="card mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5 xl:items-end">
        {input('name', 'Name', { required: true, minLength: 2 })}
        {input('email', 'Email', { type: 'email', required: true, autoComplete: 'off' })}
        {input('password', 'Temporary password', { type: 'password', required: true, minLength: 8, autoComplete: 'new-password' })}
        {input('department', 'Department')}
        <button className="btn-primary" disabled={busy}>Add staff</button>
      </form>
      <UserTable role="STAFF" columns={[['Name', 'name'], ['Email', 'email'], ['Department', 'department']]} onDelete={setSelected} refreshKey={refreshKey} />
      {selected && (
        <ConfirmModal title="Delete staff account?" message={`${selected.name} will no longer be able to log in.`} busy={busy} onConfirm={remove} onCancel={() => setSelected(null)} />
      )}
    </>
  );
}
