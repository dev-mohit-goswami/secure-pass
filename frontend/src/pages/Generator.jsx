
import { useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  RefreshCw,
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  SlidersHorizontal,
  Sparkles,
  Info,
  CheckCircle2
} from 'lucide-react';

import { analyze, generate } from '../utils/password';
import Meter from '../components/Meter';

const OPTIONS = [
  {
    key: 'upper',
    label: 'Uppercase',
    example: 'A–Z',
    description: 'Capital letters'
  },
  {
    key: 'lower',
    label: 'Lowercase',
    example: 'a–z',
    description: 'Small letters'
  },
  {
    key: 'number',
    label: 'Numbers',
    example: '0–9',
    description: 'Numeric characters'
  },
  {
    key: 'symbol',
    label: 'Symbols',
    example: '!@#$',
    description: 'Special characters'
  }
];

export default function Generator() {
  const [length, setLength] = useState(16);

  const [opts, setOpts] = useState({
    upper: true,
    lower: true,
    number: true,
    symbol: true
  });

  const [tick, setTick] = useState(0);
  const [pw, setPw] = useState('');
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setPw(generate(length, opts));
    setCopied(false);
    setShowPassword(false);
  }, [length, opts, tick]);

  const r = useMemo(() => analyze(pw), [pw]);

  const activeCount = Object.values(opts).filter(Boolean).length;

  function toggle(key) {
    if (opts[key] && activeCount === 1) return;

    setOpts(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(pw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function generateAnother() {
    setTick(prev => prev + 1);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-mist">

      {/* HERO */}
      <section className="px-4 pb-10 pt-12 sm:px-6 md:pb-14 md:pt-16">

        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold text-brand">
            <Sparkles size={17} />
            Smart Password Generator
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Create a
            <span className="text-brand"> Strong Password</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">
            Generate secure, random passwords in seconds.
            Customize the length and character types to create
            a password that protects your online accounts.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm font-medium text-ink/65">

            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-brand" />
              Privacy focused
            </span>

            <span className="flex items-center gap-2">
              <LockKeyhole size={17} className="text-brand" />
              Browser generated
            </span>

            <span className="flex items-center gap-2">
              <Sparkles size={17} className="text-brand" />
              Customizable
            </span>

          </div>
        </div>
      </section>

      {/* GENERATOR */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">

        <div className="overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-xl shadow-brand/10">

          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-5 sm:px-7">

            <div>
              <h2 className="text-xl font-bold text-ink">
                Password Generator
              </h2>

              <p className="mt-1 text-sm text-ink/60">
                Customize your password settings
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-brand">
              <LockKeyhole size={23} />
            </div>

          </div>

          <div className="space-y-7 p-5 sm:p-7">

            {/* PASSWORD DISPLAY */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">

                <label className="text-sm font-bold text-ink">
                  Your generated password
                </label>

                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                >
                  {showPassword ? (
                    <>
                      <EyeOff size={15} />
                      Hide
                    </>
                  ) : (
                    <>
                      <Eye size={15} />
                      Show
                    </>
                  )}
                </button>

              </div>

              <div className="relative rounded-xl border border-brand/15 bg-mist p-4 sm:p-5">

                <p
                  className="min-h-8 break-all pr-1 font-mono text-lg font-semibold tracking-wide text-ink sm:text-2xl"
                  aria-live="polite"
                >
                  {showPassword ? pw : '•'.repeat(pw.length)}
                </p>

              </div>

              {/* Action Buttons */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                <button
                  type="button"
                  onClick={copy}
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check size={18} />
                      Copied successfully
                    </>
                  ) : (
                    <>
                      <Copy size={18} />
                      Copy Password
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={generateAnother}
                  className="btn-ghost inline-flex items-center justify-center gap-2"
                >
                  <RefreshCw size={18} />
                  Generate Another
                </button>

              </div>

              <p className="mt-3 text-center text-xs text-ink/50">
                Generate a new password whenever you need one.
              </p>
            </div>

            {/* STRENGTH */}
            <div className="rounded-xl border border-brand/10 bg-white p-4 sm:p-5">

              <div className="mb-3 flex items-center justify-between gap-3">

                <div>
                  <h3 className="font-bold text-ink">
                    Password Strength
                  </h3>

                  <p className="mt-1 text-xs text-ink/55">
                    Based on your generated password
                  </p>
                </div>

                <span
                  className="rounded-full px-3 py-1 text-sm font-bold"
                  style={{
                    color: r.color,
                    backgroundColor: `${r.color}15`
                  }}
                >
                  {r.label}
                </span>

              </div>

              <Meter
                score={r.score}
                levelIndex={r.levelIndex}
                active
              />

              <div className="mt-3 flex justify-between text-xs text-ink/50">
                <span>Weak</span>
                <span>Strong</span>
              </div>

            </div>

            {/* LENGTH SETTINGS */}
            <div className="border-t border-ink/10 pt-6">

              <div className="mb-5 flex items-center gap-2">
                <SlidersHorizontal size={19} className="text-brand" />

                <h3 className="font-bold text-ink">
                  Customize Password
                </h3>
              </div>

              {/* Length */}
              <div className="rounded-xl bg-mist p-4 sm:p-5">

                <div className="flex items-center justify-between gap-3">

                  <label
                    htmlFor="password-length"
                    className="font-semibold text-ink"
                  >
                    Password Length
                  </label>

                  <span className="rounded-lg bg-white px-4 py-2 font-mono text-lg font-bold text-brand shadow-sm">
                    {length}
                  </span>

                </div>

                <input
                  id="password-length"
                  type="range"
                  min="8"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="mt-5 w-full cursor-pointer accent-brand"
                />

                <div className="mt-2 flex justify-between text-xs text-ink/55">
                  <span>8 characters</span>
                  <span>64 characters</span>
                </div>

                <p className="mt-4 text-xs leading-5 text-ink/60">
                  Tip: Longer passwords are generally harder to guess.
                  Consider using 16 or more characters.
                </p>

              </div>

              {/* Character Options */}
              <div className="mt-6">

                <div className="mb-3 flex items-center justify-between gap-2">

                  <div>
                    <h3 className="font-semibold text-ink">
                      Character Types
                    </h3>

                    <p className="mt-1 text-xs text-ink/55">
                      Choose what your password can contain.
                    </p>
                  </div>

                  <span className="text-xs font-semibold text-brand">
                    {activeCount}/4 selected
                  </span>

                </div>

                <div className="grid gap-3 sm:grid-cols-2">

                  {OPTIONS.map((option) => {
                    const selected = opts[option.key];

                    return (
                      <label
                        key={option.key}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-all ${
                          selected
                            ? 'border-brand bg-mist'
                            : 'border-ink/10 bg-white hover:border-brand/40'
                        }`}
                      >

                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggle(option.key)}
                          className="h-5 w-5 shrink-0 cursor-pointer accent-brand"
                        />

                        <div className="min-w-0 flex-1">

                          <p className="font-semibold text-ink">
                            {option.label}
                          </p>

                          <p className="mt-1 text-xs text-ink/55">
                            {option.description}
                          </p>

                        </div>

                        <span className="rounded-lg bg-white px-2 py-1 font-mono text-xs font-bold text-brand">
                          {option.example}
                        </span>

                      </label>
                    );
                  })}

                </div>

                <p className="mt-3 flex items-center gap-2 text-xs text-ink/55">
                  <Info size={15} className="shrink-0 text-brand" />
                  At least one character type must remain selected.
                </p>

              </div>

            </div>

          </div>

          {/* Card Footer */}
          <div className="border-t border-ink/10 bg-mist px-5 py-4 sm:px-7">

            <div className="flex items-start gap-3">

              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-brand"
              />

              <div>
                <p className="text-sm font-bold text-ink">
                  Your privacy is protected
                </p>

                <p className="mt-1 text-xs leading-6 text-ink/65">
                  Passwords are generated in your browser.
                  They are not sent to the server or saved to your account
                  by this generator.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* TIPS SECTION */}
      <section className="bg-white py-16">

        <div className="mx-auto max-w-5xl px-4 sm:px-6">

          <div className="text-center">

            <span className="text-sm font-bold uppercase tracking-widest text-brand">
              Security tips
            </span>

            <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
              Keep your passwords safe
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/65 sm:text-base">
              Creating a strong password is only the first step.
              Follow these simple security practices.
            </p>

          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">

            {[
              'Use a different password for every important account.',
              'Never share your password with anyone.',
              'Store passwords in a trusted password manager.',
              'Enable two-factor authentication whenever possible.'
            ].map((tip, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-brand/10 bg-mist p-5"
              >

                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-brand"
                />

                <p className="text-sm font-medium leading-7 text-ink/80">
                  {tip}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="bg-ink px-4 py-14 text-center text-white sm:px-6">

        <div className="mx-auto max-w-2xl">

          <ShieldCheck
            size={42}
            className="mx-auto text-green-300"
          />

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Better passwords. Better protection.
          </h2>

          <p className="mt-4 leading-7 text-white/70">
            Create a secure password and take the next step
            towards protecting your online accounts.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({
              top: 0,
              behavior: 'smooth'
            })}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-ink transition hover:bg-mist"
          >
            <RefreshCw size={17} />
            Generate Password
          </button>

        </div>

      </section>

    </main>
  );
}
