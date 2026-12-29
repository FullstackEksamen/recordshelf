import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getPlaylist, getPlaylistTracks } from "../api/playlists.js";
import NummerRaekke from "../components/NummerRaekke.jsx";
import Liste from "../components/Liste.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function Playliste() {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [error, setError] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { status } = useAuth();

  useEffect(() => {
    if (status === "loading") return;
    getPlaylist(id)
      .then((data) => setPlaylist(data))
      .catch((err) => setError(err));

    getPlaylistTracks(id)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id, status]);

  return (
    <div>
      {error && <p>{error.message}</p>}
      {playlist && (
        <div>
          <h1>{playlist.name}</h1>
          <p className="text-sm text-graa">af {playlist.display_name}</p>
        </div>
      )}

      <div>
        <h2 className="mb-2 mt-6">Numre</h2>

        <Liste loading={loading} antal={tracks.length} tomTekst="Ingen numre i denne playliste">
          {tracks.map((track, index) => (
            <NummerRaekke track={track} index={index} key={track.id} />
          ))}
        </Liste>
      </div>
    </div>
  );
}
