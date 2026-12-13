
import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '../auth';
import AuthShell from '../components/AuthShell';

export default function Login() {
  const { user, login } = useAuth();
  const loc = useLocation();

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) {
    return (
      <Navigate
        to={loc.state?.from || '/dashboard'}
        replace
      />
    );
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');

    try {
      await login(form);
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to see your saved scores and manage your account."
      footer={
        <>
          New here?{' '}
          <Link
            to="/register"
            className="font-semibold text-brand underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">

        {/* Email */}
        <label className="block text-sm font-semibold text-ink">
          Email address

          <div className="relative mt-2">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              required
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="field w-full pl-10"
            />
          </div>
        </label>

        {/* Password */}
        <label className="block text-sm font-semibold text-ink">
          Password

          <div className="relative mt-2">
            <LockKeyhole
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              required
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="field w-full pl-10 pr-12"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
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

        {/* Remember me + Forgot password */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink/70">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-brand focus:ring-brand"
            />
            Remember me
          </label>

          <Link
            to="/forgot-password"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* Login Button */}
        <button
          type="submit"
          disabled={busy}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? 'Logging in...' : 'Log in'}
        </button>

      </form>
    </AuthShell>
  );
}
