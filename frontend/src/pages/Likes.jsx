import { useState, useEffect } from "react";
import { getUserLikes } from "../api/users.js";
import Liste from "../components/Liste.jsx";
import NummerRaekke from "../components/NummerRaekke.jsx";

const BRUGER_ID = 1;

export default function Likes() {
  const [likes, setLikes] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserLikes(BRUGER_ID)
      .then((data) => setLikes(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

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
