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
  const [soegning, setSoegning] = useState("");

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
    getTracks(selectedGenre, soegning)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [selectedGenre, soegning]);

  return (
    <div className="px-4 pt-6 md:px-14 md:pt-12">
      <div className="sticky top-0 z-10 pb-4 -mx-4 px-4 md:-mx-14 md:px-14 -mt-6 pt-6 md:-mt-12 md:pt-12 bg-baggrund">
        <h1 className="my-2">Udforsk</h1>
        {error && <p>{error.message}</p>}

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* søgefelt */}
          <div className="relative md:w-95">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-graa" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="16" y1="16" x2="21" y2="21" />
            </svg>
            <input type="search" placeholder="Søg efter numre eller musikere" value={soegning} onChange={(e) => setSoegning(e.target.value)} className="h-11 w-full rounded-full bg-baggrund-lys-1 pl-11 pr-4 text-[15px] placeholder:text-graa outline-none" />
          </div>

          {/* genre pills */}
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
        </div>

        {/* numre header */}
        <h2 className="mb-2 mt-6">Numre</h2>
        <div className="absolute inset-x-0 top-full h-8 bg-linear-to-b from-baggrund to-transparent pointer-events-none" />
      </div>
      {loading && <p>Henter numre…</p>}
      {!loading && tracks.length === 0 && <p>Ingen numre i denne genre</p>}

      {/* numre liste */}
      <ul>
        {tracks.map((track, index) => (
          <NummerRaekke track={track} index={index} key={track.id} />
        ))}
      </ul>
    </div>
  );
}
