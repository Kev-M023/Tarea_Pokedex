const PAGE_SIZES = [20, 40, 60];

const Paginator = ({ page, onPageChange, limit, onLimitChange, totalItems }) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));

  const getPageWindow = (windowSize = 5) => {
    let start = Math.max(1, page - Math.floor(windowSize / 2));
    let end = start + windowSize - 1;
    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - windowSize + 1);
    }
    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  };

  const pageWindow = getPageWindow(5);
  const rangeStart = totalItems ? (page - 1) * limit + 1 : 0;
  const rangeEnd = Math.min(page * limit, totalItems);

  const btnBase =
    'flex h-8 min-w-8 items-center justify-center rounded-md px-2 font-mono text-xs font-medium transition-colors';
  const btnActive = 'bg-slate-midnight text-ivory-warm';
  const btnInactive =
    'border border-border-warm bg-pure-white text-charcoal-soft hover:bg-cream-light cursor-pointer';
  const btnDisabled =
    'border border-divider-subtle bg-pearl-gray text-slate-mid/40 cursor-not-allowed';

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-lg border border-border-warm bg-pure-white px-4 py-3 sm:flex-row">
      <div className="flex items-center gap-2 text-xs text-slate-mid">
        <label htmlFor="page-size-select" className="font-medium">
          Mostrar:
        </label>
        <select
          id="page-size-select"
          value={limit}
          onChange={(e) => {
            onLimitChange(Number(e.target.value));
            onPageChange(1);
          }}
          className="rounded-md border border-border-warm bg-ivory-soft px-2 py-1 font-mono text-xs text-slate-midnight focus:border-gold-antique focus:outline-none"
        >
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <span className="font-mono text-slate-mid">
          {rangeStart}–{rangeEnd} de {totalItems}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          className={`${btnBase} ${page === 1 ? btnDisabled : btnInactive}`}
          aria-label="Primera página"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`${btnBase} ${page === 1 ? btnDisabled : btnInactive}`}
          aria-label="Página anterior"
        >
          ‹
        </button>

        {pageWindow.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onPageChange(num)}
            disabled={num === page}
            className={`${btnBase} ${num === page ? btnActive : btnInactive}`}
            aria-label={`Página ${num}`}
            aria-current={num === page ? 'page' : undefined}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={`${btnBase} ${page === totalPages ? btnDisabled : btnInactive}`}
          aria-label="Página siguiente"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
          className={`${btnBase} ${page === totalPages ? btnDisabled : btnInactive}`}
          aria-label="Última página"
        >
          »
        </button>
      </div>
    </div>
  );
};

export default Paginator;
