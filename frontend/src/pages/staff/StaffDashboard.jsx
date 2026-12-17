import { CheckCircle2, ClipboardList, Clock, Loader } from 'lucide-react';
import ComplaintTable from '../../components/complaints/ComplaintTable';
import { ErrorMessage, Spinner } from '../../components/common/Feedback';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/dashboard/StatCard';
import { useAuth } from '../../context/AuthContext';
import useFetch from '../../hooks/useFetch';
import { getStaffDashboard } from '../../services/complaintService';

export default function StaffDashboard() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch(getStaffDashboard);

  return (
    <>
      <PageHeader title={`Welcome, ${user.name}`} subtitle="Work assigned to you" />
      <ErrorMessage message={error} onRetry={reload} />
      {loading && <Spinner />}
      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Assigned" value={data.total} icon={ClipboardList} to="/staff/complaints" />
            <StatCard label="Pending" value={data.pending} icon={Clock} tone="orange" to="/staff/complaints?status=Pending" />
            <StatCard label="In Progress" value={data.inProgress} icon={Loader} tone="blue" to="/staff/complaints?status=In+Progress" />
            <StatCard label="Resolved" value={data.resolved} icon={CheckCircle2} tone="green" to="/staff/complaints?status=Resolved" />
          </div>
          <div className="card mt-6 p-0">
            <h2 className="p-4 font-semibold">Recent assignments</h2>
            <ComplaintTable complaints={data.recent} basePath="/staff/complaints" showStudent />
          </div>
        </>
      )}
    </>
  );
}
