import { Link } from "react-router";
import { useState, useEffect } from "react";
import { getUserPlaylists } from "../api/users.js";
import Liste from "../components/Liste.jsx";

const BRUGER_ID = 1;

export default function Playlister() {
  const [playlists, setPlaylists] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserPlaylists(BRUGER_ID)
      .then((data) => setPlaylists(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Playlister</h1>
      {error && <p>{error.message}</p>}
      <Liste loading={loading} antal={playlists.length} tomTekst="Du har ikke oprettet nogen playlister endnu">
        {playlists.map((playlist, index) => (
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
