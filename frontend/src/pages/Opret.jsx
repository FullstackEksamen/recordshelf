import { useState, useEffect } from "react";
import { getGenres } from "../api/genres.js";
import { getUserReleases } from "../api/users.js";
import { useNavigate } from "react-router";
import { createTrack } from "../api/tracks.js";
import { useAuth } from "../hooks/useAuth.js";

export default function Opret() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [genreId, setGenreId] = useState("");
  const [releaseId, setReleaseId] = useState("");
  const [genres, setGenres] = useState([]);
  const [releases, setReleases] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    getUserReleases(user.id)
      .then((data) => setReleases(data))
      .catch((err) => setError(err));
  }, [user?.id]);

  function handleSubmit(e) {
    e.preventDefault(); // stop browseren i at genindlæse siden
    setError(null);
    createTrack({
      title: title,
      duration_sec: Number(duration),
      genre_id: Number(genreId),
      release_id: Number(releaseId),
    })
      .then(() => navigate(`/release/${releaseId}`))
      .catch((err) => setError(err));
  }

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data))
      .catch((err) => setError(err));
  }, []);

  if (!user) return <p>Du skal være logget ind for at oprette et nummer.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h1>Opret nummer</h1>
      {error && <p className="text-accent">{error.message}</p>}

      <label>
        Titel
        <input value={title} required onChange={(e) => setTitle(e.target.value)} />
      </label>

      <label>
        Varighed (sekunder)
        <input type="number" value={duration} required onChange={(e) => setDuration(e.target.value)} />
      </label>

      <label>
        Genre
        <select value={genreId} required onChange={(e) => setGenreId(e.target.value)}>
          <option value="">Vælg genre</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Udgivelse
        <select value={releaseId} required onChange={(e) => setReleaseId(e.target.value)}>
          <option value="">Vælg udgivelse</option>
          {releases.map((release) => (
            <option key={release.id} value={release.id}>
              {release.title}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Opret</button>
    </form>
  );
}
