import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

const farver = ["hue-rotate-20", "hue-rotate-40", "hue-rotate-60"];
const hastighed = [4, 6, 12];

export default function NotFound() {
  return (
    <section className="md:-ml-4 min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
      <div className="flex gap-2.5 justify-center">
        {Array.from({ length: 4 }).map((_, i) => (
          <img className={`animate-spin-langsom w-120 shrink-0 ${farver[i % farver.length]} saturate-150`} style={{ animationDuration: `${hastighed[i % hastighed.length]}s` }} key={i} src="/logo/recordshelf-logo-farve.png" alt="" />
        ))}
      </div>
      <div className="flex flex-col items-center justify-center mt-8">
        <p className="text-2xl text-graa font-mono mb-4">Siden kunne ikke vises</p>
        <h1 className="text-6xl md:text-8xl mb-12">Ukendt fejl</h1>
        <Link className="bg-white text-black mb-4 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-baggrund-lys-2 hover:text-white duration-300 " to="/">
          Tilbage til forsiden
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
