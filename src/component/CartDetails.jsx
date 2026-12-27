import { formatPrice } from "../i18n";
import Stepper from "./Stepper";

function CartDetails({ lines, total, count, lang, t, onSetQty, onClear }) {
  return (
    <div className="flex min-h-0 flex-col">
      <div className="px-6 pb-2 pt-4">
        <h2 className="text-2xl font-bold text-plum-950">{t.yourOrder}</h2>
        {count > 0 && <p className="mt-0.5 text-sm text-plum-700/70">{t.itemsCount(count)}</p>}
      </div>

      {lines.length === 0 ? (
        <p className="px-6 pb-10 pt-6 text-center text-plum-700/80">{t.emptyOrder}</p>
      ) : (
        <>
          <ul className="min-h-0 divide-y divide-lilac-200 overflow-y-auto px-5">
            {lines.map(({ item, qty }) => (
              <li key={item.id} className="flex items-center gap-3 py-3">
                <img src={item.img} alt="" width="56" height="56" className="size-14 shrink-0 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-plum-950">{item.name[lang]}</p>
                  <p className="text-sm text-plum-700/70 tabular-nums">
                    {formatPrice(item.price * qty)} {t.currency}
                  </p>
                </div>
                <Stepper size="sm" value={qty} onChange={(q) => onSetQty(item.id, q)} t={t} />
              </li>
            ))}
          </ul>

          <div className="mt-1 border-t border-lilac-200 px-6 pb-5 pt-4">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-plum-900">{t.total}</span>
              <span className="text-2xl font-bold text-plum-900 tabular-nums">
                {formatPrice(total)} <span className="text-sm font-medium text-plum-700/70">{t.currency}</span>
              </span>
            </div>
            <p className="mt-3 flex items-center gap-2 rounded-2xl bg-lilac-100 px-4 py-3 text-sm text-plum-800">
              <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="6" y="2" width="12" height="20" rx="2.5" />
                <path d="M11 18h2" />
              </svg>
              {t.showCashier}
            </p>
            <button
              type="button"
              onClick={onClear}
              className="mt-3 w-full rounded-full py-2.5 text-sm font-semibold text-berry-500 transition hover:bg-lilac-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
            >
              {t.clearOrder}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartDetails;
