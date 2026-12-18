import { useEffect, useState } from "react";
import { getReleases } from "../api/releases.js";
import SektionsHeader from "./SektionsHeader.jsx";
import ReleaseKort from "./ReleaseKort.jsx";

export default function NyeReleases() {
  const [releases, setReleases] = useState([]);

  useEffect(() => {
    getReleases()
      .then((data) => data.filter((release) => release.release_date && new Date(release.release_date) <= new Date()).slice(0, 5))
      .then((data) => setReleases(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section>
      <SektionsHeader sektiontitel="Nye udgivelser" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5">
        {releases.map((release) => (
          <ReleaseKort key={release.id} release={release} />
        ))}
      </div>
    </section>
  );
}
