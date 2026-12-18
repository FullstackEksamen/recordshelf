export default function SektionsHeader({ sektiontitel }) {
  return (
    <div className="flex items-center justify-between mt-8 mb-4 pb-3 border-b border-white/10">
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-widest">{sektiontitel}</h2>
      <span className="font-mono text-[11px] uppercase tracking-widest text-graa">Se alle</span>
    </div>
  );
}
