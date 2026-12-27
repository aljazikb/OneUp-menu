import { formatPrice } from "../i18n";

function ItemCard({ item, lang, t, qty, onOpen, onAdd, index }) {
  const name = item.name[lang];
  return (
    <li
      className="animate-rise group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_6px_24px_-14px_rgb(74_46_115/0.45)] ring-1 ring-plum-900/5 transition-transform active:scale-[0.98]"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="flex flex-1 flex-col text-start focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-plum-600 rounded-3xl"
      >
        <span className="relative block aspect-square w-full overflow-hidden bg-lilac-100">
          <img
            src={item.img}
            alt=""
            width="480"
            height="480"
            loading={index < 4 ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {qty > 0 && (
            <span
              key={qty}
              className="animate-pop absolute start-2.5 top-2.5 grid min-w-7 place-items-center rounded-full bg-plum-800 px-2 py-0.5 text-xs font-bold text-white shadow"
              aria-label={t.inOrder(qty)}
            >
              {qty}×
            </span>
          )}
        </span>
        <span className="flex flex-1 flex-col px-3.5 pb-14 pt-3">
          <span className="text-[15px] font-semibold leading-snug text-plum-950">{name}</span>
          {item.desc && <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-plum-700/70">{item.desc[lang]}</span>}
        </span>
      </button>

      <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-center justify-between">
        <span className="leading-none">
          <span className="text-[17px] font-bold text-plum-900 tabular-nums">{formatPrice(item.price)}</span>
          <span className="ms-1 text-[11px] font-medium text-plum-700/70">{t.currency}</span>
          {item.cal != null && (
            <span className="mt-1 block text-[11px] text-plum-700/60">
              {item.cal} {t.cal}
            </span>
          )}
        </span>
        <button
          type="button"
          onClick={() => onAdd(item.id)}
          aria-label={t.addLabel(name)}
          className="pointer-events-auto grid size-10 place-items-center rounded-full bg-plum-800 text-white shadow-md shadow-plum-800/30 transition hover:bg-plum-700 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default ItemCard;
