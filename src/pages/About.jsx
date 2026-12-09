import { Link } from 'react-router';

const About = () => {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="rounded-lg border border-border-warm bg-pure-white p-6 sm:p-8">
        <span className="font-mono text-xs font-medium text-gold-antique uppercase">
          Portales Web II — SPA React
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-midnight">
          Sobre esta Pokédex
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
          Aplicación web de una sola página (SPA) construida con React, Vite, Tailwind CSS y React
          Router, conectada a la API REST pública de PokéAPI v2 para explorar el catálogo y
          consultar el detalle de cada Pokémon.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-divider-subtle bg-ivory-soft p-3.5">
            <h2 className="font-mono text-xs font-semibold text-gold-antique uppercase">Arquitectura</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-midnight">
              React 19 + Context API + servicio REST con caché en memoria
            </p>
          </div>
          <div className="rounded-md border border-divider-subtle bg-ivory-soft p-3.5">
            <h2 className="font-mono text-xs font-semibold text-gold-antique uppercase">Navegación</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-midnight">
              React Router con soporte de acceso directo en `/pokemon/:id`
            </p>
          </div>
          <div className="rounded-md border border-divider-subtle bg-ivory-soft p-3.5">
            <h2 className="font-mono text-xs font-semibold text-gold-antique uppercase">Diseño</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-midnight">
              Tailwind CSS v4 con paleta en marfil, pizarra y dorado antiguo
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-md bg-slate-midnight px-4 py-2 text-xs font-medium text-ivory-warm transition-colors hover:bg-gold-antique"
        >
          Ir al catálogo
        </Link>
      </div>
    </section>
  );
};

export default About;
