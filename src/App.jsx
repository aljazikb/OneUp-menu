import { useEffect, useRef, useState } from "react";
import { categories, items } from "./data/menu";
import { strings } from "./i18n";
import Hero from "./component/Hero";
import CategoryTabs from "./component/CategoryTabs";
import ItemCard from "./component/ItemCard";
import ItemRow from "./component/ItemRow";
import { LoyaltyBanner, LoyaltyDetails } from "./component/Loyalty";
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

function App() {
  const [lang, setLang] = useState(initialLang);
  const [active, setActive] = useState(categories[0].id);
  const [cart, setCart] = useState({});
  const [bump, setBump] = useState(0);
  const [openItem, setOpenItem] = useState(null);
  const [lastItem, setLastItem] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartSession, setCartSession] = useState(0);
  const [loyaltyOpen, setLoyaltyOpen] = useState(false);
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

  // Highlight the tab of the section in view.
  useEffect(() => {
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
  }, []);

  const selectCategory = (id) => {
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

  const renderList = (list) => {
    const props = (item, i) => ({ item, lang, t, qty: cart[item.id] || 0, onOpen: openDetails, onAdd: addOne, index: i });
    if (list.every((i) => i.img)) {
      return (
        <ul className="grid grid-cols-2 gap-3.5">
          {list.map((item, i) => (
            <ItemCard key={`${lang}-${item.id}`} {...props(item, i)} />
          ))}
        </ul>
      );
    }
    return (
      <ul className="divide-y divide-lilac-200 overflow-hidden rounded-3xl bg-white p-1 shadow-[0_6px_24px_-14px_rgb(74_46_115/0.45)] ring-1 ring-plum-900/5">
        {list.map((item, i) => (
          <ItemRow key={`${lang}-${item.id}`} {...props(item, i)} />
        ))}
      </ul>
    );
  };

  return (
    <div className="mx-auto min-h-dvh max-w-xl bg-lilac-50 sm:shadow-[0_0_60px_-20px_rgb(74_46_115/0.25)]">
      <Hero t={t} onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))} />

      <LoyaltyBanner t={t} onOpen={() => setLoyaltyOpen(true)} />
      <div className="h-2" aria-hidden="true" />

      <CategoryTabs categories={categories} active={active} lang={lang} t={t} onSelect={selectCategory} />

      <main className="px-5 pt-2">
        {categories.map((c) => {
            const list = items.filter((i) => i.category === c.id);
            return (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-16 pt-5">
                <h2 id={`${c.id}-title`} className="mb-3 flex items-baseline gap-2 text-xl font-bold text-plum-900">
                  {c[lang]}
                  <span className="text-sm font-medium text-plum-700/50 tabular-nums">{list.length}</span>
                </h2>
                {renderList(list)}
              </section>
            );
          })}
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

      <Sheet open={loyaltyOpen} onClose={() => setLoyaltyOpen(false)} label={t.loyaltyTitle} closeLabel={t.close}>
        <LoyaltyDetails key={loyaltyOpen ? "open" : "closed"} t={t} />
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
          onPlaced={() => setCart({})}
          onDone={() => setCartOpen(false)}
        />
      </Sheet>
    </div>
  );
}

export default App;
