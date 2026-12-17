import ComplaintList from '../../components/complaints/ComplaintList';
import PageHeader from '../../components/common/PageHeader';
import { getComplaints } from '../../services/adminService';

export default function AllComplaints() {
  return (
    <>
      <PageHeader title="All Complaints" subtitle="Search, filter and manage complaints" />
      <ComplaintList fetcher={getComplaints} searchPlaceholder="Search title, student or ID" basePath="/admin/complaints" showStudent showStaff />
    </>
  );
}
