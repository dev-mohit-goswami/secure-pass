
import { useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../auth';
import { analyze } from '../utils/password';
import AuthShell from '../components/AuthShell';
import Meter from '../components/Meter';

export default function Register() {
  const { user, register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const r = useMemo(
    () => analyze(form.password),
    [form.password]
  );

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setError('');
  };

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  async function submit(e) {
    e.preventDefault();

    if (form.password.length < 8) {
      return setError('Use at least 8 characters for your password.');
    }

    if (form.password !== form.confirm) {
      return setError('The two passwords do not match.');
    }

    setBusy(true);
    setError('');

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password
      });
    } catch (err) {
      setError(err.message || 'Unable to create account.');
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Save your scores and track your progress over time."
      footer={
        <>
          Already registered?{' '}
          <Link
            to="/login"
            className="font-semibold text-brand underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">

        {/* Full Name */}
        <label className="block text-sm font-semibold">
          Full name

          <input
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={set('name')}
            className="field mt-2 w-full"
          />
        </label>

        {/* Email */}
        <label className="block text-sm font-semibold">
          Email

          <input
            required
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={set('email')}
            className="field mt-2 w-full"
          />
        </label>

        {/* Password */}
        <label className="block text-sm font-semibold">
          Password

          <div className="relative mt-2">
            <input
              required
              type={showPassword ? 'text' : 'password'}
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={set('password')}
              className="field w-full pr-12"
            />

            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <Eye size={19} />
              ) : (
                <EyeOff size={19} />
              )}
            </button>
          </div>
        </label>

        {/* Password Strength Meter */}
        {form.password && (
          <div>
            <Meter
              score={r.score}
              levelIndex={r.levelIndex}
              active
            />

            <p className="mt-1 text-sm">
              Strength:{' '}
              <b style={{ color: r.color }}>
                {r.label}
              </b>
            </p>
          </div>
        )}

        {/* Confirm Password */}
        <label className="block text-sm font-semibold">
          Confirm password

          <div className="relative mt-2">
            <input
              required
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={form.confirm}
              onChange={set('confirm')}
              className="field w-full pr-12"
            />

            <button
              type="button"
              onClick={() => setShowConfirm(prev => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand"
              aria-label={showConfirm ? 'Hide password' : 'Show password'}
            >
              {showConfirm ? (
                <Eye size={19} />
              ) : (
                <EyeOff size={19} />
              )}
            </button>
          </div>
        </label>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}

        {/* Register Button */}
        <button
          type="submit"
          disabled={busy}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? 'Creating account...' : 'Create account'}
        </button>

      </form>
    </AuthShell>
  );
}
