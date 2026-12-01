import clsx from 'clsx';

export function FilterBar<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={clsx(
            'px-4 py-2 rounded-full text-sm border transition-colors',
            value === opt.value
              ? 'bg-white text-black border-white'
              : 'border-white/15 text-white/60 hover:text-white hover:border-white/35'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
