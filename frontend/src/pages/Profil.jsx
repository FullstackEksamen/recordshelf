import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import { getUser, getUserReleases, getUserPlaylists } from "../api/users.js";
import Pill from "../components/Pill.jsx";
import Liste from "../components/Liste.jsx";

export default function Profil() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [releases, setReleases] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [fane, setFane] = useState("udgivelser");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser(id)
      .then((data) => setUser(data))
      .catch((err) => setError(err));

    getUserReleases(id)
      .then((data) => setReleases(data))
      .catch((err) => setError(err));

    getUserPlaylists(id)
      .then((data) => setPlaylists(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      {error && <p>{error.message}</p>}
      {user && (
        <div className="flex flex-col md:flex-row md:items-center gap-8 mt-10">
          <div className="shrink-0">
            <div className="size-32 md:size-48 rounded-full bg-white/10 shrink-0 bg-cover bg-center" />
          </div>
          <div className="flex flex-col gap-2">
            <h1>{user.display_name}</h1>
            <div className="flex flex-row gap-1 text-xs text-graa uppercase tracking-widest">
              <p className="text-xs tracking-widest">@{user.username}</p>
              <p className="text-xs tracking-widest"> · </p>
              <p className="text-xs tracking-widest">{user.city}</p>
            </div>
            <p>{user.bio}</p>
            <span className="text-xs text-graa uppercase tracking-widest">
              {user.followers} followers · {user.following} following
            </span>
          </div>
        </div>
      )}
      <ul className="flex gap-1 rounded-full bg-white/5 p-1 w-fit overflow-x-auto overflow-y-hidden max-w-full scrollbar-none mt-10">
        <li className="shrink-0">
          <Pill label="Udgivelser" active={fane === "udgivelser"} onClick={() => setFane("udgivelser")} />
        </li>
        <li className="shrink-0">
          <Pill label="Playlister" active={fane === "playlister"} onClick={() => setFane("playlister")} />
        </li>
        <li className="shrink-0">
          <Pill label="Tracks" active={fane === "tracks"} onClick={() => setFane("tracks")} />
        </li>
        <li className="shrink-0">
          <Pill label="Likes" active={fane === "likes"} onClick={() => setFane("likes")} />
        </li>
      </ul>
      {fane === "udgivelser" && (
        <div>
          <h2 className="text-xs uppercase tracking-widest border-b border-white/10 pb-3 mt-10 mb-4">Releases</h2>
          <Liste loading={loading} antal={releases.length} tomTekst="Brugeren har ingen udgivelser">
            {releases.map((release) => (
              <li key={release.id}>
                <Link to={`/release/${release.id}`} className="hover:underline flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5">
                  <p>{release.title}</p>
                  {release.release_date && <span>{new Date(release.release_date).toLocaleDateString("da-DK")}</span>}
                  <span>{release.type}</span>
                </Link>
              </li>
            ))}
          </Liste>
        </div>
      )}
      {fane === "playlister" && (
        <div>
          <h2 className="text-xs uppercase tracking-widest border-b border-white/10 pb-3 mt-10 mb-4">Playlister</h2>
          <Liste loading={loading} antal={playlists.length} tomTekst="Brugeren har ingen playlister">
            {playlists.map((playlist) => (
              <li key={playlist.id}>
                <Link to={`/playlister/${playlist.id}`} className="hover:underline flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5">
                  <p>{playlist.name}</p>
                </Link>
              </li>
            ))}
          </Liste>
        </div>
      )}
    </div>
  );
}
