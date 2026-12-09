import { createContext, useContext } from 'react';

export const PokemonContext = createContext(null);

export function usePokemonContext() {
  const ctx = useContext(PokemonContext);
  if (!ctx) {
    throw new Error('usePokemonContext debe usarse dentro de PokemonProvider');
  }
  return ctx;
}
