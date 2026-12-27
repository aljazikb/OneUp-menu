import { useState } from "react";
import { formatPrice } from "../i18n";
import Stepper from "./Stepper";

// Rendered with key={item.id} so the quantity resets for each item.
function ItemDetails({ item, lang, t, inCart, onConfirm }) {
  const [qty, setQty] = useState(inCart > 0 ? inCart : 1);
  return (
    <div className="flex min-h-0 flex-col">
      <div className="overflow-y-auto">
        {item.img && (
        <div className="mt-3 px-4">
          <img
            src={item.img}
            alt={item.name[lang]}
            width="480"
            height="480"
            className="mx-auto aspect-square max-h-[44dvh] w-full max-w-[44dvh] rounded-3xl bg-lilac-100 object-cover"
          />
        </div>
        )}
        <div className={`px-6 pb-4 ${item.img ? "pt-5" : "pt-6 pe-16"}`}>
          <h2 className="text-2xl font-bold text-plum-950">{item.name[lang]}</h2>
          {item.desc && <p className="mt-1.5 text-[15px] leading-relaxed text-plum-700/80">{item.desc[lang]}</p>}
          {item.cal != null && (
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="rounded-full bg-lilac-100 px-3 py-1 font-medium text-plum-800">
                {item.cal} {t.calories}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-lilac-200 px-5 py-4">
        <Stepper value={qty} onChange={setQty} t={t} min={inCart > 0 ? 0 : 1} />
        <button
          type="button"
          onClick={() => onConfirm(item.id, qty)}
          className="flex h-13 flex-1 items-center justify-between gap-2 rounded-full bg-plum-800 px-5 text-[15px] font-semibold text-white shadow-lg shadow-plum-800/30 transition hover:bg-plum-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
        >
          <span>{inCart > 0 ? t.updateOrder : t.addToOrder}</span>
          <span className="tabular-nums">
            {formatPrice(item.price * qty)} <span className="text-xs font-medium opacity-80">{t.currency}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

export default ItemDetails;
