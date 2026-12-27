function Footer({ t }) {
  return (
    <footer className="mt-10 px-5 pb-32 pt-6 text-center">
      <p className="mb-3 text-xs font-medium text-plum-700/80">{t.allPricesVat}</p>
      <p className="text-xs text-plum-700/60" dir="ltr">© {new Date().getFullYear()} 1UP Cafe &amp; Roastery</p>
      <p className="mt-2 text-xs text-plum-700/70" dir="ltr">
        {t.builtBy}{" "}
        <a
          href="https://wam-cafe.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-plum-800 underline decoration-lilac-300 underline-offset-4 transition hover:decoration-plum-800"
        >
          Wam Tech
        </a>
      </p>
    </footer>
  );
}

export default Footer;
