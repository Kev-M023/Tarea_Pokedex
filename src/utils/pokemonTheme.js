export const TYPE_LABELS = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada',
};

export const STAT_META = {
  hp: { short: 'PS', full: 'Puntos de Salud' },
  attack: { short: 'ATQ', full: 'Ataque' },
  defense: { short: 'DEF', full: 'Defensa' },
  'special-attack': { short: 'AE', full: 'Ataque Especial' },
  'special-defense': { short: 'DE', full: 'Defensa Especial' },
  speed: { short: 'VEL', full: 'Velocidad' },
};

export function getTypeLabel(typeName) {
  return TYPE_LABELS[typeName] ?? formatPokemonName(typeName);
}

export function formatPokemonName(name) {
  if (!name) return '-';
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function formatDexNumber(id) {
  if (!id && id !== 0) return '#----';
  return `#${String(id).padStart(4, '0')}`;
}

export function getStatValue(pokemon, statName) {
  return pokemon?.stats?.find((item) => item?.stat?.name === statName)?.base_stat ?? 0;
}

export function getArtworkUrl(pokemon, { shiny = false } = {}) {
  const official = pokemon?.sprites?.other?.['official-artwork'];
  if (shiny) {
    return (
      official?.front_shiny ||
      pokemon?.sprites?.front_shiny ||
      official?.front_default ||
      pokemon?.sprites?.front_default ||
      ''
    );
  }
  return (
    official?.front_default ||
    pokemon?.sprites?.front_default ||
    (pokemon?.id
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
      : '')
  );
}
