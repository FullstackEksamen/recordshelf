import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getRelease, getReleaseTracks } from "../api/releases.js";
import NummerRaekke from "../components/NummerRaekke.jsx";
import Liste from "../components/Liste.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function Release() {
  const { id } = useParams();
  const [release, setRelease] = useState(null);
  const [error, setError] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { status } = useAuth();

  useEffect(() => {
    getRelease(id)
      .then((data) => setRelease(data))
      .catch((err) => setError(err));
  }, [id]);

  useEffect(() => {
    if (status === "loading") return;
    getReleaseTracks(id, status === "authenticated")
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id, status]);

  return (
    <div>
      {error && <p>{error.message}</p>}
      {release && (
        <div>
          <h1>{release.title}</h1>
          <p>Artist: {release.artist}</p>
          {release.release_date && <p>Release date: {new Date(release.release_date).toLocaleDateString("da-DK")}</p>}
          <p>Type: {release.type}</p>
        </div>
      )}

      <div>
        <h2 className="mb-2 mt-6">Numre</h2>

        <Liste loading={loading} antal={tracks.length} tomTekst="Ingen numre i denne udgivelse">
          {tracks.map((track, index) => (
            <NummerRaekke track={track} index={index} key={track.id} />
          ))}
        </Liste>
      </div>
    </div>
  );
}
