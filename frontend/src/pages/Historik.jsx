import { useState, useEffect } from "react";
import { getUserPlays } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";

const BRUGER_ID = 1;

export default function Historik() {
  const [plays, setPlays] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserPlays(BRUGER_ID)
      .then((data) => setPlays(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Historik</h1>
      {error && <p>{error.message}</p>}
      <Liste loading={loading} antal={plays.length} tomTekst="Du har ikke lyttet til noget endnu">
        {plays.map((play, index) => (
          <NummerRaekke key={play.id} track={play} index={index} />
        ))}
      </Liste>
    </div>
  );
}
