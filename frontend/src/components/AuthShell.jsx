export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden px-4 py-10 md:grid-cols-5 md:py-16">
      <aside className="hidden rounded-l-2xl bg-ink p-10 text-white md:col-span-2 md:flex md:flex-col md:justify-between">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="10" width="16" height="11" rx="3" fill="#C9A24B" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div>
          <p className="font-display text-3xl font-bold leading-snug">A strong password is the cheapest lock you will ever buy.</p>
          <p className="mt-4 text-sm text-white/70">Your analyzed passwords stay in your browser. Always.</p>
        </div>
      </aside>
      <section className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-10 md:col-span-3 md:rounded-l-none">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-1 text-ink/70">{subtitle}</p>
        <div className="mt-6">{children}</div>
        <p className="mt-6 text-sm text-ink/70">{footer}</p>
      </section>
    </div>
  );
}
