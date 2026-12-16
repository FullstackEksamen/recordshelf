import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import { getUserPlays } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";

export default function Historik() {
  const { bruger } = useOutletContext();
  const [plays, setPlays] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bruger) return;
    getUserPlays(bruger.id)
      .then((data) => setPlays(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [bruger?.id]);

  if (!bruger) return <p>Du skal være logget ind for at se historik.</p>;

  return (
    <div>
      <h1>Historik</h1>
      {error && <p>{error.message}</p>}
      <Liste loading={loading} antal={plays.length} tomTekst="Du har ikke lyttet til noget endnu">
        {plays.map((play, index) => (
          <NummerRaekke key={play.play_id} track={play} index={index} />
        ))}
      </Liste>
    </div>
  );
}
