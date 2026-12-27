import { useEffect, useMemo, useRef, useState } from "react";
import { categories, items } from "./data/menu";
import { strings } from "./i18n";
import Hero from "./component/Hero";
import CategoryTabs from "./component/CategoryTabs";
import ItemCard from "./component/ItemCard";
import Sheet from "./component/Sheet";
import ItemDetails from "./component/ItemDetails";
import CartBar from "./component/CartBar";
import CartDetails from "./component/CartDetails";
import Footer from "./component/Footer";

const initialLang = () => {
  try {
    return localStorage.getItem("menu-lang") === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
};

const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[\u064B-\u0652]/g, "")
    .trim();

function App() {
  const [lang, setLang] = useState(initialLang);
  const [active, setActive] = useState(categories[0].id);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});
  const [bump, setBump] = useState(0);
  const [openItem, setOpenItem] = useState(null);
  const [lastItem, setLastItem] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartSession, setCartSession] = useState(0);
  const scrollingTo = useRef(null);
  const scrollTimer = useRef(null);
  const t = strings[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "منيو 1UP" : "1UP Menu";
    try {
      localStorage.setItem("menu-lang", lang);
    } catch {
      /* private mode */
    }
  }, [lang]);

  const q = normalize(query);
  const results = useMemo(
    () => (q ? items.filter((i) => normalize(i.name.ar).includes(q) || normalize(i.name.en).includes(q)) : []),
    [q]
  );

  // Highlight the tab of the section in view.
  useEffect(() => {
    if (q) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (scrollingTo.current) return;
      let current = categories[0].id;
      for (const c of categories) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= 140) current = c.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = categories[categories.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [q]);

  const selectCategory = (id) => {
    setQuery("");
    setActive(id);
    scrollingTo.current = id;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => (scrollingTo.current = null), 800);
  };

  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const addOne = (id) => {
    setQty(id, (cart[id] || 0) + 1);
    setBump((b) => b + 1);
  };

  const lines = items.filter((i) => cart[i.id]).map((item) => ({ item, qty: cart[item.id] }));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0);

  const openDetails = (item) => {
    setLastItem(item);
    setOpenItem(item);
  };

  const renderGrid = (list, offset = 0) => (
    <ul className="grid grid-cols-2 gap-3.5">
      {list.map((item, i) => (
        <ItemCard
          key={`${lang}-${item.id}`}
          item={item}
          lang={lang}
          t={t}
          qty={cart[item.id] || 0}
          onOpen={openDetails}
          onAdd={addOne}
          index={i + offset}
        />
      ))}
    </ul>
  );

  return (
    <div className="mx-auto min-h-dvh max-w-xl bg-lilac-50 sm:shadow-[0_0_60px_-20px_rgb(74_46_115/0.25)]">
      <Hero t={t} onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))} />

      <div className="px-5 pt-5">
        <label className="relative block">
          <span className="sr-only">{t.search}</span>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-plum-700/60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            enterKeyHint="search"
            className="h-12 w-full rounded-2xl bg-white ps-12 pe-4 text-[16px] text-plum-950 shadow-sm ring-1 ring-plum-900/10 transition placeholder:text-plum-700/50 focus:outline-none focus:ring-2 focus:ring-plum-600"
          />
        </label>
      </div>

      {!q && <CategoryTabs categories={categories} active={active} lang={lang} t={t} onSelect={selectCategory} />}

      <main className="px-5 pt-2">
        {q ? (
          <section aria-live="polite" className="pt-4">
            <h2 className="mb-3 text-lg font-bold text-plum-900">{t.results}</h2>
            {results.length ? (
              renderGrid(results)
            ) : (
              <div className="rounded-3xl bg-white px-6 py-10 text-center ring-1 ring-plum-900/5">
                <p className="text-plum-700/80">{t.noResults(query.trim())}</p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-4 rounded-full bg-lilac-100 px-5 py-2.5 text-sm font-semibold text-plum-800 transition hover:bg-lilac-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
                >
                  {t.clearSearch}
                </button>
              </div>
            )}
          </section>
        ) : (
          categories.map((c) => {
            const list = items.filter((i) => i.category === c.id);
            return (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-16 pt-5">
                <h2 id={`${c.id}-title`} className="mb-3 flex items-baseline gap-2 text-xl font-bold text-plum-900">
                  {c[lang]}
                  <span className="text-sm font-medium text-plum-700/50 tabular-nums">{list.length}</span>
                </h2>
                {renderGrid(list)}
              </section>
            );
          })
        )}
      </main>

      <Footer t={t} />

      <CartBar count={count} total={total} t={t} bump={bump} onOpen={() => {
          setCartSession((n) => n + 1);
          setCartOpen(true);
        }} />

      <Sheet open={!!openItem} onClose={() => setOpenItem(null)} label={lastItem?.name[lang] ?? ""} closeLabel={t.close}>
        {lastItem && (
          <ItemDetails
            key={`${lastItem.id}-${openItem ? "o" : "c"}`}
            item={lastItem}
            lang={lang}
            t={t}
            inCart={cart[lastItem.id] || 0}
            onConfirm={(id, qty) => {
              setQty(id, qty);
              if (qty > 0) setBump((b) => b + 1);
              setOpenItem(null);
            }}
          />
        )}
      </Sheet>

      <Sheet open={cartOpen} onClose={() => setCartOpen(false)} label={t.yourOrder} closeLabel={t.close}>
        <CartDetails
          key={cartSession}
          lines={lines}
          total={total}
          count={count}
          lang={lang}
          t={t}
          onSetQty={setQty}
          onDone={() => {
            setCart({});
            setCartOpen(false);
          }}
        />
      </Sheet>
    </div>
  );
}

export default App;
