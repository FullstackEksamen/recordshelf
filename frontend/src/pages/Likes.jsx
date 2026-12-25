import { useState, useEffect } from "react";
import { getMeLikes } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";
import { useAuth } from "../hooks/useAuth.js";

const BRUGER_ID = 1;

export default function Likes() {
  const [likes, setLikes] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: bruger } = useAuth();

  useEffect(() => {
    if (!bruger) return;
    if (loading === false) setLoading(true);
    setLikes([]);
    getMeLikes()
      .then((data) => setLikes(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [bruger?.id]);

  return (
    <div>
      <h1>Likes</h1>
      {error && <p>{error.message}</p>}
      <Liste loading={loading} antal={likes.length} tomTekst="Du har ikke liket noget endnu">
        {likes.map((like, index) => (
          <NummerRaekke key={like.id} track={like} index={index} />
        ))}
      </Liste>
    </div>
  );
}
