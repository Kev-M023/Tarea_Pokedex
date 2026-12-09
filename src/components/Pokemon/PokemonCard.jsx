import { Link } from 'react-router';
import { RiBookmarkFill, RiBookmarkLine } from 'react-icons/ri';
import { usePokemonContext } from '../../context/PokemonContext';
import {
  formatDexNumber,
  formatPokemonName,
  getArtworkUrl,
  getStatValue,
  getTypeLabel,
} from '../../utils/pokemonTheme';

const PokemonCard = ({ data }) => {
  const { isCaptured, toggleCollection } = usePokemonContext();
  const captured = isCaptured(data?.id);
  const types = data?.types?.map((item) => item?.type?.name).filter(Boolean) ?? [];
  const artworkUrl = getArtworkUrl(data);

  const hp = getStatValue(data, 'hp');
  const atk = getStatValue(data, 'attack');
  const def = getStatValue(data, 'defense');

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border-warm bg-pure-white">
      <div className="flex flex-col items-center border-b border-divider-subtle bg-ivory-faint px-4 pt-3 pb-4">
        <div className="flex w-full items-center justify-between">
          <span className="font-mono text-xs text-slate-mid">
            {formatDexNumber(data?.id)}
          </span>
          <button
            type="button"
            onClick={() => toggleCollection(data?.id)}
            aria-label={captured ? 'Quitar de Mi Colección' : 'Guardar en Mi Colección'}
            title={captured ? 'En Mi Colección' : 'Guardar en Mi Colección'}
            className={`p-1 transition-colors cursor-pointer ${
              captured
                ? 'text-gold-antique'
                : 'text-slate-mid/50 hover:text-gold-antique'
            }`}
          >
            {captured ? <RiBookmarkFill size={16} /> : <RiBookmarkLine size={16} />}
          </button>
        </div>

        <Link to={`/pokemon/${data?.id}`} className="mt-1 block">
          <img
            src={artworkUrl}
            alt={formatPokemonName(data?.name)}
            loading="lazy"
            className="size-28 object-contain"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <h2 className="text-center text-base font-bold text-slate-midnight">
            {formatPokemonName(data?.name)}
          </h2>

          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {types.map((typeName) => (
              <span
                key={typeName}
                className="rounded bg-sand-soft px-2 py-0.5 text-xs font-medium text-bronze-dark"
              >
                {getTypeLabel(typeName)}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-divider-subtle border-y border-divider-subtle py-2 text-center">
          <div>
            <span className="block font-mono text-[10px] text-slate-mid uppercase">PS</span>
            <span className="font-mono text-xs font-semibold text-slate-midnight">{hp}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-slate-mid uppercase">ATQ</span>
            <span className="font-mono text-xs font-semibold text-slate-midnight">{atk}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-slate-mid uppercase">DEF</span>
            <span className="font-mono text-xs font-semibold text-slate-midnight">{def}</span>
          </div>
        </div>

        <Link
          to={`/pokemon/${data?.id}`}
          className="rounded-md bg-slate-midnight px-3 py-2 text-center text-xs font-medium text-ivory-warm transition-colors hover:bg-gold-antique"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
};

export default PokemonCard;
