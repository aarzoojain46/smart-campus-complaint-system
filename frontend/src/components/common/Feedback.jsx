import { Inbox, Loader2 } from 'lucide-react';

export function Spinner() {
  return (
    <div className="flex justify-center p-10" role="status" aria-label="Loading">
      <Loader2 className="animate-spin text-indigo-600" size={32} />
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {message}
      {onRetry && (
        <button onClick={onRetry} className="ml-3 font-semibold underline">Try again</button>
      )}
    </div>
  );
}

export function EmptyState({ message }) {
  return (
    <div className="p-10 text-center text-slate-500">
      <Inbox className="mx-auto mb-2 text-slate-300" size={36} />
      {message}
    </div>
  );
}
