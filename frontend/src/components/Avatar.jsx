
export default function Avatar({ name, size = 'h-10 w-10 text-base' }) {
  const initials = (name || '?')
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`${size} inline-flex shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-white ring-2 ring-brand ring-offset-2 ring-offset-mist`}
    >
      {initials}
    </span>
  );
}
