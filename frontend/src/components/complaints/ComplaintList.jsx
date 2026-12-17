import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import { CATEGORIES, PRIORITIES, STATUSES } from '../../utils/constants';
import { Select } from '../common/Fields';
import { ErrorMessage, Spinner } from '../common/Feedback';
import Pagination from '../common/Pagination';
import ComplaintTable from './ComplaintTable';

// Search, filters, table and pagination used by all three roles.
// The filters live in the URL, so they survive a refresh and can be linked to.
export default function ComplaintList({ fetcher, searchPlaceholder, ...tableProps }) {
  const [params, setParams] = useSearchParams();
  const query = Object.fromEntries(params);
  const { data, loading, error, reload } = useFetch(() => fetcher(query), params.toString());
  const [search, setSearch] = useState(query.search || '');

  const setFilter = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    if (name !== 'page') next.delete('page');
    setParams(next, { replace: true });
  };

  // Wait until typing stops before searching
  useEffect(() => {
    if (search.trim() === (query.search || '')) return;
    const timer = setTimeout(() => setFilter('search', search.trim()), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const filter = (name, placeholder, options) => (
    <Select placeholder={placeholder} options={options} value={query[name] || ''} onChange={(e) => setFilter(name, e.target.value)} />
  );

  return (
    <div className="card p-0">
      <div className="grid gap-3 border-b border-slate-200 p-4 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div className="relative">
          <Search size={16} className="absolute top-3 left-3 text-slate-400" />
          <input className="input pl-9" placeholder={searchPlaceholder} aria-label="Search complaints" maxLength={100} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {filter('category', 'All categories', CATEGORIES)}
        {filter('status', 'All statuses', STATUSES)}
        {filter('priority', 'All priorities', PRIORITIES)}
        {filter('sort', 'Newest first', [{ value: 'oldest', text: 'Oldest first' }, { value: 'updated', text: 'Recently updated' }])}
      </div>

      {error && <div className="p-4"><ErrorMessage message={error} onRetry={reload} /></div>}
      {loading && <Spinner />}
      {!loading && data && (
        <>
          <ComplaintTable complaints={data.data} {...tableProps} />
          <Pagination info={data.pagination} onChange={(page) => setFilter('page', String(page))} />
        </>
      )}
    </div>
  );
}
