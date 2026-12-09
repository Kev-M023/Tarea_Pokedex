const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

function cleanFlavorText(text) {
  return (text ?? '').replace(/[\f\n\r]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function pickLocalizedText(entries, field) {
  if (!Array.isArray(entries)) return '';
  const esEntry = entries.find((item) => item?.language?.name === 'es');
  if (esEntry?.[field]) return cleanFlavorText(esEntry[field]);
  const enEntry = entries.find((item) => item?.language?.name === 'en');
  return cleanFlavorText(enEntry?.[field]);
}

class PokemonService {
  constructor() {
    this.pokemonCache = new Map();
    this.speciesCache = new Map();
    this.totalCount = 0;
  }

  async fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`PokéAPI respondió con estado ${response.status}`);
    }
    return response.json();
  }

  async fetchPokemon(idOrName) {
    const normalized = String(idOrName).trim().toLowerCase();
    if (!normalized) {
      throw new Error('Identificador de Pokémon inválido');
    }

    if (this.pokemonCache.has(normalized)) {
      return this.pokemonCache.get(normalized);
    }

    const data = await this.fetchJson(`${POKEAPI_BASE}/pokemon/${encodeURIComponent(normalized)}`);
    this.pokemonCache.set(String(data.id), data);
    this.pokemonCache.set(data.name.toLowerCase(), data);
    return data;
  }

  async fetchSpecies(speciesUrlOrId) {
    const key = String(speciesUrlOrId);
    if (this.speciesCache.has(key)) {
      return this.speciesCache.get(key);
    }

    const url = key.startsWith('http')
      ? key
      : `${POKEAPI_BASE}/pokemon-species/${encodeURIComponent(key)}`;
    const data = await this.fetchJson(url);
    this.speciesCache.set(key, data);
    this.speciesCache.set(String(data.id), data);
    return data;
  }

  async fetchList(page = 1, limit = 20) {
    const offset = limit * (page - 1);
    const listData = await this.fetchJson(
      `${POKEAPI_BASE}/pokemon?offset=${offset}&limit=${limit}`,
    );

    this.totalCount = listData.count;

    const settled = await Promise.allSettled(
      listData.results.map((entry) => this.fetchPokemon(this.extractId(entry.url) || entry.name)),
    );

    const items = settled
      .filter((res) => res.status === 'fulfilled')
      .map((res) => res.value);

    return {
      items,
      total: listData.count,
    };
  }

  async fetchDetailBundle(idOrName) {
    const pokemon = await this.fetchPokemon(idOrName);
    let species = null;

    try {
      species = await this.fetchSpecies(pokemon.species?.url ?? pokemon.id);
    } catch {
      // Species data is optional for special forms or offline edge cases.
    }

    const description = pickLocalizedText(species?.flavor_text_entries, 'flavor_text');
    const genus = pickLocalizedText(species?.genera, 'genus');
    const habitat = species?.habitat?.name ?? null;
    const captureRate = species?.capture_rate ?? null;
    const isLegendary = Boolean(species?.is_legendary);
    const isMythical = Boolean(species?.is_mythical);

    return {
      pokemon,
      speciesMeta: {
        description,
        genus,
        habitat,
        captureRate,
        isLegendary,
        isMythical,
      },
    };
  }

  async fetchManyByIds(ids) {
    if (!ids.length) return [];
    const settled = await Promise.allSettled(ids.map((id) => this.fetchPokemon(id)));
    return settled
      .filter((res) => res.status === 'fulfilled')
      .map((res) => res.value);
  }

  extractId(url) {
    const parts = (url ?? '').split('/').filter(Boolean);
    const maybeId = Number(parts[parts.length - 1]);
    return Number.isFinite(maybeId) ? maybeId : null;
  }
}

export default PokemonService;
