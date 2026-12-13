
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Menu,
  X,
  LayoutDashboard,
  UserRound,
  LogOut,
  ChevronDown,
  KeyRound
} from 'lucide-react';

import { useAuth } from '../auth';
import Avatar from './Avatar';

const publicLinks = [
  { name: 'Home', path: '/' },
  { name: 'Analyzer', path: '/analyzer' },
  { name: 'Generator', path: '/generator' },
  { name: 'Security Tips', path: '/tips'},
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  function handleLogout() {
    logout();
    closeMenus();
    navigate('/login');
  }

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-brand/10 text-brand'
        : 'text-ink/65 hover:bg-mist hover:text-brand'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
            <ShieldCheck size={23} />
          </div>

          <div>
            <span className="block text-xl font-extrabold tracking-tight text-ink">
              Secure<span className="text-brand">Pass</span>
            </span>
            <span className="hidden text-[10px] font-medium tracking-wider text-ink/45 sm:block">
              PASSWORD SECURITY
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {publicLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop user actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink/70 transition hover:bg-mist hover:text-brand"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-xl border border-ink/10 p-1.5 pr-3 transition hover:bg-mist"
                  aria-expanded={profileOpen}
                  aria-label="Open profile menu"
                >
                  <Avatar name={user.name} size="h-8 w-8 text-xs" />
                  <span className="max-w-24 truncate text-sm font-semibold text-ink">
                    {user.name}
                  </span>
                  <ChevronDown size={15} className="text-ink/50" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-3 w-52 overflow-hidden rounded-xl border border-ink/10 bg-white p-2 shadow-xl">
                    <Link
                      to="/profile"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink/70 hover:bg-mist"
                    >
                      <UserRound size={17} />
                      My Profile
                    </Link>

                    <Link
                      to="/history"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink/70 hover:bg-mist"
                    >
                      <KeyRound size={17} />
                      Analysis History
                    </Link>

                    <div className="my-2 border-t border-ink/10" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-ink/70 transition hover:bg-mist hover:text-brand"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="btn-primary inline-flex items-center justify-center"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-ink transition hover:bg-mist lg:hidden"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-ink/10 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="space-y-1">
            {publicLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-brand/10 text-brand'
                      : 'text-ink/70 hover:bg-mist'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 border-t border-ink/10 pt-4">
            {user ? (
              <>
                <div className="mb-3 flex items-center gap-3 px-3">
                  <Avatar name={user.name} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-ink/50">
                      {user.email}
                    </p>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink/70 hover:bg-mist"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <Link
                  to="/profile"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink/70 hover:bg-mist"
                >
                  <UserRound size={18} />
                  My Profile
                </Link>

                <Link
                  to="/history"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink/70 hover:bg-mist"
                >
                  <KeyRound size={18} />
                  Analysis History
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Log out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="rounded-xl border border-ink/10 px-4 py-3 text-center text-sm font-semibold text-ink"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenus}
                  className="btn-primary text-center"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
