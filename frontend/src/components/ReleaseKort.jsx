import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

export default function ReleaseKort({ release }) {
  return (
    <Link className="group block rounded-3xl bg-white/5 p-2 transition-colors duration-300 hover:bg-white/10" to={`/release/${release.id}`}>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-baggrund-lys-2">
        <div className="absolute inset-0 bg-linear-to-b from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 text-white" />
        </div>
        <img src={release.cover_url} alt="" className="size-full object-cover" />
        <span className="absolute left-3 top-3 text-[11px] font-mono uppercase tracking-widest text-white">{release.type}</span>
      </div>
      <p className="mt-3 truncate px-2 text-[15px] font-medium">{release.title}</p>
      <p className="truncate px-2 pb-2 text-[11px] font-mono uppercase tracking-widest text-graa">
        {release.type} · {release.artist}
      </p>
    </Link>
  );
}
