export default function ConfirmModal({ title, message, onConfirm, onCancel, busy }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="card w-full max-w-sm">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-2 text-sm text-slate-500">{message}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button className="btn-secondary" onClick={onCancel} autoFocus>Cancel</button>
          <button className="btn-danger" onClick={onConfirm} disabled={busy}>Delete</button>
        </div>
      </div>
    </div>
  );
}
