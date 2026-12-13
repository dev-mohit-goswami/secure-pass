
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  LockKeyhole,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Eye,
  RefreshCw,
  Lightbulb,
  UserRound,
  Fingerprint,
  Shield,
  Heart
} from 'lucide-react';

import { useAuth } from '../auth';

const features = [
  {
    icon: ShieldCheck,
    title: 'Check Password Strength',
    description:
      'Find out whether your password is weak, good or strong with an easy-to-understand score.'
  },
  {
    icon: Lightbulb,
    title: 'Get Helpful Suggestions',
    description:
      'See what is missing from your password and learn how to make it stronger.'
  },
  {
    icon: KeyRound,
    title: 'Create Strong Passwords',
    description:
      'Generate random passwords that are harder to guess and easier to customize.'
  },
  {
    icon: LockKeyhole,
    title: 'Keep Privacy in Mind',
    description:
      'Password analysis is designed to happen in your browser, keeping the actual password out of score history.'
  }
];

const steps = [
  {
    number: '01',
    icon: KeyRound,
    title: 'Enter a password',
    description:
      'Open the password analyzer and enter a sample password to get started.'
  },
  {
    number: '02',
    icon: Eye,
    title: 'See how strong it is',
    description:
      'Get a simple score, understand weak points and see what needs improvement.'
  },
  {
    number: '03',
    icon: RefreshCw,
    title: 'Make it stronger',
    description:
      'Follow the suggestions or use our password generator to create a new password.'
  }
];

const tips = [
  'Use long passwords or memorable passphrases.',
  'Avoid names, birthdays and easy-to-guess words.',
  'Use a different password for every account.',
  'Consider using a trusted password manager.'
];

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative bg-mist">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:gap-16 lg:px-8">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-sm font-semibold text-brand shadow-sm">
              <ShieldCheck size={17} />
              A simpler way to stay safe online
            </div>

            <h1 className="mt-7 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Make your passwords
              <span className="block text-brand">
                stronger and safer.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-ink/65 sm:text-lg">
              Not sure if your password is strong enough?
              SecurePass helps you check it, understand what
              needs improvement and create stronger passwords
              in just a few simple steps.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/analyzer"
                className="btn-primary inline-flex items-center gap-2"
              >
                Check My Password
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/generator"
                className="btn-ghost inline-flex items-center gap-2"
              >
                <KeyRound size={18} />
                Create a Password
              </Link>
            </div>

            {user ? (
              <Link
                to="/dashboard"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
              >
                Visit your dashboard
                <ArrowRight size={16} />
              </Link>
            ) : (
              <p className="mt-6 text-sm text-ink/55">
                New to SecurePass?{' '}
                <Link
                  to="/register"
                  className="font-semibold text-brand hover:underline"
                >
                  Create a free account
                </Link>
              </p>
            )}

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink/65">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand" />
                Easy to understand
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand" />
                Quick results
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand" />
                Privacy conscious
              </span>
            </div>
          </div>

          {/* SIMPLE HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-md">

            <div className="absolute inset-8 rounded-full bg-brand/10 blur-3xl" />

            <div className="relative rounded-3xl border border-white bg-white p-6 shadow-xl sm:p-8">

              <div className="flex items-center gap-3 border-b border-ink/10 pb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-brand">
                  <ShieldCheck size={27} />
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    Welcome to SecurePass
                  </h2>
                  <p className="text-sm text-ink/50">
                    Your password safety companion
                  </p>
                </div>
              </div>

              <div className="py-9 text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-mist">
                  <Shield size={58} strokeWidth={1.5} className="text-brand" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                  Your safety matters.
                </h3>

                <p className="mt-2 text-sm leading-6 text-ink/55">
                  A few simple steps can make your online accounts safer.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  'Check your password',
                  'Understand your results',
                  'Create stronger passwords'
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-mist/70 p-3"
                  >
                    <CheckCircle2 size={19} className="shrink-0 text-brand" />
                    <span className="text-sm font-medium text-ink/75">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-ink p-4 text-white">
                <Heart size={17} className="text-green-300" />
                <p className="text-sm font-medium">
                  Simple security for everyone.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-b border-ink/10 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-brand">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="font-bold text-ink">Know your password</h3>
              <p className="mt-1 text-xs text-ink/55">Understand its strength</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-brand">
              <Sparkles size={22} />
            </div>
            <div>
              <h3 className="font-bold text-ink">Learn as you go</h3>
              <p className="mt-1 text-xs text-ink/55">Get simple suggestions</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-brand">
              <LockKeyhole size={22} />
            </div>
            <div>
              <h3 className="font-bold text-ink">Build safer habits</h3>
              <p className="mt-1 text-xs text-ink/55">Protect your accounts</p>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Getting started
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Better passwords in three simple steps.
          </h2>

          <p className="mt-4 leading-7 text-ink/60">
            You do not need to be a security expert.
            SecurePass makes it easy to get started.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl border border-ink/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand">
                    <Icon size={24} />
                  </div>

                  <span className="font-display text-3xl font-bold text-brand/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-ink">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-ink/60">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </section>

      {/* FEATURES */}
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-brand">
              What you can do
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Everything you need to improve your password habits.
            </h2>

            <p className="mt-4 leading-7 text-ink/60">
              Simple tools and helpful information to make
              password security less confusing.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-brand/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-ink/60">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">

            <Link
              to="/analyzer"
              className="group flex items-center justify-between rounded-2xl border border-brand/10 bg-white p-6 transition hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-ink">
                    Password Analyzer
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">
                    Check how strong your password is.
                  </p>
                </div>
              </div>

              <ArrowRight className="text-brand transition group-hover:translate-x-1" />
            </Link>

            <Link
              to="/generator"
              className="group flex items-center justify-between rounded-2xl border border-brand/10 bg-white p-6 transition hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand">
                  <KeyRound size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-ink">
                    Password Generator
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">
                    Create a new random password.
                  </p>
                </div>
              </div>

              <ArrowRight className="text-brand transition group-hover:translate-x-1" />
            </Link>

          </div>
        </div>
      </section>

      {/* PASSWORD TIPS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-brand">
              A little advice goes a long way
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Small changes can make a big difference.
            </h2>

            <p className="mt-4 leading-7 text-ink/60">
              Good password habits help protect your personal
              information and reduce the risk of account misuse.
              Start with these simple tips.
            </p>

            <Link
              to="/tips"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-brand hover:underline"
            >
              Read all security tips
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-mist/60 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand">
                <Lightbulb size={23} />
              </div>

              <h3 className="font-display text-xl font-bold text-ink">
                Four good password habits
              </h3>
            </div>

            <div className="space-y-4">
              {tips.map((tip) => (
                <div key={tip} className="flex items-start gap-3">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-brand" />
                  <p className="text-sm leading-6 text-ink/70">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* PRIVACY */}
      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-16 sm:px-6 md:py-20 lg:flex-row lg:px-8">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/10">
            <LockKeyhole size={42} className="text-green-300" />
          </div>

          <div className="max-w-2xl flex-1 text-center lg:text-left">
            <span className="text-sm font-bold uppercase tracking-widest text-green-300">
              Your privacy matters
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Your password is personal. Keep it that way.
            </h2>

            <p className="mt-4 leading-8 text-white/65">
              Password analysis is designed to happen in your browser.
              When you save a result, SecurePass stores password
              strength information rather than the actual password.
              Optional breach checking uses a hash-prefix method.
            </p>
          </div>

          <Link
            to="/about#privacy"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-ink transition hover:bg-mist"
          >
            Learn about privacy
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-brand">
            <Sparkles size={27} />
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold text-ink sm:text-4xl">
            Ready to make your accounts safer?
          </h2>

          <p className="mt-4 leading-7 text-ink/60">
            Start with one password. Learn something useful.
            Take one more step towards better online security.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/analyzer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Check My Password
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/generator"
              className="btn-ghost inline-flex items-center gap-2"
            >
              Create a Password
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
