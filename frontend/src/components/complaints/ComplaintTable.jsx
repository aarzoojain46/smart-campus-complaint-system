import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import Badge from '../common/Badge';
import { EmptyState } from '../common/Feedback';
import { formatDate } from '../../utils/format';

// basePath decides where "View" goes, e.g. /admin/complaints
export default function ComplaintTable({ complaints, basePath, showStudent, showStaff }) {
  if (!complaints.length) return <EmptyState message="No complaints found." />;

  const headings = ['Complaint ID', 'Title', showStudent && 'Student', 'Category', 'Priority', showStaff && 'Assigned Staff', 'Status', 'Submitted', 'Actions'].filter(Boolean);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
          <tr>{headings.map((h) => <th key={h} className={`px-3 py-3 whitespace-nowrap ${h === 'Actions' ? 'sticky right-0 bg-slate-50' : ''}`}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {complaints.map((c) => (
            <tr key={c._id} className="hover:bg-slate-50">
              <td className="px-3 py-3 font-mono text-xs whitespace-nowrap">{c.complaintId}</td>
              <td className="min-w-48 px-3 py-3 font-medium">{c.title}</td>
              {showStudent && <td className="px-3 py-3 whitespace-nowrap">{c.submittedBy?.name || 'Deleted user'}</td>}
              <td className="px-3 py-3 whitespace-nowrap">{c.category}</td>
              <td className="px-3 py-3"><Badge value={c.priority} /></td>
              {showStaff && <td className="px-3 py-3 whitespace-nowrap">{c.assignedTo?.name || <span className="text-slate-400">Unassigned</span>}</td>}
              <td className="px-3 py-3"><Badge value={c.status} /></td>
              <td className="px-3 py-3 whitespace-nowrap">{formatDate(c.createdAt)}</td>
              <td className="sticky right-0 bg-white px-3 py-3">
                <Link to={`${basePath}/${c._id}`} className="link inline-flex items-center gap-1"><Eye size={16} /> View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
