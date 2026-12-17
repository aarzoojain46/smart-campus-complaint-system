import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import { getUsers } from '../../services/adminService';
import { formatDate } from '../../utils/format';
import { EmptyState, ErrorMessage, Spinner } from './Feedback';
import Pagination from './Pagination';

// columns: [[heading, field], ...]
export default function UserTable({ role, columns, onDelete, refreshKey = 0 }) {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState({ search: '', page: 1 });
  const { data, loading, error, reload } = useFetch(() => getUsers({ role, ...query }), `${query.search}|${query.page}|${refreshKey}`);

  useEffect(() => {
    const timer = setTimeout(() => setQuery((q) => (q.search === search.trim() ? q : { search: search.trim(), page: 1 })), 400);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="card p-0">
      <div className="border-b border-slate-200 p-4">
        <input className="input max-w-sm" placeholder="Search by name, email or ID" aria-label="Search users" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {error && <div className="p-4"><ErrorMessage message={error} onRetry={reload} /></div>}
      {loading && <Spinner />}
      {!loading && data && (data.data.length === 0 ? <EmptyState message="No users found." /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                {columns.map(([heading]) => <th key={heading} className="px-4 py-3">{heading}</th>)}
                <th className="px-4 py-3">Joined</th>
                {onDelete && <th className="px-4 py-3">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.data.map((user) => (
                <tr key={user._id}>
                  {columns.map(([heading, field]) => <td key={heading} className="px-4 py-3">{user[field] || '-'}</td>)}
                  <td className="px-4 py-3 whitespace-nowrap">{formatDate(user.createdAt)}</td>
                  {onDelete && (
                    <td className="px-4 py-3">
                      <button className="text-red-600" onClick={() => onDelete(user)} aria-label={`Delete ${user.name}`}><Trash2 size={18} /></button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      {!loading && <Pagination info={data?.pagination} onChange={(page) => setQuery({ ...query, page })} />}
    </div>
  );
}
