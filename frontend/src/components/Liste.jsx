export default function Liste({ loading, antal, tomTekst, children }) {
  if (loading) return <p>Henter…</p>;
  if (antal === 0) return <p className="text-graa">{tomTekst}</p>;
  return <ul className="rounded-3xl bg-white/5 p-2">{children}</ul>;
}
