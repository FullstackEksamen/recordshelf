import { useEffect, useState, useRef } from "react";
import { Search, ChevronDown } from "lucide-react";
import { getGenres } from "../api/genres.js";
import { getTracks } from "../api/tracks.js";

import Pill from "../components/Pill.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";
import Liste from "../components/Liste.jsx";

export default function Udforsk() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [soegning, setSoegning] = useState("");
  const [panelAaben, setPanelAaben] = useState(false);

  function vaelgGenre(id) {
    setPanelAaben(false);
    if (id === selectedGenre) return;
    setSelectedGenre(id);
    setLoading(true);
    setError(null);
  }

  const valgtGenre = genres.find((genre) => genre.id === selectedGenre);
  const panelGenreValgt = genres.slice(5).find((genre) => genre.id === selectedGenre);
  const genreRef = useRef(null);

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data))
      .catch((err) => setError(err));
  }, []);

  useEffect(() => {
    if (!panelAaben) return;
    function klikUdenfor(e) {
      if (!genreRef.current.contains(e.target)) setPanelAaben(false);
    }
    document.addEventListener("mousedown", klikUdenfor);
    return () => document.removeEventListener("mousedown", klikUdenfor);
  }, [panelAaben]);

  useEffect(() => {
    getTracks(selectedGenre, soegning)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [selectedGenre, soegning]);

  return (
    <div className="px-4 pt-6 md:px-14 md:pt-12">
      <div className="sticky top-0 z-10 -mx-4 px-4 md:-mx-14 md:px-14 -mt-6 pt-6 md:-mt-12 md:pt-12 bg-baggrund">
        <h1 className="my-2">Udforsk</h1>
        {error && <p>{error.message}</p>}

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* søgefelt */}
          <div className="relative md:w-95">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-graa" />
            <input type="search" placeholder="Søg efter numre eller musikere" value={soegning} onChange={(e) => setSoegning(e.target.value)} className="h-11 w-full rounded-full bg-baggrund-lys-1 pl-11 pr-4 text-[15px] placeholder:text-graa outline-none" />
          </div>

          {/* genre pills */}
          <div ref={genreRef} className="relative">
            <ul className="flex gap-1 rounded-full bg-white/5 p-1 w-fit overflow-x-auto overflow-y-hidden max-w-full scrollbar-none">
              <li className="shrink-0">
                <Pill label="Alle" active={selectedGenre === null} onClick={() => vaelgGenre(null)} />
              </li>
              {genres.slice(0, 5).map((genre) => (
                <li key={genre.id} className="shrink-0">
                  <Pill label={genre.name} active={selectedGenre === genre.id} onClick={() => vaelgGenre(genre.id)} />
                </li>
              ))}

              <li className="shrink-0">
                <button onClick={() => setPanelAaben(!panelAaben)} className={`flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${panelAaben || panelGenreValgt ? "bg-white text-baggrund" : "bg-white/10 hover:bg-white/15"}`}>
                  <span className="text-sm">{panelGenreValgt ? valgtGenre.name : `+${genres.length - 5} Genrer`}</span>
                  <ChevronDown className={`size-4 transition-transform duration-300 ${panelAaben ? "rotate-180" : ""}`} />
                </button>
              </li>
            </ul>

            {/* genre panel */}
            <div inert={!panelAaben} className={`absolute right-0 top-full z-20 mt-2  p-2 w-full md:w-105 rounded-3xl border border-white/10 bg-baggrund-lys-1 transition duration-300 ease-out ${panelAaben ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}`}>
              <p className="px-3 pt-2 pb-3 font-mono text-[11px] uppercase tracking-widest text-graa">Flere genrer</p>
              <ul className="grid grid-cols-2 gap-1 md:grid-cols-3">
                {genres.slice(5).map((genre) => (
                  <li key={genre.id}>
                    <button
                      onClick={() => {
                        vaelgGenre(genre.id);
                        setPanelAaben(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-full px-3 py-2 text-sm transition-colors duration-300 ${selectedGenre === genre.id ? "bg-white text-baggrund" : "hover:bg-white/10"}`}
                    >
                      <span>{genre.name}</span>
                      <span className="font-mono text-[11px] text-graa">{genre.track_count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* numre header */}
        <div className="mt-8 mb-4 relative flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-widest">Populære numre {valgtGenre && `· ${valgtGenre.name}`}</h2>
          <span className="font-mono text-[11px] uppercase tracking-widest text-graa">se alle</span>
          <div className="pointer-events-none absolute inset-x-0 top-full h-2 bg-linear-to-b from-black/10 to-transparent"></div>
        </div>
      </div>

      {/* numre liste */}
      <Liste loading={loading} antal={tracks.length} tomTekst="Ingen numre fundet">
        {tracks.map((track, index) => (
          <NummerRaekke track={track} index={index} key={track.id} />
        ))}
      </Liste>
    </div>
  );
}
