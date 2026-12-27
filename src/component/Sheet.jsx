import { useEffect, useRef } from "react";

// Bottom sheet on top of the native <dialog>: focus trap, Esc and backdrop close for free.
function Sheet({ open, onClose, label, closeLabel, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.classList.remove("closing");
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.classList.add("closing");
      const t = setTimeout(() => {
        dialog.classList.remove("closing");
        dialog.close();
        document.documentElement.style.overflow = "";
      }, 210);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => () => (document.documentElement.style.overflow = ""), []);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="sheet-panel relative flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[28px] bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl">
        <div aria-hidden="true" className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-lilac-300" />
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute end-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-plum-900 shadow-md ring-1 ring-black/5 transition hover:bg-lilac-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {children}
      </div>
    </dialog>
  );
}

export default Sheet;
