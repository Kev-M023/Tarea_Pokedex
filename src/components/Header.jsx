import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { RiSearchLine, RiMenuLine, RiCloseLine } from 'react-icons/ri';
import { usePokemonContext } from '../context/PokemonContext';

const NAV_LINKS = [
  { label: 'Catálogo', path: '/' },
  { label: 'Mi Colección', path: '/collection' },
  { label: 'Acerca', path: '/about' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { collectionIds } = usePokemonContext();

  const handleSearch = (event) => {
    event.preventDefault();
    const cleaned = query.trim().toLowerCase().replace(/^#/, '');
    if (!cleaned) return;
    navigate(`/pokemon/${encodeURIComponent(cleaned)}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-mid-dark bg-slate-midnight text-ivory-warm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink to="/" className="text-base font-semibold tracking-tight text-ivory-warm focus:outline-none">
          PokéDex <span className="font-mono text-xs font-normal text-champagne-soft">SPA</span>
        </NavLink>

        <form onSubmit={handleSearch} className="order-3 flex w-full items-center md:order-2 md:w-64">
          <div className="relative w-full">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar nombre o #ID..."
              aria-label="Buscar Pokémon por nombre o número"
              className="w-full rounded-md border border-slate-mid bg-slate-mid-dark py-1.5 pr-8 pl-3 text-sm text-ivory-warm placeholder:text-ivory-warm/50 focus:border-champagne-soft focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Buscar Pokémon"
              className="absolute inset-y-0 right-1 flex items-center px-2 text-champagne-soft hover:text-gold-champagne cursor-pointer"
            >
              <RiSearchLine size={14} />
            </button>
          </div>
        </form>

        <nav className="order-2 hidden items-center gap-1 md:order-3 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-mid-dark text-gold-champagne'
                    : 'text-ivory-warm/75 hover:text-ivory-warm'
                }`
              }
            >
              <span>{label}</span>
              {path === '/collection' && collectionIds.length > 0 && (
                <span className="font-mono text-xs text-champagne-soft">
                  ({collectionIds.length})
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          className="order-2 flex size-8 items-center justify-center rounded-md text-ivory-warm hover:bg-slate-mid-dark md:hidden cursor-pointer"
        >
          {menuOpen ? <RiCloseLine size={18} /> : <RiMenuLine size={18} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-mid-dark bg-slate-midnight px-4 py-2.5 md:hidden" aria-label="Menú móvil">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-slate-mid-dark text-gold-champagne' : 'text-ivory-warm/80'
                    }`
                  }
                >
                  <span>{label}</span>
                  {path === '/collection' && collectionIds.length > 0 && (
                    <span className="font-mono text-xs text-champagne-soft">
                      ({collectionIds.length})
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
