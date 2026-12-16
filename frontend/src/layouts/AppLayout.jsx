import { NavLink, Outlet } from "react-router";
import { useState, useEffect } from "react";
import { getMe } from "../api/me.js";
import Afspiller from "../components/Afspiller.jsx";

const links = [
  { to: "/", label: "Udforsk" },
  { to: "/feed", label: "Feed" },
  { to: "/likes", label: "Likes" },
  { to: "/historik", label: "Historik" },
  { to: "/playlister", label: "Playlister" },
  { to: "/login", label: "Login" },
];

export default function AppLayout() {
  const [aktueltNummer, setAktueltNummer] = useState(null);
  const [token, setToken] = useState(null);
  const [bruger, setBruger] = useState(null);

  useEffect(() => {
    if (!token) return;
    getMe(token)
      .then((data) => setBruger(data))
      .catch((err) => console.error(err));
  }, [token]);

  return (
    <div className="flex flex-col md:flex-row">
      <nav className="bg-baggrund fixed z-10 p-2 md:p-4 bottom-0 inset-x-0 md:static md:w-56 md:min-h-screen">
        <ul className="flex justify-around md:flex-col md:justify-start">
          {links.map((link) => (
            <li key={link.to} className="md:py-2">
              <NavLink to={link.to} className={({ isActive }) => `block rounded-full px-4 py-2 ${isActive ? "bg-white text-baggrund" : "text-white hover:bg-white/10"}`}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <main className="flex-1 pb-40 md:pb-24">
        <Outlet context={{ setAktueltNummer, setToken, bruger }} />
        {aktueltNummer && <Afspiller key={aktueltNummer.id} track={aktueltNummer} token={token} bruger={bruger} />}
      </main>
    </div>
  );
}
