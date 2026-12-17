import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Clock, GraduationCap, Loader, XCircle } from 'lucide-react';
import ComplaintTable from '../../components/complaints/ComplaintTable';
import { ErrorMessage, Spinner } from '../../components/common/Feedback';
import PageHeader from '../../components/common/PageHeader';
import CategoryChart from '../../components/dashboard/CategoryChart';
import StatCard from '../../components/dashboard/StatCard';
import useFetch from '../../hooks/useFetch';
import { getDashboard } from '../../services/adminService';

const QUICK_FILTERS = [
  ['Pending', 'status=Pending'],
  ['In Progress', 'status=In+Progress'],
  ['Resolved', 'status=Resolved'],
  ['High priority', 'priority=High'],
];

export default function AdminDashboard() {
  const { data, loading, error, reload } = useFetch(getDashboard);
  const link = (status) => `/admin/complaints?status=${encodeURIComponent(status)}`;

  return (
    <>
      <PageHeader title="Admin Dashboard" subtitle="Overview of all campus complaints">
        <div className="flex flex-wrap gap-2">
          {QUICK_FILTERS.map(([label, query]) => <Link key={label} className="btn-secondary" to={`/admin/complaints?${query}`}>{label}</Link>)}
        </div>
      </PageHeader>
      <ErrorMessage message={error} onRetry={reload} />
      {loading && <Spinner />}
      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard label="Total complaints" value={data.total} icon={ClipboardList} to="/admin/complaints" />
            <StatCard label="Pending" value={data.pending} icon={Clock} tone="orange" to={link('Pending')} />
            <StatCard label="In Progress" value={data.inProgress} icon={Loader} tone="blue" to={link('In Progress')} />
            <StatCard label="Resolved" value={data.resolved} icon={CheckCircle2} tone="green" to={link('Resolved')} />
            <StatCard label="Rejected" value={data.rejected} icon={XCircle} tone="red" to={link('Rejected')} />
            <StatCard label="Total students" value={data.totalStudents} icon={GraduationCap} to="/admin/users" />
          </div>
          <div className="mt-6"><CategoryChart data={data.byCategory} /></div>
          <div className="card mt-6 p-0">
            <h2 className="p-4 font-semibold">Recent complaints</h2>
            <ComplaintTable complaints={data.recent} basePath="/admin/complaints" showStudent showStaff />
          </div>
        </>
      )}
    </>
  );
}
