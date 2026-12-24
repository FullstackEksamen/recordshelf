import { Link, useOutletContext } from "react-router";
import { formatTid } from "../utils/formatTid.js";
import { Play } from "lucide-react";

export default function NummerRaekke({ track, index }) {
  const { setAktueltNummer } = useOutletContext();
  return (
    <li className="group flex cursor-pointer items-center gap-4 rounded-2xl p-2 pr-4 transition-colors duration-300 ease-out hover:bg-white/5" onClick={() => setAktueltNummer(track)}>
      <div className="relative size-10 rounded-md bg-white/10 overflow-hidden shrink-0">
        {track.cover_url && <img src={track.cover_url} alt="" className="object-cover w-full h-full" />}
        <div className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
          <Play fill="currentColor" strokeWidth={1.5} className="size-4 text-white" />
        </div>
      </div>
      <span className="w-6 font-mono text-xs text-graa">{String(index + 1).padStart(2, "0")}</span>
      <div className="flex-1 min-w-0">
        <div to={`/release/${track.release_id}`} className="block truncate text-[15px] font-medium ">
          {track.track_title ?? track.title}
        </div>
        <Link to={`/profil/${track.artist_id}`} className="block truncate text-[13px] text-graa transition-colors duration-300 hover:text-white" onClick={(e) => e.stopPropagation()}>
          {track.artist}
        </Link>
      </div>
      <Link to={`/release/${track.release_id}`} className="block truncate flex-1 text-[15px] text-graa font-sm hover:underline" onClick={(e) => e.stopPropagation()}>
        {track.release_title}
      </Link>
      <span className="hidden w-28 font-mono text-xs uppercase tracking-wider text-graa md:block">{track.genre}</span>
      <span className="w-12 text-right font-mono text-xs text-graa">{formatTid(track.duration_sec)}</span>
    </li>
  );
}
