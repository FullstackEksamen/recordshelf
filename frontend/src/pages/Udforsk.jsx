import { useEffect, useState } from "react";
import { getGenres } from "../api/genres.js";
import { getTracks } from "../api/tracks.js";

export default function Udforsk() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data))
      .catch((err) => setError(err));
  }, []);

  useEffect(() => {
    getTracks(selectedGenre)
      .then((data) => setTracks(data))
      .catch((err) => setError(err));
  }, [selectedGenre]);

  return (
    <div>
      <h1>Udforsk</h1>
      {error && <p>{error.message}</p>}
      <ul>
        <li>
          <button className="cursor-pointer px-2" onClick={() => setSelectedGenre(null)}>
            Alle
          </button>
        </li>
        {genres.map((genre) => (
          <li key={genre.id}>
            <button className="cursor-pointer px-2" onClick={() => setSelectedGenre(genre.id)}>
              {genre.name}
            </button>
          </li>
        ))}
      </ul>
      <h2>Numre</h2>
      {tracks.length === 0 && <p>Ingen numre i denne genre</p>}
      <ul>
        {tracks.map((track) => (
          <li className="cursor-pointer p-3" key={track.id}>
            <div className="font-bold">{track.title}</div>
            <div>{track.artist}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
