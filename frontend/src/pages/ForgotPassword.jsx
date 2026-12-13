
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LockKeyhole, Mail, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) {
      setMessage('Please enter your email address.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/auth/forgot-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: email.trim() })
        }
      );

      if (!response.ok) {
        throw new Error('Unable to process your request. Please try again.');
      }

      setMessage(
        'If an account exists with this email, password reset instructions will be sent.'
      );
      setEmail('');
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-mist/40 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-brand">
          <LockKeyhole size={28} />
        </div>

        <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
          Forgot Password?
        </h1>

        <p className="mt-3 text-sm leading-6 text-ink/60">
          Don't worry! Enter your registered email address and
          we'll help you reset your password.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-bold text-ink"
            >
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-ink/15 bg-mist/50 transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
              <Mail size={19} className="ml-4 text-ink/40" />

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                autoComplete="email"
                required
                className="w-full bg-transparent px-3 py-4 text-sm text-ink outline-none placeholder:text-ink/40"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Sending...' : 'Send Reset Instructions'}
          </button>

          {message && (
            <div
              role="status"
              className="rounded-xl border border-brand/15 bg-mist p-3 text-sm leading-6 text-ink"
            >
              {message}
            </div>
          )}
        </form>

        <div className="mt-7 flex items-center gap-2 rounded-xl bg-mist/60 p-3">
          <ShieldCheck size={19} className="shrink-0 text-brand" />

          <p className="text-xs leading-5 text-ink/60">
            Your account security is important. Never share your
            password or reset link with anyone.
          </p>
        </div>

        <Link
          to="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-bold text-brand transition hover:underline"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </div>
    </section>
  );
}
