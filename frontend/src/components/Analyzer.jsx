
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  X,
  CircleX,
  CircleCheck,
  Lightbulb,
  Clock,
  KeyRound,
  ShieldAlert,
  RefreshCw,
  Save,
  LockKeyhole,
  Info,
  Search,
  ArrowRight
} from 'lucide-react';

import { analyze } from '../utils/password';
import { saveScore } from '../api';
import { useAuth } from '../auth';
import { pwnedCount } from '../utils/breach';
import Meter from './Meter';

export default function Analyzer({ showSave = false }) {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState('');
  const [breach, setBreach] = useState('');
  const [checking, setChecking] = useState(false);
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();

  const result = useMemo(() => analyze(pw), [pw]);
  const filled = pw.length > 0;
  const strengthColor = filled ? result.color : '#64748B';

  function resetMessages() {
    setStatus('');
    setBreach('');
  }

  function handlePasswordChange(e) {
    setPw(e.target.value);
    resetMessages();
  }

  function clearPassword() {
    setPw('');
    setShow(false);
    resetMessages();
  }

  async function checkBreach() {
    if (!pw || checking) return;

    setChecking(true);
    setBreach('');

    try {
      const count = await pwnedCount(pw);

      if (count > 0) {
        setBreach({
          type: 'warning',
          message: `This password appeared in known data breaches ${count.toLocaleString()} times. Avoid using it.`
        });
      } else {
        setBreach({
          type: 'success',
          message: 'This password was not found in the checked breach database. This does not guarantee that it is completely safe.'
        });
      }
    } catch {
      setBreach({
        type: 'error',
        message: 'Unable to check the breach database. Please check your internet connection and try again.'
      });
    } finally {
      setChecking(false);
    }
  }

  async function save() {
    if (!filled || saving) return;

    setSaving(true);
    setStatus('');

    try {
      await saveScore({
        score: result.score,
        label: result.label,
        length: pw.length
      });

      setStatus(
        'Your password score was saved successfully. Your actual password was not saved.'
      );
    } catch (error) {
      setStatus(error.message || 'Unable to save your score. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="w-full rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      <div className="mb-7 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mist text-brand">
          <ShieldCheck size={26} />
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
            Password Strength Analyzer
          </h2>

          <p className="mt-1 text-sm leading-6 text-ink/60">
            Understand your password strength and learn how to improve it.
          </p>
        </div>
      </div>

      <div className="mb-7 flex items-start gap-3 rounded-2xl border border-brand/15 bg-mist/70 p-4">
        <LockKeyhole size={20} className="mt-0.5 shrink-0 text-brand" />

        <div>
          <p className="text-sm font-bold text-ink">
            Your password stays private
          </p>

          <p className="mt-1 text-xs leading-5 text-ink/65">
            Password strength analysis happens in your browser. Saving history
            stores only the score, strength label and password length.
            Optional breach checking uses a partial hash lookup.
          </p>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="securepass-password"
            className="text-sm font-bold text-ink"
          >
            Enter your password
          </label>

          {filled && (
            <span className="text-xs font-medium text-ink/50">
              {pw.length} characters
            </span>
          )}
        </div>

        <div className="flex items-center rounded-2xl border border-ink/15 bg-mist/50 transition focus-within:border-brand focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/10">
          <KeyRound size={19} className="ml-4 shrink-0 text-ink/40" />

          <input
            id="securepass-password"
            type={show ? 'text' : 'password'}
            value={pw}
            onChange={handlePasswordChange}
            autoComplete="off"
            spellCheck="false"
            placeholder="Type your password here..."
            className="min-w-0 flex-1 bg-transparent px-3 py-4 font-mono text-base text-ink outline-none placeholder:font-sans placeholder:text-sm placeholder:text-ink/40"
            aria-describedby="password-help"
          />

          {filled && (
            <button
              type="button"
              onClick={clearPassword}
              className="mr-1 rounded-lg p-2 text-ink/40 transition hover:bg-ink/5 hover:text-ink"
              aria-label="Clear password"
              title="Clear password"
            >
              <X size={18} />
            </button>
          )}

          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            className="mr-2 flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-brand transition hover:bg-brand/10"
            aria-label={show ? 'Hide password' : 'Show password'}
            aria-pressed={show}
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}

            <span className="hidden sm:inline">
              {show ? 'Hide' : 'Show'}
            </span>
          </button>
        </div>

        <p id="password-help" className="mt-2 text-xs leading-5 text-ink/50">
          Enter a password to see its strength. For sensitive accounts,
          use a sample password rather than your current password.
        </p>
      </div>

      {!filled && (
        <div className="mt-7 rounded-2xl border border-dashed border-ink/15 bg-mist/40 px-5 py-9 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand shadow-sm">
            <Search size={25} />
          </div>

          <h3 className="mt-4 font-bold text-ink">
            Ready to check your password?
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink/55">
            Enter a password above. We will show its strength,
            security checklist and suggestions for improvement.
          </p>
        </div>
      )}

      {filled && (
        <div className="mt-7 space-y-6">
          <div className="rounded-2xl border border-ink/10 bg-mist/50 p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink/45">
                  Password strength
                </p>

                <p
                  className="mt-1 font-display text-2xl font-extrabold"
                  style={{ color: strengthColor }}
                  aria-live="polite"
                >
                  {result.label}
                </p>
              </div>

              <div
                className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-white shadow-sm"
                style={{ color: strengthColor }}
              >
                <span className="text-2xl font-extrabold">
                  {result.score}
                </span>

                <span className="text-[10px] font-bold text-ink/40">
                  / 100
                </span>
              </div>
            </div>

            <Meter
              score={result.score}
              levelIndex={result.levelIndex}
              active={filled}
            />

            <div className="mt-4 flex justify-between text-xs font-medium text-ink/45">
              <span>Weak</span>
              <span>Fair</span>
              <span>Good</span>
              <span>Strong</span>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
              <Clock size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-blue-900">
                Estimated time to crack
              </p>

              <p className="mt-1 text-xl font-extrabold text-blue-800">
                {result.crackTime}
              </p>

              <p className="mt-1 text-xs leading-5 text-blue-700/80">
                This is an approximate estimate based on an offline attack
                scenario of 10,000 guesses per second using slow password
                hashing. Actual results vary depending on the hashing
                algorithm and attacker resources.
              </p>
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">
                  Security checklist
                </h3>

                <p className="mt-1 text-xs text-ink/50">
                  See which password requirements are satisfied.
                </p>
              </div>

              <ShieldCheck className="text-brand" size={24} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {result.checks.map((check) => (
                <div
                  key={check.label}
                  className={`flex items-start gap-3 rounded-xl border p-3 ${
                    check.ok
                      ? 'border-green-200 bg-green-50/70'
                      : 'border-ink/10 bg-mist/40'
                  }`}
                >
                  {check.ok ? (
                    <CircleCheck
                      size={19}
                      className="mt-0.5 shrink-0 text-green-700"
                    />
                  ) : (
                    <CircleX
                      size={19}
                      className="mt-0.5 shrink-0 text-ink/35"
                    />
                  )}

                  <span
                    className={`text-sm ${
                      check.ok
                        ? 'font-medium text-green-800'
                        : 'text-ink/65'
                    }`}
                  >
                    {check.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200/70 bg-amber-50/70 p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-amber-700">
                <Lightbulb size={20} />
              </div>

              <h3 className="font-bold text-amber-950">
                {result.tips.length
                  ? 'How can you improve it?'
                  : 'No obvious weaknesses found'}
              </h3>
            </div>

            {result.tips.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {result.tips.map((tip, index) => (
                  <li
                    key={`${tip}-${index}`}
                    className="flex items-start gap-2 text-sm leading-6 text-amber-950"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-bold">
                      {index + 1}
                    </span>

                    {tip}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-6 text-amber-900/80">
                Your password meets the checks used by this analyzer.
                Continue using unique passwords for different accounts.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-ink/10 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                <ShieldAlert size={21} />
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-ink">
                  Check for known data breaches
                </h3>

                <p className="mt-1 text-xs leading-5 text-ink/55">
                  Check whether this password has appeared in a known
                  leaked-password database.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={checkBreach}
              disabled={checking}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm font-bold text-brand transition hover:bg-brand/10 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {checking ? (
                <>
                  <RefreshCw size={17} className="animate-spin" />
                  Checking database...
                </>
              ) : (
                <>
                  <Search size={17} />
                  Check data breaches
                </>
              )}
            </button>

            <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-ink/45">
              <Info size={15} className="mt-0.5 shrink-0" />

              <span>
                The breach utility should send only the first five characters
                of the SHA-1 hash to the breach service, never the password
                itself. Verify that your breach utility implements this.
              </span>
            </div>

            {breach && (
              <div
                role="status"
                className={`mt-4 rounded-xl border p-4 text-sm leading-6 ${
                  breach.type === 'warning'
                    ? 'border-red-200 bg-red-50 text-red-800'
                    : breach.type === 'success'
                    ? 'border-green-200 bg-green-50 text-green-800'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                }`}
              >
                {breach.message}
              </div>
            )}
          </div>

          {showSave && (
            <div className="border-t border-ink/10 pt-6">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={save}
                    disabled={saving}
                    className="btn-primary flex w-full items-center justify-center gap-2 sm:w-auto"
                  >
                    {saving ? (
                      <RefreshCw size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}

                    {saving ? 'Saving...' : 'Save score to history'}
                  </button>

                  <p className="mt-2 text-xs leading-5 text-ink/45">
                    Only your score, strength label and password length
                    are saved, not the password itself.
                  </p>
                </>
              ) : (
                <div className="rounded-2xl bg-mist/70 p-5">
                  <div className="flex items-center gap-2">
                    <LockKeyhole size={19} className="text-brand" />

                    <h3 className="font-bold text-ink">
                      Track your password scores
                    </h3>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-ink/60">
                    Log in or create a free account to save your
                    analysis results and view them later.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      to="/login"
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      Log in
                      <ArrowRight size={16} />
                    </Link>

                    <Link to="/register" className="btn-ghost">
                      Create account
                    </Link>
                  </div>
                </div>
              )}

              {status && (
                <p
                  role="status"
                  className="mt-3 rounded-xl border border-green-200 bg-green-50 p-3 text-sm leading-6 text-green-800"
                >
                  {status}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
