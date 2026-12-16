import { NavLink, Outlet } from "react-router";
import Profil from "../components/Profil";

const links = [
  { to: "/", label: "Udforsk" },
  { to: "/feed", label: "Feed" },
  { to: "/likes", label: "Likes" },
  { to: "/historik", label: "Historik" },
  { to: "/playlister", label: "Playlister" },
];

export default function AppLayout() {
  return (
    <div className="flex flex-col md:flex-row">
      <nav className="bg-baggrund fixed z-10 p-2 md:p-4 bottom-0 inset-x-0 md:static md:w-56 md:min-h-screen">
        <ul className="flex justify-around md:flex-col md:justify-start h-full gap-100%">
          <ul className="flex justify-around md:flex-col md:justify-start">
            {links.map((link) => (
              <li key={link.to} className="md:py-2">
                <NavLink to={link.to} className={({ isActive }) => `block rounded-full px-4 py-2 ${isActive ? "bg-white text-baggrund" : "text-white hover:bg-white/10"}`}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Profil></Profil>
        </ul>
      </nav>
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
    </div>
  );
}
