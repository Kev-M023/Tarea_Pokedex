import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiBookmarkFill,
  RiBookmarkLine,
  RiSparkling2Fill,
  RiVolumeUpLine,
} from 'react-icons/ri';
import Loader from '../components/Loader';
import { usePokemonContext } from '../context/PokemonContext';
import {
  STAT_META,
  formatDexNumber,
  formatPokemonName,
  getArtworkUrl,
  getTypeLabel,
} from '../utils/pokemonTheme';

const Detail = () => {
  const { id } = useParams();
  const { pokemonService, isCaptured, toggleCollection } = usePokemonContext();
  const [shiny, setShiny] = useState(false);
  const audioRef = useRef(null);

  const requestKey = String(id ?? '').trim().toLowerCase();
  const [state, setState] = useState({
    key: '',
    pokemon: null,
    speciesMeta: null,
    error: null,
  });

  const isLoading = state.key !== requestKey;

  useEffect(() => {
    let cancelled = false;

    pokemonService
      .fetchDetailBundle(requestKey)
      .then(({ pokemon, speciesMeta }) => {
        if (!cancelled) {
          setState({ key: requestKey, pokemon, speciesMeta, error: null });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({
            key: requestKey,
            pokemon: null,
            speciesMeta: null,
            error: `No se encontró el Pokémon "${id}". Prueba con otro nombre o número de Pokédex.`,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, requestKey, pokemonService]);

  const pokemon = state.pokemon;
  const speciesMeta = state.speciesMeta;

  if (isLoading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Loader label={`Cargando registro #${id}...`} />
      </section>
    );
  }

  if (state.error || !pokemon) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-lg border border-border-warm bg-pure-white p-8 text-center">
          <h1 className="text-xl font-bold text-slate-midnight">
            {state.error || 'Pokémon no disponible'}
          </h1>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-slate-midnight px-4 py-2 text-sm font-medium text-ivory-warm hover:bg-gold-antique"
          >
            <RiArrowLeftLine size={15} />
            <span>Volver al catálogo</span>
          </Link>
        </div>
      </section>
    );
  }

  const captured = isCaptured(pokemon.id);
  const artworkUrl = getArtworkUrl(pokemon, { shiny });
  const types = pokemon.types?.map((item) => item?.type?.name).filter(Boolean) ?? [];
  const stats = pokemon.stats ?? [];
  const totalStats = stats.reduce((sum, item) => sum + (item?.base_stat ?? 0), 0);
  const cryUrl = pokemon.cries?.latest || pokemon.cries?.legacy || '';

  const spriteGallery = [
    { label: 'Frente', url: pokemon.sprites?.front_default },
    { label: 'Espalda', url: pokemon.sprites?.back_default },
    { label: 'Shiny', url: pokemon.sprites?.front_shiny },
    { label: 'Shiny Espalda', url: pokemon.sprites?.back_shiny },
  ].filter((item) => Boolean(item.url));

  const abilities = pokemon.abilities ?? [];
  const movesPreview = pokemon.moves?.slice(0, 10) ?? [];
  const remainingMoves = Math.max(0, (pokemon.moves?.length ?? 0) - movesPreview.length);

  const playCry = () => {
    if (!cryUrl) return;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(cryUrl);
    audio.volume = 0.35;
    audioRef.current = audio;
    audio.play().catch(() => {
      // Ignore autoplay errors if browser blocks audio playback.
    });
  };

  const prevId = pokemon.id > 1 ? pokemon.id - 1 : null;
  const nextId = pokemon.id + 1;

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-warm bg-pure-white px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:bg-cream-light"
        >
          <RiArrowLeftLine size={14} />
          <span>Catálogo</span>
        </Link>

        <div className="flex items-center gap-1.5">
          {prevId ? (
            <Link
              to={`/pokemon/${prevId}`}
              className="inline-flex items-center gap-1 rounded-md border border-border-warm bg-pure-white px-2.5 py-1.5 font-mono text-xs text-charcoal-soft hover:bg-cream-light"
            >
              <RiArrowLeftLine size={13} />
              <span>{formatDexNumber(prevId)}</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md border border-divider-subtle bg-pearl-gray px-2.5 py-1.5 font-mono text-xs text-slate-mid/40">
              <RiArrowLeftLine size={13} />
              <span>#0000</span>
            </span>
          )}

          <span className="px-2 font-mono text-xs font-semibold text-slate-mid">
            {formatDexNumber(pokemon.id)}
          </span>

          <Link
            to={`/pokemon/${nextId}`}
            className="inline-flex items-center gap-1 rounded-md border border-border-warm bg-pure-white px-2.5 py-1.5 font-mono text-xs text-charcoal-soft hover:bg-cream-light"
          >
            <span>{formatDexNumber(nextId)}</span>
            <RiArrowRightLine size={13} />
          </Link>
        </div>
      </div>

      <article className="overflow-hidden rounded-lg border border-border-warm bg-pure-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Specimen Viewport */}
          <div className="flex flex-col justify-between border-b border-border-warm bg-ivory-faint p-6 lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-slate-mid">
                  {formatDexNumber(pokemon.id)}
                </span>
                {speciesMeta?.genus && (
                  <span className="text-xs text-slate-mid">· {speciesMeta.genus}</span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {cryUrl && (
                  <button
                    type="button"
                    onClick={playCry}
                    title="Reproducir sonido"
                    aria-label="Reproducir sonido del Pokémon"
                    className="flex size-7 items-center justify-center rounded-md border border-border-warm bg-pure-white text-slate-mid hover:text-gold-antique cursor-pointer"
                  >
                    <RiVolumeUpLine size={15} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShiny((prev) => !prev)}
                  aria-pressed={shiny}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    shiny
                      ? 'border-gold-antique bg-gold-antique text-pure-white'
                      : 'border-border-warm bg-pure-white text-charcoal-soft hover:bg-cream-light'
                  }`}
                >
                  <RiSparkling2Fill size={12} />
                  <span>{shiny ? 'Shiny' : 'Normal'}</span>
                </button>
              </div>
            </div>

            <div className="my-6 flex items-center justify-center">
              <img
                src={artworkUrl}
                alt={formatPokemonName(pokemon.name)}
                className="size-52 object-contain sm:size-60"
              />
            </div>

            {spriteGallery.length > 0 && (
              <div className="grid grid-cols-4 gap-2 border-t border-divider-subtle pt-4">
                {spriteGallery.map((sprite) => (
                  <div key={sprite.label} className="flex flex-col items-center">
                    <img
                      src={sprite.url}
                      alt={`${pokemon.name} ${sprite.label}`}
                      className="size-11 object-contain"
                    />
                    <span className="text-[10px] text-slate-mid">{sprite.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Telemetry & Stats */}
          <div className="flex flex-col justify-between gap-5 p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {types.map((typeName) => (
                      <span
                        key={typeName}
                        className="rounded bg-sand-soft px-2.5 py-0.5 text-xs font-medium text-bronze-dark"
                      >
                        {getTypeLabel(typeName)}
                      </span>
                    ))}
                    {(speciesMeta?.isLegendary || speciesMeta?.isMythical) && (
                      <span className="rounded bg-beige-champagne px-2.5 py-0.5 text-xs font-medium text-bronze-dark">
                        {speciesMeta.isMythical ? 'Singular' : 'Legendario'}
                      </span>
                    )}
                  </div>
                  <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-midnight sm:text-3xl">
                    {formatPokemonName(pokemon.name)}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCollection(pokemon.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    captured
                      ? 'border-gold-antique bg-gold-antique text-pure-white hover:bg-gold-dark'
                      : 'border-border-warm bg-pure-white text-slate-midnight hover:bg-cream-light'
                  }`}
                >
                  {captured ? <RiBookmarkFill size={14} /> : <RiBookmarkLine size={14} />}
                  <span>{captured ? 'En Colección' : 'Guardar'}</span>
                </button>
              </div>

              {speciesMeta?.description && (
                <p className="mt-4 border-l-2 border-champagne-soft pl-3 text-sm leading-relaxed text-charcoal-soft">
                  {speciesMeta.description}
                </p>
              )}

              <div className="mt-5 grid grid-cols-3 divide-x divide-divider-subtle border-y border-divider-subtle py-3 text-center">
                <div>
                  <span className="block text-xs text-slate-mid">Altura</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-slate-midnight">
                    {((pokemon.height ?? 0) / 10).toFixed(1)} m
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-mid">Peso</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-slate-midnight">
                    {((pokemon.weight ?? 0) / 10).toFixed(1)} kg
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-mid">Exp. Base</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-slate-midnight">
                    {pokemon.base_experience ?? '—'} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Abilities */}
            <div>
              <h2 className="text-xs font-semibold text-slate-mid uppercase">
                Habilidades
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {abilities.map((entry) => (
                  <span
                    key={entry.ability?.name}
                    className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${
                      entry.is_hidden
                        ? 'bg-cream-light text-bronze-dark'
                        : 'bg-pearl-gray text-charcoal-soft'
                    }`}
                  >
                    <span>{formatPokemonName(entry.ability?.name)}</span>
                    {entry.is_hidden && (
                      <span className="text-[10px] text-gold-antique">(Oculta)</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Base Stats */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-slate-mid uppercase">
                  Estadísticas Base
                </h2>
                <span className="font-mono text-xs font-semibold text-gold-antique">
                  Total: {totalStats}
                </span>
              </div>

              <div className="mt-2.5 space-y-2">
                {stats.map((item) => {
                  const key = item.stat?.name;
                  const meta = STAT_META[key] ?? {
                    short: key?.toUpperCase() ?? 'STAT',
                    full: key ?? '',
                  };
                  const value = item.base_stat ?? 0;
                  const percentage = Math.min(100, Math.round((value / 255) * 100));

                  return (
                    <div key={key} className="grid grid-cols-12 items-center gap-3">
                      <span
                        title={meta.full}
                        className="col-span-2 font-mono text-xs text-slate-mid"
                      >
                        {meta.short}
                      </span>
                      <span className="col-span-2 text-right font-mono text-xs font-semibold text-slate-midnight">
                        {String(value).padStart(3, '0')}
                      </span>
                      <div className="col-span-8 h-1.5 overflow-hidden rounded-full bg-pearl-gray">
                        <div
                          className="h-full rounded-full bg-gold-antique"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Moves Preview */}
            {movesPreview.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-slate-mid uppercase">
                  Movimientos Destacados
                </h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {movesPreview.map((item) => (
                    <span
                      key={item.move?.name}
                      className="rounded bg-ivory-soft px-2 py-0.5 text-xs text-charcoal-soft border border-divider-subtle"
                    >
                      {formatPokemonName(item.move?.name)}
                    </span>
                  ))}
                  {remainingMoves > 0 && (
                    <span className="px-2 py-0.5 font-mono text-xs text-slate-mid">
                      +{remainingMoves} más
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};

export default Detail;
