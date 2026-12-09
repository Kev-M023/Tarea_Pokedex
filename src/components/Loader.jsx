const Loader = ({ label = 'Cargando datos...' }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center" role="status">
    <div className="size-10 animate-spin rounded-full border-3 border-border-warm border-t-gold-antique" />
    <p className="mt-3 font-mono text-xs font-medium tracking-wide text-slate-mid">
      {label}
    </p>
  </div>
);

export default Loader;
