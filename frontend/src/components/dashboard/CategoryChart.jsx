// Simple horizontal bar chart, no chart library needed
export default function CategoryChart({ data }) {
  const max = Math.max(1, ...data.map((item) => item.count));
  return (
    <div className="card">
      <h2 className="mb-4 font-semibold">Complaints by category</h2>
      <ul className="space-y-3">
        {data.map((item) => (
          <li key={item.name} className="flex items-center gap-3 text-sm">
            <span className="w-32 shrink-0 text-slate-600">{item.name}</span>
            <span className="h-2.5 flex-1 rounded-full bg-slate-100">
              <span className="block h-full rounded-full bg-indigo-500" style={{ width: `${(item.count / max) * 100}%` }} />
            </span>
            <span className="w-6 text-right font-semibold">{item.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
