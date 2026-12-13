
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  LockKeyhole,
  TrendingUp,
  Award,
  Activity,
  ArrowRight,
  Plus,
  History,
  UserRound,
  Sparkles,
  RefreshCw
} from 'lucide-react';

import { useAuth } from '../auth';
import { getHistory } from '../api';
import { levelOf } from '../utils/password';
import Avatar from '../components/Avatar';

export default function Dashboard() {
  const { user } = useAuth();

  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getHistory()
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((e) => {
        if (active) setError(e.message || 'Unable to load your history.');
      });

    return () => {
      active = false;
    };
  }, []);

  const total = rows?.length || 0;

  const avg = total
    ? Math.round(rows.reduce((sum, row) => sum + row.score, 0) / total)
    : null;

  const best = total
    ? Math.max(...rows.map((row) => row.score))
    : null;

  const trend = (rows || []).slice(0, 12).reverse();

  const stats = [
    {
      label: 'Saved checks',
      value: total,
      description: 'Total password checks',
      icon: <LockKeyhole size={21} />,
      color: 'bg-blue-50 text-blue-700'
    },
    {
      label: 'Average score',
      value: avg !== null ? `${avg}/100` : '–',
      description: 'Your overall strength',
      icon: <Activity size={21} />,
      color: 'bg-green-50 text-green-700'
    },
    {
      label: 'Best score',
      value: best !== null ? `${best}/100` : '–',
      description: 'Your strongest result',
      icon: <Award size={21} />,
      color: 'bg-amber-50 text-amber-700'
    }
  ];

  const actions = [
    {
      title: 'Check a password',
      description: 'Analyze password strength and identify weaknesses.',
      to: '/analyzer',
      icon: <ShieldCheck size={23} />,
      label: 'Open analyzer'
    },
    {
      title: 'Generate password',
      description: 'Create a strong password with custom settings.',
      to: '/generator',
      icon: <Sparkles size={23} />,
      label: 'Create password'
    },
    {
      title: 'View history',
      description: 'Review your previously saved password scores.',
      to: '/history',
      icon: <History size={23} />,
      label: 'See history'
    },
    {
      title: 'Edit profile',
      description: 'Manage your personal details and account security.',
      to: '/profile',
      icon: <UserRound size={23} />,
      label: 'Manage account'
    }
  ];

  return (
    <div className="min-h-screen bg-mist px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">

        {/* Welcome section */}
        <section className="relative overflow-hidden rounded-3xl bg-brand p-6 text-white shadow-sm sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -bottom-24 right-40 h-52 w-52 rounded-full bg-white/5" />

          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Avatar
                name={user.name}
                size="h-16 w-16 text-2xl"
              />

              <div>
                <p className="text-sm font-medium text-white/70">
                  Your SecurePass dashboard
                </p>

                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Welcome back, {user.name?.split(' ')[0] || 'User'}!
                </h1>

                <p className="mt-2 text-sm text-white/75">
                  Keep your digital accounts safe with stronger passwords.
                </p>
              </div>
            </div>

            <Link
              to="/analyzer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand transition hover:bg-white/90"
            >
              <Plus size={18} />
              New password check
            </Link>
          </div>
        </section>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <span>{error}</span>

            <button
              type="button"
              onClick={() => {
                setError('');
                setRows(null);

                getHistory()
                  .then(setRows)
                  .catch((e) => setError(e.message || 'Unable to load history.'));
              }}
              className="inline-flex items-center gap-2 font-semibold hover:underline"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-ink">
              Your password overview
            </h2>

            <p className="mt-1 text-sm text-ink/60">
              A quick look at your saved password analysis results.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink/65">
                    {stat.label}
                  </span>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>

                {rows === null && !error ? (
                  <div className="mt-5 h-10 w-24 animate-pulse rounded-lg bg-ink/10" />
                ) : (
                  <p className="mt-4 text-3xl font-bold tracking-tight text-ink">
                    {stat.value}
                  </p>
                )}

                <p className="mt-2 text-xs text-ink/50">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* History and chart */}
        <section className="mt-10 grid gap-6 lg:grid-cols-3">

          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-ink">
                  Password strength history
                </h2>

                <p className="mt-1 text-sm text-ink/60">
                  Your latest {trend.length} saved password scores.
                </p>
              </div>

              <span className="rounded-full bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand">
                Last 12 checks
              </span>
            </div>

            {rows === null && !error ? (
              <div className="mt-8 flex h-44 items-end gap-3">
                {[45, 70, 55, 85, 60, 75, 40, 90, 65, 80].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 animate-pulse rounded-t-lg bg-ink/10"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            ) : trend.length === 0 ? (
              <div className="mt-8 rounded-xl bg-mist px-5 py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <Activity size={26} />
                </div>

                <h3 className="mt-4 font-bold text-ink">
                  No saved scores yet
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm text-ink/60">
                  Start analyzing your passwords and save your results to see
                  your progress here.
                </p>

                <Link
                  to="/analyzer"
                  className="btn-primary mt-5 inline-flex items-center gap-2"
                >
                  Check a password
                  <ArrowRight size={17} />
                </Link>
              </div>
            ) : (
              <>
                <div
                  className="mt-8 flex h-48 items-end gap-2 rounded-xl bg-mist p-4 sm:gap-3"
                  role="img"
                  aria-label={`Bar chart showing your last ${trend.length} password scores`}
                >
                  {trend.map((row) => (
                    <div
                      key={row.id}
                      className="group relative flex h-full flex-1 items-end"
                      title={`${row.label}: ${row.score}/100`}
                    >
                      <div
                        className="w-full rounded-t-md transition-all duration-300 group-hover:opacity-75"
                        style={{
                          height: `${Math.max(row.score, 4)}%`,
                          background: levelOf(row.score).color
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink/55">
                  <span>Older checks</span>
                  <span>Latest checks</span>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 border-t border-ink/10 pt-4 text-xs text-ink/65">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    Weak
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    Medium
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                    Strong
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Security tip */}
          <aside className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <ShieldCheck size={25} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-ink">
              Security reminder
            </h2>

            <p className="mt-3 text-sm leading-7 text-ink/65">
              Use a unique password for every important account. Avoid
              reusing passwords, and consider using a trusted password
              manager to store them securely.
            </p>

            <div className="mt-6 rounded-xl bg-mist p-4">
              <p className="text-sm font-bold text-ink">
                Quick security tip
              </p>

              <p className="mt-2 text-sm leading-6 text-ink/65">
                Enable two-factor authentication wherever it is available.
              </p>
            </div>

            <Link
              to="/profile"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline"
            >
              Manage account
              <ArrowRight size={17} />
            </Link>
          </aside>
        </section>

        {/* Quick actions */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-ink">
              Quick actions
            </h2>

            <p className="mt-1 text-sm text-ink/60">
              Everything you need to manage your password security.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {actions.map((action) => (
              <Link
                key={action.title}
                to={action.to}
                className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                  {action.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-ink">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-ink/60">
                    {action.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand">
                    {action.label}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom note */}
        <div className="mt-10 flex items-center justify-center gap-2 rounded-xl border border-brand/10 bg-white p-4 text-center text-xs text-ink/55">
          <ShieldCheck size={16} className="shrink-0 text-brand" />
          Stay protected. Keep your passwords unique, strong, and private.
        </div>

      </div>
    </div>
  );
}
