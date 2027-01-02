import { Link, useOutletContext } from "react-router";
import { formatTid } from "../utils/formatTid.js";
import { Play } from "lucide-react";
import { useId } from "react";
import { Ellipsis } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";

export default function NummerRaekke({ track, index }) {
  const { setAktueltNummer } = useOutletContext();
  const menuId = useId();
  const anker = `--${menuId}`;
  const { user: bruger } = useAuth();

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
      <div className="flex items-center gap-2">
        <span className="w-12 text-right font-mono text-xs text-graa">{formatTid(track.duration_sec)}</span>
        <div onClick={(e) => e.stopPropagation()}>
          <button popoverTarget={menuId} style={{ anchorName: anker }} aria-expanded="Flere muligheder" className="flex items-center cursor-pointer md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 group-has-[:popover-open]:opacity-100">
            <Ellipsis size={18} />
          </button>

          <div id={menuId} popover="auto" style={{ positionAnchor: anker, positionArea: "bottom span-right", positionTryFallbacks: "flip-block", inset: "auto" }} className="w-56 rounded-2xl border border-white/10 bg-neutral-900 p-1 text-white shadow-xl p-1">
            <button popoverTarget={menuId} popoverTargetAction="hide" onClick={() => console.log("Tilføjet")} className="hover:bg-white/10 min-h-0 overflow-hidden p-2 rounded-xl w-full text-start">
              Tilføj til playliste
            </button>
            {track.artist_id === bruger?.id ? (
              <>
                <div className="w-full p-[0.5px] bg-white/10 mt-1"></div>
                <button popoverTarget={menuId} popoverTargetAction="hide" onClick={() => console.log("Fjernet")} className="text-accent hover:bg-white/10 min-h-0 overflow-hidden p-2 rounded-xl w-full text-start mt-1">
                  Slet track
                </button>
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
