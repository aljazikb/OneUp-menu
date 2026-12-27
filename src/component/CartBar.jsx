import { formatPrice } from "../i18n";

function CartBar({ count, total, t, onOpen, bump }) {
  if (count === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <button
        type="button"
        key={bump}
        onClick={onOpen}
        className="animate-pop pointer-events-auto mx-auto flex h-15 w-full max-w-md items-center gap-3 rounded-full bg-plum-900 ps-2 pe-5 text-white shadow-[0_14px_36px_-10px_rgb(36_21_54/0.7)] transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
      >
        <span className="grid size-11 place-items-center rounded-full bg-white/15 text-base font-bold tabular-nums">{count}</span>
        <span className="flex-1 text-start text-[15px] font-semibold">{t.viewOrder}</span>
        <span className="text-[15px] font-bold tabular-nums">
          {formatPrice(total)} <span className="text-xs font-medium opacity-80">{t.currency}</span>
        </span>
      </button>
    </div>
  );
}

export default CartBar;
