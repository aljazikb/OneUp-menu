import { useState } from "react";
import logo from "../assets/menu/logo.webp";

const STAMPS = 7; // the 8th drink is free
const TOTAL = STAMPS + 1;
const FILLED = 5;

// Decorative QR-like pattern (not a real code).
function QrMock() {
  const n = 21;
  const cells = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const inFinder = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (!inFinder(x, y) && rnd() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  const finder = (fx, fy) => (
    <g key={`${fx}-${fy}`}>
      <rect x={fx} y={fy} width="7" height="7" />
      <rect x={fx + 1} y={fy + 1} width="5" height="5" fill="#fff" />
      <rect x={fx + 2} y={fy + 2} width="3" height="3" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="size-full" fill="#241536" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" />
      {cells}
      {finder(0, 0)}
      {finder(n - 7, 0)}
      {finder(0, n - 7)}
    </svg>
  );
}

function CupIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 8h11v5a5 5 0 01-5 5H10a5 5 0 01-5-5V8z" />
      <path d="M16 10h1.5a2.5 2.5 0 010 5H16" />
      <path d="M8 4.5c0 1 1 1 1 2M12 4.5c0 1 1 1 1 2" />
    </svg>
  );
}

export function WalletCard({ t }) {
  return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[22px] bg-gradient-to-br from-plum-700 via-plum-800 to-plum-950 p-5 text-white shadow-[0_20px_40px_-16px_rgb(36_21_54/0.7)]" dir="ltr">
      <div aria-hidden="true" className="absolute -end-10 -top-12 size-44 rounded-full bg-white/10" />
      <div aria-hidden="true" className="absolute -bottom-16 -start-10 size-40 rounded-full bg-berry-500/20" />
      <div className="relative flex items-center gap-3">
        <img src={logo} alt="" width="40" height="40" className="size-10 rounded-xl bg-white object-cover" />
        <div className="leading-tight">
          <p className="text-lg font-bold">1UP</p>
          <p className="text-[11px] text-white/70">Cafe &amp; Roastery</p>
        </div>
        <p className="ms-auto text-xs font-medium text-white/80">{t.loyaltyCard}</p>
      </div>

      <div className="relative mt-5 grid grid-cols-8 gap-1.5" role="img" aria-label={`${t.stampsLabel(FILLED, STAMPS)}. ${t.remaining(STAMPS - FILLED)}`}>
        {Array.from({ length: TOTAL }, (_, i) => {
          const filled = i < FILLED;
          const reward = i === TOTAL - 1;
          return (
            <span
              key={i}
              className={`grid aspect-square place-items-center rounded-full ${
                filled ? "animate-pop bg-lilac-200 text-plum-900" : reward ? "border border-dashed border-lilac-300/80 text-lilac-200" : "bg-white/10 text-white/30"
              }`}
              style={filled ? { animationDelay: `${300 + i * 140}ms` } : undefined}
            >
              <CupIcon className="size-[60%]" />
            </span>
          );
        })}
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] text-white/60" dir="auto">{t.stampsLabel(FILLED, STAMPS)}</p>
          <p className="mt-1 inline-block rounded-full bg-berry-500 px-2.5 py-1 text-[11px] font-semibold" dir="auto">
            {t.remaining(STAMPS - FILLED)}
          </p>
        </div>
        <div className="size-[76px] shrink-0 rounded-lg bg-white p-1.5">
          <QrMock />
        </div>
      </div>
    </div>
  );
}

export function LoyaltyBanner({ t, onOpen }) {
  return (
    <div className="px-5 pt-4">
      <button
        type="button"
        onClick={onOpen}
        className="group flex w-full items-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-l from-plum-800 to-plum-700 p-4 text-start text-white shadow-[0_12px_30px_-14px_rgb(74_46_115/0.7)] transition active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/15">
          <CupIcon className="size-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-bold">{t.loyaltyBanner}</span>
          <span className="mt-0.5 block text-xs text-white/75">{t.loyaltyBannerSub}</span>
        </span>
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

function WalletButton({ label, onClick, dark }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600 ${
        dark ? "bg-black text-white hover:bg-black/85" : "bg-white text-plum-950 ring-1 ring-plum-900/20 hover:bg-lilac-50"
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="6" width="18" height="13" rx="3" />
        <path d="M3 10h18M16 14.5h2" />
      </svg>
      {label}
    </button>
  );
}

export function LoyaltyDetails({ t }) {
  const [soon, setSoon] = useState(false);
  return (
    <div className="min-h-0 overflow-y-auto px-6 pb-6 pt-4">
      <h2 className="pe-12 text-2xl font-bold text-plum-950">{t.loyaltyTitle}</h2>
      <p className="mt-1 text-[15px] text-plum-700/80">{t.loyaltyIntro}</p>

      <div className="mt-5">
        <WalletCard t={t} />
      </div>

      <ol className="mt-6 space-y-3">
        {t.loyaltySteps.map(([title, body], i) => (
          <li key={title} className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lilac-100 text-sm font-bold text-plum-800 tabular-nums">{i + 1}</span>
            <span>
              <span className="block font-semibold text-plum-950">{title}</span>
              <span className="block text-sm text-plum-700/80">{body}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-6 space-y-2.5">
        <WalletButton dark label={t.addApple} onClick={() => setSoon(true)} />
        <WalletButton label={t.addGoogle} onClick={() => setSoon(true)} />
      </div>
      <p aria-live="polite" className={`mt-3 text-center text-sm text-plum-800 transition-opacity ${soon ? "opacity-100" : "opacity-0"}`}>
        {soon ? t.loyaltySoon : "\u00a0"}
      </p>
    </div>
  );
}
