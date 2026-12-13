
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  MessageSquare,
  ShieldCheck,
  Send,
  CheckCircle2,
  CircleAlert,
  ArrowLeft,
  LockKeyhole,
  Clock3
} from 'lucide-react';

import { sendContact } from '../api';
import { useAuth } from '../auth';

export default function Contact() {
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: ''
  });

  const [state, setState] = useState('idle');

  const set = (key) => (e) => {
    setForm((previous) => ({
      ...previous,
      [key]: e.target.value
    }));
  };

  async function submit(e) {
    e.preventDefault();
    setState('sending');

    try {
      await sendContact(form);
      setState('sent');
      setForm({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch {
      setState('error');
    }
  }

  return (
    <main className="min-h-screen bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">

        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition hover:text-brand"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        {/* Header */}
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <MessageSquare size={26} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-brand">
            We're here to help
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Let's talk
          </h1>

          <p className="mt-3 text-sm leading-6 text-ink/65 sm:text-base">
            Have a question, suggestion, or feedback about SecurePass?
            Send us a message. We'd love to hear from you.
          </p>
        </div>

        {/* Main content */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Information panel */}
          <aside className="flex flex-col justify-between rounded-3xl bg-ink p-7 text-white sm:p-9">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
                <ShieldCheck size={14} />
                SecurePass support
              </div>

              <h2 className="mt-8 text-2xl font-bold leading-snug sm:text-3xl">
                Your feedback helps us build a safer experience.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65">
                Whether you found a problem or have an idea for a new feature,
                your message helps us improve SecurePass.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white/10 p-2.5 text-white">
                  <Mail size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Questions and feedback</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Share your thoughts or report an issue.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white/10 p-2.5 text-white">
                  <Clock3 size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">We'll review your message</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Your message will be submitted to our support system.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white/10 p-2.5 text-white">
                  <LockKeyhole size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Keep your passwords private</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Never share passwords or sensitive login details.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact form */}
          <section className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-9">
            <div>
              <h2 className="text-xl font-bold text-ink">Send us a message</h2>
              <p className="mt-1 text-sm text-ink/55">
                Fill in the details below and submit your message.
              </p>
            </div>

            {state === 'sent' && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4"
              >
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-green-700" />
                <div>
                  <p className="text-sm font-semibold text-green-800">
                    Message sent successfully!
                  </p>
                  <p className="mt-1 text-xs leading-5 text-green-700">
                    Thank you for contacting SecurePass. We appreciate your feedback.
                  </p>
                </div>
              </div>
            )}

            {state === 'error' && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
              >
                <CircleAlert size={20} className="mt-0.5 shrink-0 text-red-700" />
                <div>
                  <p className="text-sm font-semibold text-red-800">
                    Message could not be sent
                  </p>
                  <p className="mt-1 text-xs leading-5 text-red-700">
                    Please check your connection and try again.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={submit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-ink">
                  Full name
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Enter your name"
                    autoComplete="name"
                    className="field mt-2"
                  />
                </label>

                <label className="block text-sm font-semibold text-ink">
                  Email address
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="field mt-2"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-ink">
                Subject
                <input
                  type="text"
                  maxLength={150}
                  value={form.subject}
                  onChange={set('subject')}
                  placeholder="What is your message about?"
                  className="field mt-2"
                />
              </label>

              <label className="block text-sm font-semibold text-ink">
                Your message
                <textarea
                  required
                  rows={6}
                  maxLength={2000}
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Write your message here..."
                  className="field mt-2 min-h-36 resize-y"
                />
                <span className="mt-1 block text-right text-xs font-normal text-ink/40">
                  {form.message.length}/2000 characters
                </span>
              </label>

              <div className="rounded-xl bg-mist p-3">
                <p className="flex items-start gap-2 text-xs leading-5 text-ink/65">
                  <LockKeyhole size={15} className="mt-0.5 shrink-0 text-brand" />
                  For your security, never include passwords, OTPs, or other sensitive account information.
                </p>
              </div>

              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {state === 'sending' ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending message...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send message
                  </>
                )}
              </button>
            </form>
          </section>
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center text-xs text-ink/45">
          Thank you for being part of the SecurePass community.
        </p>
      </div>
    </main>
  );
}
