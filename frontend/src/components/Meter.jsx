
import { LEVELS } from '../utils/password';

export default function Meter({ score = 0, levelIndex = 0, active = false }) {
  const lit = active ? levelIndex + 1 : 0;
  const activeColor = active
    ? LEVELS[levelIndex]?.color || '#E4DDCC'
    : '#E4DDCC';

  return (
    <div
      className="flex w-full gap-1.5"
      role="meter"
      aria-label="Password strength"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={active ? score : 0}
    >
      {LEVELS.map((level, index) => (
        <span
          key={level.label}
          className="h-2 flex-1 rounded-full transition-colors duration-300"
          style={{
            backgroundColor: index < lit ? activeColor : '#E4DDCC',
          }}
        />
      ))}
    </div>
  );
}
