import { useState, useEffect } from "react";
import { getGenres } from "../api/genres.js";
import { useNavigate } from "react-router";
import { createTrack } from "../api/tracks.js";
import { createRelease } from "../api/releases.js";
import { useAuth } from "../hooks/useAuth.js";

export default function Opret() {
  const tomtNummer = { title: "", duration: "", genreId: "" };
  const [tracks, setTracks] = useState([tomtNummer]);
  const [releaseTitle, setReleaseTitle] = useState("");
  const [releaseType, setReleaseType] = useState("single");
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  function opdaterNummer(index, key, value) {
    setTracks(tracks.map((track, i) => (i === index ? { ...track, [key]: value } : track)));
  }

  function tilfoejNummer() {
    setTracks([...tracks, tomtNummer]);
  }

  function fjernNummer(index) {
    setTracks(tracks.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault(); // stop browseren i at genindlæse siden
    setError(null);
    try {
      const release = await createRelease({
        title: releaseTitle,
        type: releaseType,
      });
      for (let i = 0; i < tracks.length; i++) {
        await createTrack({
          title: tracks[i].title,
          track_number: i + 1,
          duration_sec: Number(tracks[i].duration),
          genre_id: Number(tracks[i].genreId),
          release_id: Number(release.id),
        });
      }

      navigate(`/release/${release.id}`);
    } catch (err) {
      setError(err);
    }
  }

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data))
      .catch((err) => setError(err));
  }, []);

  if (!user) return <p>Du skal være logget ind for at oprette et nummer.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h1>Opret udgivelse</h1>

      <label>
        Udgivelse Titel
        <input value={releaseTitle} maxLength="100" required onChange={(e) => setReleaseTitle(e.target.value)} />
      </label>

      <label>
        Type
        <select value={releaseType} onChange={(e) => setReleaseType(e.target.value)}>
          <option value="single">Single</option>
          <option value="ep">EP</option>
          <option value="album">Album</option>
        </select>
      </label>

      {error && <p className="text-accent">{error.message}</p>}
      {tracks.map((track, index) => (
        <div key={index}>
          <label>
            Titel
            <input value={track.title} maxLength="100" required onChange={(e) => opdaterNummer(index, "title", e.target.value)} />
          </label>

          <label>
            Varighed (sekunder)
            <input type="number" value={track.duration} min="1" max="3600" required onChange={(e) => opdaterNummer(index, "duration", e.target.value)} />
          </label>

          <label>
            Genre
            <select value={track.genreId} required onChange={(e) => opdaterNummer(index, "genreId", e.target.value)}>
              <option value="">Vælg genre</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>
          {tracks.length > 1 && (
            <button type="button" onClick={() => fjernNummer(index)}>
              Fjern
            </button>
          )}
        </div>
      ))}

      <button type="button" onClick={tilfoejNummer}>
        + Tilføj nummer
      </button>

      <button type="submit">Opret</button>
    </form>
  );
}
