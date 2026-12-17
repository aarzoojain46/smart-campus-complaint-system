import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Clock, FilePlus2, Loader, XCircle } from 'lucide-react';
import ComplaintTable from '../../components/complaints/ComplaintTable';
import { ErrorMessage, Spinner } from '../../components/common/Feedback';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/dashboard/StatCard';
import { useAuth } from '../../context/AuthContext';
import useFetch from '../../hooks/useFetch';
import { getMyComplaints } from '../../services/complaintService';

// The pagination total of a filtered list gives the count for each status
async function loadDashboard() {
  const count = (status) => getMyComplaints({ status, limit: 1 }).then((r) => r.pagination.total);
  const [recent, pending, inProgress, resolved, rejected] = await Promise.all([
    getMyComplaints({ limit: 5 }),
    count('Pending'),
    count('In Progress'),
    count('Resolved'),
    count('Rejected'),
  ]);
  return { recent: recent.data, total: recent.pagination.total, pending, inProgress, resolved, rejected };
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch(loadDashboard);
  const link = (status) => `/student/complaints?status=${encodeURIComponent(status)}`;

  return (
    <>
      <PageHeader title={`Welcome, ${user.name}`} subtitle="Here is the latest on your complaints">
        <Link to="/student/submit" className="btn-primary"><FilePlus2 size={18} /> Submit Complaint</Link>
      </PageHeader>
      <ErrorMessage message={error} onRetry={reload} />
      {loading && <Spinner />}
      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Total" value={data.total} icon={ClipboardList} to="/student/complaints" />
            <StatCard label="Pending" value={data.pending} icon={Clock} tone="orange" to={link('Pending')} />
            <StatCard label="In Progress" value={data.inProgress} icon={Loader} tone="blue" to={link('In Progress')} />
            <StatCard label="Resolved" value={data.resolved} icon={CheckCircle2} tone="green" to={link('Resolved')} />
            <StatCard label="Rejected" value={data.rejected} icon={XCircle} tone="red" to={link('Rejected')} />
          </div>
          <div className="card mt-6 p-0">
            <h2 className="p-4 font-semibold">Recent complaints</h2>
            <ComplaintTable complaints={data.recent} basePath="/student/complaints" />
          </div>
        </>
      )}
    </>
  );
}
