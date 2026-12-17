import { Link } from 'react-router-dom';

const TONES = {
  indigo: 'bg-indigo-100 text-indigo-600',
  orange: 'bg-orange-100 text-orange-600',
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  red: 'bg-red-100 text-red-600',
};

export default function StatCard({ label, value, icon: Icon, tone = 'indigo', to }) {
  const card = (
    <div className="card flex h-full items-center justify-between gap-3 hover:border-indigo-300">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className={`rounded-lg p-3 ${TONES[tone]}`}><Icon size={22} /></div>
    </div>
  );
  return to ? <Link to={to}>{card}</Link> : card;
}
