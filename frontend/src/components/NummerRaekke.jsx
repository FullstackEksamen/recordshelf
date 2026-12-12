const formatTid = (sek) => {
  const minutter = Math.floor(sek / 60);
  const sekunder = sek % 60;
  return `${minutter}:${sekunder.toString().padStart(2, "0")}`;
};

export default function NummerRaekke({ track, index }) {
  return (
    <li className="flex items-center gap-4 p-3">
      <div className="size-10 rounded-md bg-white/10" />
      <span>{String(index + 1).padStart(2, "0")}</span>
      <div className="flex-1">
        <div className="font-bold">{track.title}</div>
        <div className="text-graa">{track.artist}</div>
      </div>
      <span className="hidden md:block">{track.genre}</span>
      <span>{formatTid(track.duration_sec)}</span>
    </li>
  );
}
