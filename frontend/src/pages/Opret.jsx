import { useState, useEffect } from "react";
import { getGenres } from "../api/genres.js";
import { useNavigate } from "react-router";
import { createTrack } from "../api/tracks.js";
import { createRelease } from "../api/releases.js";
import { useAuth } from "../hooks/useAuth.js";
import Pill from "../components/Pill.jsx";
import Input from "../components/Input.jsx";
import Select from "../components/Select.jsx";
import Button from "../components/Button.jsx";

const covers = ["/covers/cover-01.svg", "/covers/cover-02.svg", "/covers/cover-03.svg", "/covers/cover-04.svg", "/covers/cover-05.svg", "/covers/cover-06.svg", "/covers/cover-07.svg", "/covers/cover-08.svg", "/covers/cover-09.svg", "/covers/cover-10.svg", "/covers/cover-11.svg", "/covers/cover-12.svg", "/covers/cover-13.svg", "/covers/cover-14.svg", "/covers/cover-15.svg"];

export default function Opret() {
  const tomtNummer = { title: "", duration: "", genreId: "" };
  const [tracks, setTracks] = useState([tomtNummer]);
  const [genres, setGenres] = useState([]);
  const [releaseTitle, setReleaseTitle] = useState("");
  const [releaseType, setReleaseType] = useState("single");
  const [isPublic, setIsPublic] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  const [coverUrl, setCoverUrl] = useState(covers[0]);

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
        cover_url: coverUrl,
      });
      for (let i = 0; i < tracks.length; i++) {
        await createTrack({
          title: tracks[i].title,
          track_number: i + 1,
          duration_sec: Number(tracks[i].duration),
          genre_id: Number(tracks[i].genreId),
          release_id: Number(release.id),
          public: isPublic,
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-10 px-4 pt-6 md:px-14 md:pt-12">
      <h1>Opret udgivelse</h1>
      {error && <p className="text-accent">{error.message}</p>}

      {/* Udgivelsen: titel, type og synlighed */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="min-w-0 flex-1">
          <Input label="Udgivelsens titel" id="release-title" value={releaseTitle} maxLength="100" isRequired onChange={(e) => setReleaseTitle(e.target.value)} />
        </div>

        <div className="lg:w-60">
          <Select label="Type" id="release-type" value={releaseType} onChange={(e) => setReleaseType(e.target.value)}>
            <option value="single">Single</option>
            <option value="ep">EP</option>
            <option value="album">Album</option>
          </Select>
        </div>

        <div className="flex w-fit gap-0.5 rounded-full bg-baggrund-lys-1 p-1.5">
          <Pill label="Offentlig" active={isPublic} onClick={() => setIsPublic(true)} />
          <Pill label="Privat" active={!isPublic} onClick={() => setIsPublic(false)} />
        </div>
      </div>

      {/* Cover vælger */}
      <div className="flex flex-col gap-3">
        <h2>Cover</h2>
        <div className="flex flex-wrap gap-2 lg:grid-cols-8">
          {covers.map((cover) => (
            <button
              key={cover}
              type="button"
              onClick={() => {
                setCoverUrl(cover);
              }}
              className={`size-14 cursor-pointer overflow-hidden rounded-xl border-2 md:size-16 ${coverUrl === cover ? "border-white" : "border-transparent"}`}
            >
              <img src={cover} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Numrene: én række per nummer */}
      <div className="flex flex-col gap-5">
        <h2>Numre</h2>
        {tracks.map((track, index) => (
          <div key={index} className="flex flex-col gap-3 xl:flex-row xl:items-end">
            <span className="font-mono text-[11px] text-graa xl:flex xl:h-12 xl:w-6 xl:items-center">{String(index + 1).padStart(2, "0")}</span>

            <div className="min-w-0 flex-1">
              <Input label="Nummerets titel" id={`track-${index}-title`} value={track.title} maxLength="100" isRequired onChange={(e) => opdaterNummer(index, "title", e.target.value)} />
            </div>

            <div className="xl:w-44">
              <Input label="Varighed (sek.)" id={`track-${index}-duration`} type="number" value={track.duration} min="1" max="3600" isRequired onChange={(e) => opdaterNummer(index, "duration", e.target.value)} />
            </div>

            <div className="xl:w-60">
              <Select label="Genre" id={`track-${index}-genre`} value={track.genreId} required onChange={(e) => opdaterNummer(index, "genreId", e.target.value)}>
                <option value="">Vælg genre</option>
                {genres.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </Select>
            </div>

            {tracks.length > 1 && <Button isDark label="Fjern" onClick={() => fjernNummer(index)} />}
          </div>
        ))}
        <Button isDark label="+ Tilføj nummer" onClick={tilfoejNummer} className="w-fit" />
      </div>

      <Button type="submit" label="Opret udgivelse" className="w-fit" />
    </form>
  );
}
