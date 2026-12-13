
import { useState } from 'react';
import {
  ShieldCheck,
  LockKeyhole,
  Fingerprint,
  Database,
  History,
  MessageSquare,
  ChevronDown,
  CircleHelp,
  CheckCircle2,
  Eye
} from 'lucide-react';

const faqs = [
  [
    'What is password strength?',
    'It describes how hard a password is to guess or brute-force. Length, variety and unpredictability all contribute.'
  ],
  [
    'How does the analyzer work?',
    'It checks length, character types, common passwords, sequences and repeats, then estimates how many guesses an attacker would need.'
  ],
  [
    'What makes a password strong?',
    'It is long, random, unique to one account and not based on personal information.'
  ],
  [
    'Is a high score a guarantee?',
    'No. The score and crack time are estimates. A strong password can still be stolen by phishing or a breach.'
  ],
  [
    'Why use a different password for each account?',
    'A single leak should not unlock every account you own.'
  ],
];

const privacyFeatures = [
  {
    icon: LockKeyhole,
    title: 'Password privacy',
    description:
      'Passwords you analyze are processed in your browser and are not sent to our server, logged or stored.'
  },
  {
    icon: Database,
    title: 'Limited score storage',
    description:
      'When you save a result, only the score, strength label, password length and date are stored with your account.'
  },
  {
    icon: Fingerprint,
    title: 'Protected accounts',
    description:
      'Account passwords are hashed using BCrypt on the server. They are separate from passwords you analyze.'
  },
  {
    icon: History,
    title: 'History control',
    description:
      'You can clear your saved password analysis history at any time from the History page.'
  },
  {
    icon: MessageSquare,
    title: 'Contact messages',
    description:
      'Messages submitted through the contact form are stored so that we can respond to your queries.'
  }
];

function FAQItem({ question, answer, index, isOpen, onToggle }) {
  return (
    <div className="border-b border-ink/10 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="flex items-start gap-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mist text-xs font-bold text-brand">
            {String(index + 1).padStart(2, '0')}
          </span>

          <span className="pt-1 font-semibold text-ink transition-colors hover:text-brand">
            {question}
          </span>
        </span>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
            isOpen
              ? 'rotate-180 bg-brand text-white'
              : 'bg-mist text-brand'
          }`}
        >
          <ChevronDown size={17} />
        </span>
      </button>

      {isOpen && (
        <div className="pb-5 pl-12 pr-8">
          <p className="text-sm leading-7 text-ink/65">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function About() {
  const [openFAQ, setOpenFAQ] = useState(0);

  return (
    <main className="overflow-hidden bg-mist">

      {/* HERO */}
      <section className="relative px-4 pb-16 pt-16 sm:pb-20 sm:pt-20">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-24 h-72 w-72 rounded-full bg-brand/5 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand">
              <ShieldCheck size={15} />
              About SecurePass
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Better password habits.
              <span className="block text-brand">
                Stronger digital security.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">
              SecurePass helps people understand password security,
              identify weak passwords and build better password habits.
              Our goal is to make online security easier to understand
              and accessible to everyone.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/analyzer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <ShieldCheck size={18} />
                Try Password Analyzer
              </a>

              <a
                href="#privacy"
                className="btn-ghost inline-flex items-center gap-2"
              >
                <LockKeyhole size={17} />
                Our Privacy Approach
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="px-4 pb-16">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">

          <div className="rounded-3xl bg-ink p-7 text-white md:col-span-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-light">
              <Eye size={25} />
            </div>

            <h2 className="mt-6 font-display text-2xl font-bold">
              Security through awareness
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/65">
              Understanding password weaknesses is an important
              step towards protecting your digital identity.
            </p>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-7 md:col-span-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Our purpose
            </span>

            <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
              Making password security simple and understandable.
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/65">
              SecurePass provides password strength analysis,
              improvement suggestions and security awareness tools.
              It also offers accounts and saved analysis history
              to help users track their results.
            </p>

            <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
              <CheckCircle2 className="shrink-0 text-brand" size={20} />

              <p className="text-sm font-medium text-ink/75">
                Built to encourage stronger and more responsible
                password habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="border-y border-ink/10 bg-white px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Behind the platform
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Built with modern technologies
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/60">
              SecurePass combines a responsive frontend with a backend
              service to provide its application features.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-mist/50 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                <Fingerprint size={23} />
              </div>

              <h3 className="mt-4 font-bold text-ink">
                Frontend
              </h3>

              <p className="mt-2 text-sm leading-6 text-ink/60">
                React and Tailwind CSS provide the interactive,
                responsive user interface and browser-side
                password analysis.
              </p>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-mist/50 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                <Database size={23} />
              </div>

              <h3 className="mt-4 font-bold text-ink">
                Backend
              </h3>

              <p className="mt-2 text-sm leading-6 text-ink/60">
                Spring Boot handles account authentication using JWT,
                saved password scores and contact messages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[0.8fr_1.2fr]">

          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
              <CircleHelp size={25} />
            </div>

            <span className="mt-6 block text-xs font-bold uppercase tracking-widest text-brand">
              Frequently asked questions
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Got questions?
              <span className="block text-brand">
                We've got answers.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/60">
              Learn more about password strength, how the analyzer
              works and why good password habits matter.
            </p>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white px-5 sm:px-7">
            {faqs.map(([question, answer], index) => (
              <FAQItem
                key={question}
                question={question}
                answer={answer}
                index={index}
                isOpen={openFAQ === index}
                onToggle={() =>
                  setOpenFAQ(openFAQ === index ? -1 : index)
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section id="privacy" className="scroll-mt-24 bg-white px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-brand">
              <LockKeyhole size={25} />
            </div>

            <span className="mt-6 block text-xs font-bold uppercase tracking-widest text-brand">
              Privacy matters
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Your passwords deserve privacy.
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/60">
              We believe password security tools should be designed
              with privacy in mind. Here is how SecurePass handles
              the information described by this application.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {privacyFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex gap-4 rounded-2xl border border-ink/10 bg-mist/40 p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-ink">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-ink/60">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <CircleHelp size={19} className="mt-0.5 shrink-0 text-amber-700" />

            <p className="text-xs leading-6 text-amber-900">
              Privacy statements describe the intended application
              behavior. Verify your frontend, backend, logging and
              breach-check implementation before making these
              guarantees publicly.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-light">
            <ShieldCheck size={29} />
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">
            Take the first step towards stronger passwords.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
            Check your password strength, understand its weaknesses
            and build better security habits with SecurePass.
          </p>

          <a
            href="/analyzer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-mist"
          >
            Analyze Your Password
            <ShieldCheck size={18} />
          </a>
        </div>
      </section>

    </main>
  );
}
