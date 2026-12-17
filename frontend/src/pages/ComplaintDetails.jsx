import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import CommentSection from '../components/complaints/CommentSection';
import { AssignPanel, StatusPanel } from '../components/complaints/ManagePanel';
import Badge from '../components/common/Badge';
import ConfirmModal from '../components/common/ConfirmModal';
import { ErrorMessage, Spinner } from '../components/common/Feedback';
import PageHeader from '../components/common/PageHeader';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import useFetch from '../hooks/useFetch';
import { getErrorMessage } from '../services/api';
import { deleteComplaint, getComplaint } from '../services/complaintService';
import { formatDateTime } from '../utils/format';

// One page for all roles. The panels shown depend on who is logged in.
export default function ComplaintDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const { data, loading, error, reload } = useFetch(() => getComplaint(id), id);
  const [complaint, setComplaint] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => setComplaint(data), [data]);

  const remove = async () => {
    setDeleting(true);
    try {
      await deleteComplaint(id);
      toast('Complaint deleted');
      navigate('/admin/complaints', { replace: true });
    } catch (err) {
      toast(getErrorMessage(err), 'error');
      setDeleting(false);
      setConfirming(false);
    }
  };

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (loading || !complaint) return <Spinner />;

  const isAdmin = user.role === 'ADMIN';
  const isStaff = user.role === 'STAFF';
  const student = complaint.submittedBy;
  const details = [
    ['Category', complaint.category],
    ['Submitted by', student ? `${student.name}${student.studentId ? ` (${student.studentId})` : ''}` : 'Deleted user'],
    ['Hostel', student?.hostel || '-'],
    ['Assigned to', complaint.assignedTo?.name || 'Unassigned'],
    ['Submitted on', formatDateTime(complaint.createdAt)],
    ['Last updated', formatDateTime(complaint.updatedAt)],
    ['Resolved on', formatDateTime(complaint.resolvedAt)],
  ];

  return (
    <>
      <button onClick={() => navigate(-1)} className="link mb-3 inline-flex items-center gap-1 text-sm"><ArrowLeft size={16} /> Back</button>
      <PageHeader title={complaint.title} subtitle={complaint.complaintId}>
        <div className="flex items-center gap-2">
          <Badge value={complaint.priority} />
          <Badge value={complaint.status} />
          {isAdmin && <button className="btn-danger" onClick={() => setConfirming(true)}><Trash2 size={16} /> Delete</button>}
        </div>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="card">
            <p className="break-words whitespace-pre-wrap">{complaint.description}</p>
            <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {complaint.resolutionNotes && (
            <div className={`card ${complaint.status === 'Rejected' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}>
              <h2 className="mb-1 font-semibold">Resolution notes</h2>
              <p className="text-sm break-words whitespace-pre-wrap">{complaint.resolutionNotes}</p>
            </div>
          )}
          <CommentSection complaintId={id} title={isStaff ? 'Progress updates and comments' : 'Comments'} />
        </div>
        {(isAdmin || isStaff) && (
          <div className="space-y-6">
            {isAdmin && <AssignPanel complaint={complaint} onChange={setComplaint} />}
            <StatusPanel complaint={complaint} onChange={setComplaint} isStaff={isStaff} />
          </div>
        )}
      </div>

      {confirming && (
        <ConfirmModal title="Delete complaint?" message="The complaint and its comments will be permanently removed." busy={deleting} onConfirm={remove} onCancel={() => setConfirming(false)} />
      )}
    </>
  );
}
