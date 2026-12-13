
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  LockKeyhole,
  Zap,
  Info,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Sparkles
} from 'lucide-react';

import Analyzer from '../components/Analyzer';

const steps = [
  {
    number: '01',
    icon: KeyRound,
    title: 'Enter your password',
    description:
      'Type a password to start checking its strength. You will see results as you type.'
  },
  {
    number: '02',
    icon: Zap,
    title: 'Understand your result',
    description:
      'Review your strength score, identify weak points and understand what needs improvement.'
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Make it stronger',
    description:
      'Use the suggestions to improve your password or generate a new one.'
  }
];

const benefits = [
  'Instant password feedback',
  'Easy-to-understand suggestions',
  'Password strength score',
  'Optional breach check'
];

export default function AnalyzerPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-mist">

      {/* PAGE HERO */}
      <section className="relative px-4 pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-5xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/10 bg-white text-brand shadow-sm">
            <ShieldCheck size={32} strokeWidth={1.8} />
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-xs font-bold tracking-wider text-brand shadow-sm">
            <Sparkles size={14} />
            PASSWORD SECURITY TOOL
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl">
            Password
            <span className="block text-brand sm:inline"> Analyzer.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">
            Know how strong your password really is.
            Get an instant security score, discover weaknesses
            and learn how to create stronger passwords.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
            {[
              'Instant results',
              'Simple feedback',
              'Privacy focused'
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-ink/65"
              >
                <CheckCircle2 size={17} className="text-brand" />
                {item}
              </span>
            ))}
          </div>

        </div>
      </section>

      {/* ANALYZER SECTION */}
      <section id="checker" className="scroll-mt-24 px-4 pb-16">
        <div className="mx-auto max-w-3xl">

          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand">
                Start checking
              </p>

              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Test your password
              </h2>

              <p className="mt-2 text-sm leading-6 text-ink/60">
                Enter a password below to see your security results.
              </p>
            </div>

            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm sm:flex">
              <LockKeyhole size={23} />
            </div>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-4 shadow-[0_12px_45px_rgba(16,47,39,0.07)] sm:p-7">
            <Analyzer showSave />
          </div>

          {/* PRIVACY NOTE */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brand/15 bg-white p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-brand">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-ink">
                Your privacy comes first
              </h3>

              <p className="mt-1 text-sm leading-6 text-ink/65">
                Password strength analysis runs in your browser.
                Saving a result stores its score, label and length,
                rather than the password itself. Optional breach
                checking uses a partial hash lookup.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-ink/10 bg-white px-4 py-12">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-center">

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              What you get
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Clear feedback.
              <span className="block text-brand">
                Better decisions.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-ink/65">
              You don't need to be a security expert.
              SecurePass helps you understand password security
              through simple results and practical suggestions.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-xl border border-ink/10 bg-mist/60 p-4"
              >
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-brand"
                />
                <span className="text-sm font-semibold text-ink">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Easy as 1, 2, 3
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              How password analysis works
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/60 sm:text-base">
              Three simple steps to understand and improve your password.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="group rounded-2xl border border-ink/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="font-display text-3xl font-bold text-brand/20">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-ink">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-ink/65">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* GENERATOR CTA */}
      <section className="px-4 pb-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 rounded-3xl bg-ink px-6 py-9 text-center text-white sm:px-10 sm:py-12 md:flex-row md:text-left">

          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-green-300">
              <KeyRound size={27} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold">
                Need a stronger password?
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/65">
                Create a new random password with our password generator.
              </p>
            </div>
          </div>

          <Link
            to="/generator"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-mist"
          >
            Generate Password
            <ArrowRight size={18} />
          </Link>

        </div>

        <p className="mx-auto mt-7 flex max-w-3xl items-center justify-center gap-2 text-center text-xs leading-5 text-ink/50">
          <Info size={15} className="shrink-0" />
          For your safety, avoid entering passwords currently used for important accounts.
        </p>
      </section>

    </main>
  );
}
