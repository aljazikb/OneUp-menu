import { useState } from "react";
import { formatPrice } from "../i18n";
import Stepper from "./Stepper";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600";
const primaryBtn = `flex h-13 w-full items-center justify-between gap-2 rounded-full bg-plum-800 px-6 text-[15px] font-semibold text-white shadow-lg shadow-plum-800/30 transition hover:bg-plum-700 active:scale-[0.98] ${focusRing}`;

function Total({ total, t }) {
  return (
    <span className="tabular-nums">
      {formatPrice(total)} <span className="text-xs font-medium opacity-80">{t.currency}</span>
    </span>
  );
}

function PayNote({ t }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-lilac-100 px-4 py-3 text-plum-900">
      <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
        <path d="M2.5 10h19M6.5 15h4" />
      </svg>
      <div>
        <p className="text-sm font-semibold">{t.payAtCashier}</p>
        <p className="text-xs text-plum-700/80">{t.payAtCashierHint}</p>
      </div>
    </div>
  );
}

function CartDetails({ lines, total, count, lang, t, onSetQty, onPlaced, onDone }) {
  const [step, setStep] = useState("cart");
  const [name, setName] = useState("");
  const [mode, setMode] = useState("table");
  const [table, setTable] = useState("");
  const [tried, setTried] = useState(false);
  const [order, setOrder] = useState(null);

  const nameMissing = !name.trim();
  const tableMissing = mode === "table" && !table.trim();

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (nameMissing || tableMissing) return;
    setOrder({ number: Math.floor(100 + Math.random() * 900), name: name.trim(), mode, table: table.trim(), total, count });
    setStep("done");
    onPlaced();
  };

  if (step === "done" && order) {
    return (
      <div className="flex flex-col items-center px-6 pb-6 pt-8 text-center" role="status">
        <div className="animate-pop grid size-16 place-items-center rounded-full bg-plum-800 text-white shadow-lg shadow-plum-800/30">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-plum-950">{t.orderSent}</h2>
        <p className="mt-1 text-sm text-plum-700/70">{order.name}</p>
        <div className="mt-5 w-full rounded-3xl bg-lilac-100 px-5 py-4">
          <p className="text-xs font-medium text-plum-700/70">{t.orderNumber}</p>
          <p className="mt-1 text-4xl font-bold tracking-wider text-plum-900 tabular-nums" dir="ltr">#{order.number}</p>
          <p className="mt-2 text-sm text-plum-800">
            {t.itemsCount(order.count)} · {formatPrice(order.total)} {t.currency}
          </p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-plum-700/80">
          {order.mode === "table" ? t.sentHintTable(order.table) : t.sentHintPickup}
        </p>
        <button type="button" onClick={onDone} className={`mt-6 h-12 w-full rounded-full bg-plum-800 font-semibold text-white transition hover:bg-plum-700 ${focusRing}`}>
          {t.newOrder}
        </button>
      </div>
    );
  }

  if (step === "details") {
    return (
      <form onSubmit={submit} noValidate className="flex min-h-0 flex-col">
        <div className="flex items-center gap-2 px-4 pt-3">
          <button type="button" onClick={() => setStep("cart")} aria-label={t.back} className={`grid size-10 place-items-center rounded-full text-plum-900 transition hover:bg-lilac-100 ${focusRing}`}>
            <svg viewBox="0 0 24 24" className="size-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <h2 className="text-xl font-bold text-plum-950">{t.orderDetails}</h2>
        </div>

        <div className="min-h-0 space-y-5 overflow-y-auto px-6 pb-4 pt-4">
          <div>
            <label htmlFor="order-name" className="block text-sm font-semibold text-plum-900">{t.yourName}</label>
            <input
              id="order-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.namePlaceholder}
              autoComplete="given-name"
              aria-invalid={tried && nameMissing}
              aria-describedby={tried && nameMissing ? "order-name-error" : undefined}
              className="mt-1.5 h-12 w-full rounded-2xl bg-lilac-50 px-4 text-[16px] text-plum-950 ring-1 ring-plum-900/15 placeholder:text-plum-700/40 focus:outline-none focus:ring-2 focus:ring-plum-600 aria-[invalid=true]:ring-berry-500"
            />
            {tried && nameMissing && <p id="order-name-error" className="mt-1 text-xs text-berry-500">{t.nameError}</p>}
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-plum-900">{t.howToReceive}</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {[
                ["table", t.atTable],
                ["pickup", t.pickup],
              ].map(([value, label]) => (
                <label
                  key={value}
                  className={`flex min-h-12 cursor-pointer items-center justify-center rounded-2xl px-3 py-2 text-center text-sm font-semibold ring-1 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-plum-600 ${
                    mode === value ? "bg-plum-800 text-white ring-plum-800" : "bg-white text-plum-800 ring-plum-900/15 hover:bg-lilac-100"
                  }`}
                >
                  <input type="radio" name="mode" value={value} checked={mode === value} onChange={() => setMode(value)} className="sr-only" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          {mode === "table" && (
            <div>
              <label htmlFor="order-table" className="block text-sm font-semibold text-plum-900">{t.tableNumber}</label>
              <input
                id="order-table"
                value={table}
                onChange={(e) => setTable(e.target.value.replace(/[^\d٠-٩]/g, "").slice(0, 3))}
                inputMode="numeric"
                placeholder="12"
                aria-invalid={tried && tableMissing}
                aria-describedby={tried && tableMissing ? "order-table-error" : undefined}
                className="mt-1.5 h-12 w-28 rounded-2xl bg-lilac-50 px-4 text-center text-[16px] text-plum-950 tabular-nums ring-1 ring-plum-900/15 placeholder:text-plum-700/40 focus:outline-none focus:ring-2 focus:ring-plum-600 aria-[invalid=true]:ring-berry-500"
              />
              {tried && tableMissing && <p id="order-table-error" className="mt-1 text-xs text-berry-500">{t.tableError}</p>}
            </div>
          )}

          <PayNote t={t} />
        </div>

        <div className="border-t border-lilac-200 px-5 py-4">
          <button type="submit" className={primaryBtn}>
            <span>{t.placeOrder}</span>
            <Total total={total} t={t} />
          </button>
        </div>
      </form>
    );
  }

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

          <div className="mt-1 space-y-3 border-t border-lilac-200 px-5 pb-5 pt-4">
            <div className="flex items-baseline justify-between px-1">
              <span className="font-semibold text-plum-900">{t.total}</span>
              <span className="text-2xl font-bold text-plum-900 tabular-nums">
                {formatPrice(total)} <span className="text-sm font-medium text-plum-700/70">{t.currency}</span>
              </span>
            </div>
            <PayNote t={t} />
            <button type="button" onClick={() => setStep("details")} className={primaryBtn}>
              <span>{t.checkout}</span>
              <svg viewBox="0 0 24 24" className="size-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartDetails;
