import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getRelease, getReleaseTracks } from "../api/releases.js";
import NummerRaekke from "../components/NummerRaekke.jsx";
import Liste from "../components/Liste.jsx";

export default function Release() {
  const { id } = useParams();
  const [release, setRelease] = useState(null);
  const [error, setError] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRelease(id)
      .then((data) => setRelease(data))
      .catch((err) => setError(err));

    getReleaseTracks(id)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      {error && <p>{error.message}</p>}
      {release && (
        <div>
          <h1>{release.title}</h1>
          <p>Artist: {release.artist}</p>
          <p>Release date: {new Date(release.release_date).toLocaleDateString("da-DK")}</p>
          <p>Type: {release.type}</p>
        </div>
      )}

      <Liste loading={loading} antal={tracks.length} tomTekst="Ingen numre i denne udgivelse">
        <div>
          <h2 className="mb-2 mt-6">Numre</h2>
          <ul>
            {tracks.map((track, index) => (
              <NummerRaekke track={track} index={index} key={track.id} />
            ))}
          </ul>
        </div>
      </Liste>
    </div>
  );
}
