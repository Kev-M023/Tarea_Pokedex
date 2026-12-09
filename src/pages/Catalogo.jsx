import { useEffect, useState } from 'react';
import Loader from '../components/Loader';
import Paginator from '../components/Paginator';
import PokemonCard from '../components/Pokemon/PokemonCard';
import { usePokemonContext } from '../context/PokemonContext';

const Catalogo = () => {
  const { pokemonService } = usePokemonContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [filterText, setFilterText] = useState('');

  const requestKey = `${page}-${limit}`;
  const [state, setState] = useState({
    key: '',
    items: [],
    total: 0,
    error: null,
  });

  const isLoading = state.key !== requestKey;

  useEffect(() => {
    let cancelled = false;

    pokemonService
      .fetchList(page, limit)
      .then(({ items, total }) => {
        if (!cancelled) {
          setState({ key: requestKey, items, total, error: null });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setState({
            key: requestKey,
            items: [],
            total: 0,
            error: error?.message || 'Error al cargar la lista de Pokémon.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [page, limit, requestKey, pokemonService]);

  const normalizedFilter = filterText.trim().toLowerCase();
  const visibleItems = normalizedFilter
    ? state.items.filter(
        (pokemon) =>
          pokemon.name.toLowerCase().includes(normalizedFilter) ||
          String(pokemon.id).includes(normalizedFilter),
      )
    : state.items;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-col justify-between gap-3 border-b border-border-warm pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-midnight sm:text-2xl">
            Catálogo Pokédex
          </h1>
          <p className="text-xs text-slate-mid">Datos de PokéAPI v2</p>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="catalog-filter" className="sr-only">
            Filtrar página actual
          </label>
          <input
            id="catalog-filter"
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filtrar en esta página..."
            className="w-full rounded-md border border-border-warm bg-pure-white px-3 py-1.5 text-sm text-slate-midnight placeholder:text-slate-mid/60 focus:border-gold-antique focus:outline-none"
          />
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : state.error ? (
        <div className="rounded-lg border border-border-warm bg-sand-soft p-6 text-center text-sm text-bronze-dark">
          <p>{state.error}</p>
        </div>
      ) : (
        <>
          {visibleItems.length === 0 ? (
            <div className="rounded-lg border border-border-warm bg-pure-white p-8 text-center text-sm text-slate-mid">
              No hay coincidencias en esta página. Puedes buscar arriba para consultar PokéAPI directamente.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleItems.map((pokemon) => (
                <PokemonCard key={pokemon.id} data={pokemon} />
              ))}
            </div>
          )}

          <Paginator
            page={page}
            onPageChange={setPage}
            limit={limit}
            onLimitChange={setLimit}
            totalItems={state.total}
          />
        </>
      )}
    </section>
  );
};

export default Catalogo;
