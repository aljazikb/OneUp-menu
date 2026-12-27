function Stepper({ value, onChange, t, min = 0, size = "md" }) {
  const btn =
    size === "sm"
      ? "size-8"
      : "size-11";
  const base = `${btn} grid place-items-center rounded-full bg-lilac-100 text-plum-900 transition hover:bg-lilac-200 active:scale-90 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600`;
  return (
    <div className="flex items-center gap-2" role="group" aria-label={t.quantity}>
      <button type="button" className={base} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={t.decrease}>
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
      </button>
      <output aria-live="polite" className={`${size === "sm" ? "w-6 text-sm" : "w-8 text-lg"} text-center font-bold tabular-nums`}>
        {value}
      </output>
      <button type="button" className={base} onClick={() => onChange(value + 1)} aria-label={t.increase}>
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      </button>
    </div>
  );
}

export default Stepper;
