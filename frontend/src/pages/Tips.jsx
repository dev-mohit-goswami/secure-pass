
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  KeyRound,
  RefreshCw,
  UserRound,
  Hash,
  LockKeyhole,
  Smartphone,
  AlertTriangle,
  MailWarning,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const tips = [
  {
    title: 'Make it long',
    description:
      'Aim for 12 characters or more. A passphrase made from four or more random words can be both strong and memorable.',
    icon: <KeyRound size={23} />,
    tag: 'Password basics'
  },
  {
    title: 'Use a different password everywhere',
    description:
      'When one website is breached, reused passwords can give attackers access to your other accounts. Keep every password unique.',
    icon: <RefreshCw size={23} />,
    tag: 'Account protection'
  },
  {
    title: 'Avoid personal details',
    description:
      'Names, birthdays, phone numbers and pet names can be easy to discover. Avoid using personal information in passwords.',
    icon: <UserRound size={23} />,
    tag: 'Privacy'
  },
  {
    title: 'Avoid common substitutions',
    description:
      'Replacing a with @ or o with 0 in a common word does not make it reliably secure. Prefer a longer, unpredictable password.',
    icon: <Hash size={23} />,
    tag: 'Password basics'
  },
  {
    title: 'Use a password manager',
    description:
      'A trusted password manager can create and store long, random, unique passwords so you do not have to memorize each one.',
    icon: <LockKeyhole size={23} />,
    tag: 'Smart habits'
  },
  {
    title: 'Turn on two-factor authentication',
    description:
      'Add another verification step, such as an authenticator app or security key, to protect your account if your password is exposed.',
    icon: <Smartphone size={23} />,
    tag: 'Extra security'
  },
  {
    title: 'Never share passwords',
    description:
      'Never share your password through email, text or phone calls. Be cautious of messages pretending to come from trusted companies.',
    icon: <MailWarning size={23} />,
    tag: 'Stay alert'
  },
  {
    title: 'Change passwords after a breach',
    description:
      'If a service reports a data breach, change the affected password promptly. Also update any other account where you reused it.',
    icon: <AlertTriangle size={23} />,
    tag: 'Breach response'
  }
];

export default function Tips() {
  return (
    <div className="min-h-screen bg-mist">

      {/* Hero section */}
      <section className="px-4 pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-5xl text-center">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <ShieldCheck size={30} />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-xs font-bold text-brand">
            <Sparkles size={14} />
            BUILD BETTER SECURITY HABITS
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Small habits.
            <span className="block text-brand">
              Stronger digital security.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ink/65 sm:text-lg">
            Protect your online accounts with simple, practical password
            habits. A few smart decisions can make a big difference.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/analyzer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Check password strength
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/generator"
              className="btn-ghost inline-flex items-center gap-2"
            >
              Generate password
            </Link>
          </div>
        </div>
      </section>

      {/* Tips heading */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-brand">
              YOUR SECURITY CHECKLIST
            </p>

            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              8 habits worth following
            </h2>

            <p className="mt-2 text-sm text-ink/60">
              Follow these tips to make your accounts harder to compromise.
            </p>
          </div>

          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink/65 shadow-sm">
            8 practical tips
          </span>
        </div>

        {/* Tip cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {tips.map((tip, index) => (
            <article
              key={tip.title}
              className="group rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                  {tip.icon}
                </div>

                <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/55">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <span className="mt-5 inline-block text-xs font-bold uppercase tracking-wide text-brand">
                {tip.tag}
              </span>

              <h3 className="mt-2 text-lg font-bold text-ink">
                {tip.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-ink/65">
                {tip.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Important reminder */}
      <section className="px-4 pb-14">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-brand p-7 text-white sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={26} />
              </div>

              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                Remember: security is a habit
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/75">
                A strong password is important, but it is only one part of
                online safety. Use unique passwords, enable two-factor
                authentication and stay alert to suspicious messages.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl bg-white/10 p-6">
              {[
                'Use unique passwords for important accounts',
                'Enable two-factor authentication',
                'Keep your devices and apps updated',
                'Be careful with suspicious links'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-green-300"
                  />
                  <p className="text-sm font-medium text-white/90">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            Ready to improve your password security?
          </h2>

          <p className="mt-3 text-sm leading-7 text-ink/65">
            Check your password strength or create a new, stronger password
            with SecurePass.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/analyzer" className="btn-primary">
              Analyze password
            </Link>

            <Link to="/generator" className="btn-ghost">
              Create password
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
