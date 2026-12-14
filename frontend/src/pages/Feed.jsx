import { useState, useEffect } from "react";
import { getUserFeed } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";

const BRUGER_ID = 1;

export default function Feed() {
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserFeed(BRUGER_ID)
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Feed</h1>
      {error && <p>{error.message}</p>}
      <Liste loading={loading} antal={tracks.length} tomTekst="Ingen numre i feedet">
        {tracks.map((track, index) => (
          <NummerRaekke key={track.id} track={track} index={index} />
        ))}
      </Liste>
    </div>
  );
}
