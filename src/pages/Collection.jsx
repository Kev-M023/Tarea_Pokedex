import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loader from '../components/Loader';
import PokemonCard from '../components/Pokemon/PokemonCard';
import { usePokemonContext } from '../context/PokemonContext';

const Collection = () => {
  const { pokemonService, collectionIds } = usePokemonContext();
  const requestKey = collectionIds.join(',');

  const [state, setState] = useState({
    key: '',
    items: [],
    error: null,
  });

  const isLoading = Boolean(collectionIds.length) && state.key !== requestKey;

  useEffect(() => {
    if (!collectionIds.length) {
      return;
    }

    let cancelled = false;

    pokemonService
      .fetchManyByIds(collectionIds)
      .then((items) => {
        if (!cancelled) {
          setState({ key: requestKey, items, error: null });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setState({
            key: requestKey,
            items: [],
            error: error?.message || 'Error al cargar tu colección.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [collectionIds, requestKey, pokemonService]);

  const items = collectionIds.length ? state.items : [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-midnight sm:text-2xl">
            Mi Colección
          </h1>
          <p className="text-xs text-slate-mid">Guardados localmente</p>
        </div>
        <span className="font-mono text-xs font-semibold text-gold-antique">
          {collectionIds.length} capturados
        </span>
      </div>

      {isLoading ? (
        <Loader label="Cargando tus Pokémon..." />
      ) : state.error ? (
        <div className="rounded-lg border border-border-warm bg-sand-soft p-6 text-center text-sm text-bronze-dark">
          {state.error}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-border-warm bg-pure-white p-8 text-center">
          <h2 className="text-base font-bold text-slate-midnight">Tu colección está vacía</h2>
          <p className="mt-1.5 text-sm text-slate-mid">
            Usa el marcador en cualquier tarjeta o en la vista de detalle para guardar tus Pokémon favoritos.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center rounded-md bg-slate-midnight px-4 py-2 text-xs font-medium text-ivory-warm hover:bg-gold-antique"
          >
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((pokemon) => (
            <PokemonCard key={pokemon.id} data={pokemon} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Collection;
