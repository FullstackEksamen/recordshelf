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
    getReleaseTracks(id)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id, status]);

  return (
    <div className="px-4 pt-6 md:px-14 md:pt-12">
      {error && <p>{error.message}</p>}
      {release && (
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end">
            {release.cover_url && <img src={release.cover_url} alt="" className="size-40 shrink-0 rounded-3xl object-cover md:size-56" />}
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-graa">{release.type}</p>
              <h1>{release.title}</h1>
              <p className="text-graa">{release.artist}</p>
              {release.release_date && <p className="text-graa">{new Date(release.release_date).toLocaleDateString("da-DK")}</p>}
            </div>
          </div>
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
