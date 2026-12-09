import { useCallback, useMemo, useState } from 'react';
import PokemonService from '../services/PokemonAPI';
import { PokemonContext } from './PokemonContext';

const STORAGE_KEY = 'pokedex_collection_v1';

function readStoredCollection() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
}

export const PokemonProvider = ({ children }) => {
  const pokemonService = useMemo(() => new PokemonService(), []);
  const [collectionIds, setCollectionIds] = useState(readStoredCollection);

  const toggleCollection = useCallback((id) => {
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return;

    setCollectionIds((prev) => {
      const next = prev.includes(numericId)
        ? prev.filter((item) => item !== numericId)
        : [...prev, numericId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors in private browsing modes.
      }
      return next;
    });
  }, []);

  const isCaptured = useCallback(
    (id) => collectionIds.includes(Number(id)),
    [collectionIds],
  );

  const value = useMemo(
    () => ({
      pokemonService,
      collectionIds,
      toggleCollection,
      isCaptured,
    }),
    [pokemonService, collectionIds, toggleCollection, isCaptured],
  );

  return <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>;
};
