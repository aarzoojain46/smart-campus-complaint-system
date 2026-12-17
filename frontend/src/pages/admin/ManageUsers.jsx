import PageHeader from '../../components/common/PageHeader';
import UserTable from '../../components/common/UserTable';

export default function ManageUsers() {
  return (
    <>
      <PageHeader title="Manage Users" subtitle="All registered students" />
      <UserTable role="STUDENT" columns={[['Name', 'name'], ['Email', 'email'], ['Student ID', 'studentId'], ['Department', 'department'], ['Hostel', 'hostel']]} />
    </>
  );
}
