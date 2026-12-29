import { Link } from "react-router";
import { useState, useEffect } from "react";
import { getMePlaylists } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import { useAuth } from "../hooks/useAuth.js";

const BRUGER_ID = 1;

export default function Playlister() {
  const [playlists, setPlaylists] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: bruger } = useAuth();

  useEffect(() => {
    if (!bruger) return;
    if (loading === false) setLoading(true);
    setPlaylists([]);
    getMePlaylists()
      .then((data) => setPlaylists(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [bruger?.id]);

  if (!bruger)
    return (
      <div className="h-full flex">
        <p className="m-auto">Log ind for at oprette og se dine playlister</p>
      </div>
    );

  return (
    <div>
      <h1>Mine playlister</h1>
      {error && <p>{error.message}</p>}
      <Liste loading={loading} antal={playlists.length} tomTekst="Du har ikke oprettet nogen playlister endnu">
        {playlists.map((playlist) => (
          <li key={playlist.id}>
            <Link to={`/playlister/${playlist.id}`} className="hover:underline flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5">
              <p>{playlist.name}</p>
            </Link>
          </li>
        ))}
      </Liste>
    </div>
  );
}
