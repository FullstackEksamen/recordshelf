import { Link } from "react-router";
import { useOutletContext } from "react-router";
import { formatTid } from "../utils/formatTid.js";

export default function NummerRaekke({ track, index }) {
  const { setAktueltNummer } = useOutletContext();
  return (
    <li className="flex items-center gap-4 p-3">
      <button onClick={() => setAktueltNummer(track)}>▶</button>
      <div className="size-10 rounded-md bg-white/10" />
      <span>{String(index + 1).padStart(2, "0")}</span>
      <div className="flex-1">
        <Link to={`/release/${track.release_id}`} className="font-bold block hover:underline">
          {track.title}
        </Link>
        <Link to={`/profil/${track.artist_id}`} className="text-graa block">
          {track.artist}
        </Link>
      </div>
      <span className="hidden md:block">{track.genre}</span>
      <span>{formatTid(track.duration_sec)}</span>
    </li>
  );
}
