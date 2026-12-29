import { useState, useEffect } from "react";
import { getMeFeed } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";
import { useAuth } from "../hooks/useAuth.js";

const BRUGER_ID = 1;

export default function Feed() {
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: bruger, status } = useAuth();

  useEffect(() => {
    getMeFeed()
      .then((data) => setTracks(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [bruger?.id]);

  if (status === "guest")
    return (
      <div className="h-full flex">
        <p className="m-auto">Log ind for at se din feed</p>
      </div>
    );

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
