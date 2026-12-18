import SkeletonRaekke from "./SkeletonRaekke";

export default function Liste({ loading, antal, tomTekst, children }) {
  if (loading)
    return (
      <ul className="rounded-3xl bg-white/5 p-2">
        {Array.from({ length: 12 }).map((_, index) => (
          <SkeletonRaekke key={index} />
        ))}
      </ul>
    );
  if (antal === 0) return <p className="text-graa">{tomTekst}</p>;
  return <ul className="rounded-3xl bg-white/5 p-2">{children}</ul>;
}
