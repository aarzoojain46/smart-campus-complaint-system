export default function Pagination({ info, onChange }) {
  if (!info || info.total === 0) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-500">
      <span>Page {info.page} of {info.pages} ({info.total} records)</span>
      <div className="flex gap-2">
        <button className="btn-secondary" disabled={info.page <= 1} onClick={() => onChange(info.page - 1)}>Previous</button>
        <button className="btn-secondary" disabled={info.page >= info.pages} onClick={() => onChange(info.page + 1)}>Next</button>
      </div>
    </div>
  );
}
