import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
      <h1 className="text-5xl font-bold text-indigo-600">404</h1>
      <p className="text-slate-500">This page does not exist.</p>
      <Link className="btn-primary" to="/">Back to home</Link>
    </main>
  );
}
