import ComplaintList from '../../components/complaints/ComplaintList';
import PageHeader from '../../components/common/PageHeader';
import { getAssignedComplaints } from '../../services/complaintService';

export default function AssignedComplaints() {
  return (
    <>
      <PageHeader title="Assigned Complaints" />
      <ComplaintList fetcher={getAssignedComplaints} searchPlaceholder="Search title, student or ID" basePath="/staff/complaints" showStudent />
    </>
  );
}
