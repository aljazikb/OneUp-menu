import { formatPrice } from "../i18n";

// For items without a photo: a compact row, so text-only items still look intentional.
function ItemRow({ item, lang, t, qty, onOpen, onAdd, index }) {
  const name = item.name[lang];
  return (
    <li className="animate-rise relative" style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 pe-16 text-start transition hover:bg-lilac-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-plum-600"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="text-[15px] font-semibold text-plum-950">{name}</span>
            {qty > 0 && (
              <span key={qty} className="animate-pop rounded-full bg-plum-800 px-2 py-0.5 text-[11px] font-bold text-white" aria-label={t.inOrder(qty)}>
                {qty}×
              </span>
            )}
          </span>
          <span className="mt-0.5 block text-xs text-plum-700/60">
            {[item.desc?.[lang], item.cal != null ? `${item.cal} ${t.cal}` : null].filter(Boolean).join(" · ")}
          </span>
        </span>
        <span className="shrink-0 text-end leading-none">
          <span className="text-[16px] font-bold text-plum-900 tabular-nums">{formatPrice(item.price)}</span>
          <span className="ms-1 text-[11px] font-medium text-plum-700/70">{t.currency}</span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => onAdd(item.id)}
        aria-label={t.addLabel(name)}
        className="absolute end-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-plum-800 text-white shadow-md shadow-plum-800/30 transition hover:bg-plum-700 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
      >
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </li>
  );
}

export default ItemRow;
