import { useEffect, useState } from "react";
import { getGenres } from "../api/genres.js";
import { getTracks } from "../api/tracks.js";

import Pill from "../components/Pill.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";

export default function Udforsk() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  function vaelgGenre(id) {
    if (id === selectedGenre) return;
    setSelectedGenre(id);
    setLoading(true);
    setError(null);
  }

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data))
      .catch((err) => setError(err));
  }, []);

  useEffect(() => {
    getTracks(selectedGenre)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [selectedGenre]);

  return (
    <div className="p-4">
      <h1 className="text-overskrift">Udforsk</h1>
      {error && <p>{error.message}</p>}
      <ul className="flex gap-1 rounded-full bg-white/5 p-1 w-fit overflow-x-auto overflow-y-hidden max-w-full scrollbar-none">
        <li className="shrink-0">
          <Pill label="Alle" active={selectedGenre === null} onClick={() => vaelgGenre(null)} />
        </li>
        {genres.slice(0, 5).map((genre) => (
          <li key={genre.id} className="shrink-0">
            <Pill label={genre.name} active={selectedGenre === genre.id} onClick={() => vaelgGenre(genre.id)} />
          </li>
        ))}
      </ul>
      <h2 className="text-brødtekst">Numre</h2>
      {loading && <p>Henter numre…</p>}
      {!loading && tracks.length === 0 && <p>Ingen numre i denne genre</p>}
      <ul>
        {tracks.map((track, index) => (
          <NummerRaekke track={track} index={index} key={track.id} />
        ))}
      </ul>
    </div>
  );
}
