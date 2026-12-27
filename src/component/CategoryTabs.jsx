import { useEffect, useRef } from "react";

function CategoryTabs({ categories, active, lang, t, onSelect }) {
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-cat="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={t.categories} className="sticky top-0 z-20 bg-lilac-50/90 backdrop-blur-md">
      <ul ref={listRef} className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-3">
        {categories.map((c) => {
          const isActive = c.id === active;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                data-cat={c.id}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(c.id);
                }}
                className={`flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600 ${
                  isActive
                    ? "bg-plum-800 text-white shadow-md shadow-plum-800/25"
                    : "bg-white text-plum-800 ring-1 ring-plum-900/10 hover:bg-lilac-100"
                }`}
              >
                <span aria-hidden="true">{c.icon}</span>
                {c[lang]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default CategoryTabs;
