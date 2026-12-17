import ComplaintList from '../../components/complaints/ComplaintList';
import PageHeader from '../../components/common/PageHeader';
import { getMyComplaints } from '../../services/complaintService';

export default function MyComplaints() {
  return (
    <>
      <PageHeader title="My Complaints" subtitle="Your full complaint history" />
      <ComplaintList fetcher={getMyComplaints} searchPlaceholder="Search by title or complaint ID" basePath="/student/complaints" />
    </>
  );
}
