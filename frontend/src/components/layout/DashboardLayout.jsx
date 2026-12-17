import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ClipboardList, FilePlus2, GraduationCap, LayoutDashboard, LogOut, Menu, UserCircle, Users, Wrench, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const LINKS = {
  STUDENT: [
    ['/student', 'Dashboard', LayoutDashboard],
    ['/student/submit', 'Submit Complaint', FilePlus2],
    ['/student/complaints', 'My Complaints', ClipboardList],
    ['/student/profile', 'Profile', UserCircle],
  ],
  ADMIN: [
    ['/admin', 'Dashboard', LayoutDashboard],
    ['/admin/complaints', 'All Complaints', ClipboardList],
    ['/admin/users', 'Manage Users', Users],
    ['/admin/staff', 'Manage Staff', Wrench],
  ],
  STAFF: [
    ['/staff', 'Dashboard', LayoutDashboard],
    ['/staff/complaints', 'Assigned Complaints', ClipboardList],
  ],
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    window.location.assign('/'); // a full reload also clears any data held in memory
  };

  return (
    <div className="min-h-screen lg:flex">
      <header className="flex items-center justify-between bg-indigo-950 p-4 text-white lg:hidden">
        <span className="flex items-center gap-2 font-bold"><GraduationCap /> Smart Campus</span>
        <button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
      </header>

      {open && <div className="fixed inset-0 z-20 bg-slate-900/50 lg:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-indigo-950 p-4 text-indigo-100 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="flex items-center gap-2 text-lg font-bold text-white"><GraduationCap /> Smart Campus</span>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav className="flex-1 space-y-1">
          {LINKS[user.role].map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to.split('/').length === 2}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-900'}`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-indigo-800 pt-4">
          <p className="truncate text-sm font-semibold text-white">{user.name}</p>
          <p className="mb-3 text-xs text-indigo-300">{user.role}</p>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm hover:text-white">
            <LogOut size={16} /> Log out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
