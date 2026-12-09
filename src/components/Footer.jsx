const Footer = () => (
  <footer className="border-t border-slate-mid-dark bg-slate-midnight text-ivory-warm/80">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs sm:flex-row sm:px-6">
      <span className="font-medium text-ivory-warm">Pokédex — Portales Web II</span>
      <p className="text-ivory-warm/70">
        Datos vía{' '}
        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-gold-champagne hover:underline"
        >
          PokéAPI v2
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
