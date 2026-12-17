import { Link } from 'react-router-dom';
import { Activity, ClipboardCheck, GraduationCap, MessageSquare, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, HOME_PATHS } from '../utils/constants';

const FEATURES = [
  [ClipboardCheck, 'Report in minutes', 'Pick a category and priority, describe the problem and submit.'],
  [Activity, 'Track progress', 'Follow each complaint from Pending to Resolved.'],
  [MessageSquare, 'Stay in touch', 'Exchange comments with the administration and staff.'],
  [ShieldCheck, 'Role-based access', 'Students, admins and staff each see only what they should.'],
];

export default function Landing() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-white">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
        <span className="flex items-center gap-2 text-lg font-bold text-indigo-600"><GraduationCap /> Smart Campus</span>
        <nav className="flex gap-2">
          {user ? (
            <Link className="btn-primary" to={HOME_PATHS[user.role]}>Go to dashboard</Link>
          ) : (
            <>
              <Link className="btn-secondary" to="/login">Log in</Link>
              <Link className="btn-primary" to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>
      <section className="bg-gradient-to-br from-indigo-600 to-blue-600 px-4 py-20 text-center text-white">
        <h1 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">Campus problems, reported and resolved</h1>
        <p className="mx-auto mt-4 max-w-2xl text-indigo-100">
          One place to report hostel, classroom, electricity, Wi-Fi, sanitation and maintenance issues, and to see what happens next.
        </p>
        <Link to={user ? HOME_PATHS[user.role] : '/register'} className="btn mt-8 bg-white text-indigo-700 hover:bg-indigo-50">
          {user ? 'Open your dashboard' : 'Get started as a student'}
        </Link>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 p-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(([Icon, title, text]) => (
          <div key={title} className="card">
            <Icon className="mb-3 text-indigo-600" />
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-slate-500">{text}</p>
          </div>
        ))}
      </section>
      <section className="px-4 pb-12 text-center">
        <h2 className="mb-4 font-semibold">What you can report</h2>
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => <span key={c} className="rounded-full bg-indigo-50 px-4 py-1.5 text-sm text-indigo-700">{c}</span>)}
        </div>
      </section>
    </div>
  );
}
