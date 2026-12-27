import hero from "../assets/menu/hero.webp";
import logo from "../assets/menu/logo.webp";

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z",
  },
  {
    name: "Snapchat",
    href: "https://snapchat.com",
    path: "M12.01 2c-1.67 0-4.52.46-6.2 3.14-.9 1.42-.76 2.95-.51 4.02-.25.13-.64.3-1.07.3-.34 0-.68-.1-.99-.3a.66.66 0 00-.37-.11c-.39 0-.87.27-.87.74 0 .62.92.98 1.7 1.15l.18.04c-.18.48-.52 1.13-1.22 1.46a.67.67 0 00-.38.63c.04.5.5.86 1.27.99 1.13.2 1.6.79 2.22 1.56.52.64 1.1 1.36 2.16 1.89.83.41 1.79.62 2.87.62s2.05-.21 2.88-.62c1.06-.53 1.64-1.25 2.16-1.89.62-.77 1.1-1.36 2.22-1.56.77-.13 1.23-.49 1.27-.99a.67.67 0 00-.38-.63c-.7-.33-1.04-.98-1.22-1.46l.19-.04c.77-.17 1.7-.53 1.7-1.15 0-.46-.47-.72-.85-.74a.68.68 0 00-.39.11c-.31.2-.64.3-.99.3-.43 0-.82-.17-1.07-.3.25-1.07.39-2.6-.51-4.02C16.52 2.46 13.68 2 12.01 2z",
  },
  {
    name: "X",
    href: "https://x.com",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24H16.17l-4.71-6.23-5.4 6.23H2.74l7.73-8.84L1.25 2.25H8.08l4.25 5.62zm-1.16 17.52h1.83L7.08 4.13H5.12z",
  },
  {
    name: "TikTok",
    href: "https://tiktok.com",
    path: "M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.77-.39 2.89 2.89 0 013.68-2.78V9.01a6.34 6.34 0 105.55 6.29V8.69a8.18 8.18 0 004.78 1.52V6.75c-.34 0-.68-.02-1.02-.06z",
  },
];

function Hero({ t, onToggleLang }) {
  return (
    <header className="relative">
      <div className="relative h-56 overflow-hidden sm:h-64">
        <img
          src={hero}
          alt=""
          width="1170"
          height="571"
          fetchPriority="high"
          className="absolute inset-0 size-full scale-105 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-plum-950/50 via-plum-900/10 to-plum-950/80" />
        <button
          type="button"
          onClick={onToggleLang}
          aria-label={t.switchLangLabel}
          className="absolute start-4 top-[max(1rem,env(safe-area-inset-top))] rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.switchLang}
        </button>
      </div>

      <div className="relative -mt-14 px-5">
        <div className="animate-rise rounded-3xl bg-white p-5 pt-4 shadow-[0_12px_40px_-12px_rgb(74_46_115/0.35)] ring-1 ring-plum-900/5">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt=""
              width="72"
              height="72"
              className="-mt-12 size-[72px] shrink-0 rounded-2xl bg-white object-cover shadow-lg ring-4 ring-white"
            />
            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-plum-900">
                1UP <span className="sr-only">Cafe &amp; Roastery</span>
              </h1>
              <p className="text-sm text-plum-700/80">{t.tagline}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-lilac-200 pt-3">
            <span className="text-xs font-medium text-plum-700/70">{t.follow}</span>
            <ul className="flex items-center gap-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="grid size-10 place-items-center rounded-full bg-lilac-100 text-plum-800 transition hover:bg-plum-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
                  >
                    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
