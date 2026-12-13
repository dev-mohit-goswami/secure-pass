
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  History as HistoryIcon,
  ShieldCheck,
  Trash2,
  CalendarDays,
  KeyRound,
  ChartNoAxesColumnIncreasing,
  ArrowRight,
  RefreshCw,
  LockKeyhole,
  CircleAlert
} from 'lucide-react';

import { clearHistory, getHistory } from '../api';

export default function History() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    setError('');
    try {
      const data = await getHistory();
      setRows(data);
    } catch {
      setError(
        'Could not load your history. Please check your connection and make sure the backend is running.'
      );
    }
  }

  async function handleClear() {
    if (!window.confirm('Are you sure you want to delete all your analysis history?')) {
      return;
    }

    setClearing(true);
    setError('');

    try {
      await clearHistory();
      setRows([]);
    } catch {
      setError('Could not clear history. Please try again.');
    } finally {
      setClearing(false);
    }
  }

  const averageScore =
    rows?.length > 0
      ? Math.round(rows.reduce((total, row) => total + row.score, 0) / rows.length)
      : 0;

  const getStrengthStyle = (label) => {
    const value = (label || '').toLowerCase();

    if (value.includes('strong') || value.includes('excellent')) {
      return 'bg-green-50 text-green-700';
    }

    if (value.includes('medium') || value.includes('moderate')) {
      return 'bg-yellow-50 text-yellow-700';
    }

    return 'bg-red-50 text-red-700';
  };

  return (
    <main className="min-h-screen bg-mist">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand">
              <HistoryIcon size={14} />
              Your activity
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Analysis history
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-ink/65 sm:text-base">
              Review your previous password strength checks and track your progress.
            </p>
          </div>

          <button
            type="button"
            onClick={loadHistory}
            disabled={rows === null}
            className="btn-ghost inline-flex items-center justify-center gap-2"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Privacy note */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand/15 bg-white p-4">
          <div className="rounded-xl bg-brand/10 p-2 text-brand">
            <ShieldCheck size={21} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink">Your privacy matters</h2>
            <p className="mt-1 text-sm leading-5 text-ink/60">
              This history displays saved analysis details, not the passwords you checked.
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <CircleAlert size={19} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading */}
        {rows === null && !error && (
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white p-12 text-center">
            <RefreshCw className="mx-auto animate-spin text-brand" size={28} />
            <p className="mt-4 text-sm text-ink/60">Loading your history...</p>
          </div>
        )}

        {/* Statistics */}
        {rows && rows.length > 0 && (
          <>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <StatCard
                icon={ChartNoAxesColumnIncreasing}
                label="Total analyses"
                value={rows.length}
                description="Saved password checks"
              />
              <StatCard
                icon={ShieldCheck}
                label="Average score"
                value={`${averageScore}/100`}
                description="Across your saved checks"
              />
              <StatCard
                icon={KeyRound}
                label="Latest score"
                value={`${rows[0]?.score ?? 0}/100`}
                description="Your most recent analysis"
              />
            </div>

            {/* History table */}
            <section className="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-ink/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold text-ink">Your saved analyses</h2>
                  <p className="mt-1 text-xs text-ink/50">
                    {rows.length} {rows.length === 1 ? 'record' : 'records'} found
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={clearing}
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  {clearing ? 'Clearing...' : 'Clear history'}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="bg-mist/70 text-xs uppercase tracking-wide text-ink/55">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Date</th>
                      <th className="px-5 py-4 font-semibold">Strength</th>
                      <th className="px-5 py-4 font-semibold">Score</th>
                      <th className="px-5 py-4 font-semibold">Length</th>
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((row) => (
                      <tr
                        key={row.id}
                        className="border-t border-ink/5 transition hover:bg-mist/40"
                      >
                        <td className="whitespace-nowrap px-5 py-4 text-ink/65">
                          <span className="inline-flex items-center gap-2">
                            <CalendarDays size={15} className="text-ink/35" />
                            {new Date(row.createdAt).toLocaleString()}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStrengthStyle(row.label)}`}
                          >
                            {row.label}
                          </span>
                        </td>

                        <td className="px-5 py-4 font-semibold tabular-nums text-ink">
                          {row.score}/100
                        </td>

                        <td className="px-5 py-4 text-ink/65">
                          {row.length} characters
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* Empty state */}
        {rows && rows.length === 0 && (
          <div className="mt-8 rounded-2xl border border-ink/10 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
              <HistoryIcon size={30} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-ink">
              No analysis history yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/60">
              Your saved password checks will appear here. Start by checking a password and saving its score.
            </p>

            <Link
              to="/analyzer"
              className="btn-primary mt-6 inline-flex items-center gap-2"
            >
              Check password strength
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Footer tip */}
        {rows && rows.length > 0 && (
          <div className="mt-6 flex items-center gap-2 text-xs text-ink/50">
            <LockKeyhole size={14} />
            Only saved analysis details are displayed here.
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink/60">{label}</p>
        <div className="rounded-xl bg-brand/10 p-2 text-brand">
          <Icon size={19} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold tracking-tight text-ink">
        {value}
      </p>

      <p className="mt-1 text-xs text-ink/50">{description}</p>
    </div>
  );
}
