import { useState, useEffect } from "react";
import { createPlay, likeTrack } from "../api/tracks.js";
import { formatTid } from "../utils/formatTid.js";

export default function Afspiller({ track, token, bruger }) {
  const [spillet, setSpillet] = useState(false);
  const [liked, setLiked] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!bruger) return;
    createPlay(track.id, Number(bruger.id), track.duration_sec * 1000)
      .then(() => setSpillet(true))
      .catch((err) => setError(err));
  }, [track.id, bruger?.id]);

  function handleLike() {
    likeTrack(track.id, token)
      .then(() => setLiked(true))
      .catch((err) => setError(err));
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 md:left-[calc(50%+7rem)] w-[calc(100%-2rem)] max-w-220 flex items-center gap-4 rounded-full bg-[#333] py-2 pl-2 pr-6 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
      <div className="size-14 shrink-0 rounded-full bg-accent"></div>

      <div className="w-36 shrink-0 min-w-0">
        <p className="text-[15px] font-medium truncate">{track.title}</p>
        <p className="text-[13px] text-graa truncate">{track.artist}</p>
      </div>

      <div className="hidden md:flex flex-1 items-center gap-3.5 text-sm">
        <span>0:00</span>
        <div className="h-1 flex-1 rounded-full bg-white/20">
          <div className="h-full w-0 rounded-full bg-white" />
        </div>
        <span>{formatTid(track.duration_sec)}</span>
      </div>

      {error && (
        <p className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-full bg-white/10 border border-accent/50 px-4 py-2 text-sm">
          <span className="text-accent mr-2">⚠</span>
          {error.message}
        </p>
      )}
      <button className="size-9 grid place-items-center rounded-full hover:bg-white/10" type="button" onClick={handleLike} disabled={!token || !spillet || liked}>
        {liked ? "♥" : "♡"}
      </button>
    </div>
  );
}
