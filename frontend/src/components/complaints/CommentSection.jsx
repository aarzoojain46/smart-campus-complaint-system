import { useState } from 'react';
import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../services/api';
import { addComment, getComments } from '../../services/complaintService';
import { formatDateTime } from '../../utils/format';
import { ErrorMessage, Spinner } from '../common/Feedback';

export default function CommentSection({ complaintId, title = 'Comments' }) {
  const { data: comments, loading, error, reload } = useFetch(() => getComments(complaintId), complaintId);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const submit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return toast('Write a message first', 'error');
    setBusy(true);
    try {
      await addComment(complaintId, message);
      setMessage('');
      reload();
      toast('Comment added');
    } catch (err) {
      toast(getErrorMessage(err), 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card">
      <h2 className="mb-4 font-semibold">{title}</h2>
      <ErrorMessage message={error} onRetry={reload} />
      {loading && !comments && <Spinner />}
      <ul className="space-y-3">
        {comments?.map((c) => (
          <li key={c._id} className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{c.user?.name || 'Deleted user'}</span>
              {c.user && ` (${c.user.role.toLowerCase()})`} · {formatDateTime(c.createdAt)}
            </p>
            <p className="mt-1 text-sm break-words whitespace-pre-wrap">{c.message}</p>
          </li>
        ))}
      </ul>
      {comments?.length === 0 && <p className="text-sm text-slate-500">No comments yet.</p>}
      <form onSubmit={submit} className="mt-4 space-y-2">
        <textarea className="input" rows={3} maxLength={1000} placeholder="Write a comment..." aria-label="Comment" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="btn-primary" disabled={busy}>{busy ? 'Posting...' : 'Post comment'}</button>
      </form>
    </div>
  );
}
