import { NavLink, Outlet, Link } from "react-router";
import { useState, useRef } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { createPlay } from "../api/tracks.js";
import Afspiller from "../components/Afspiller.jsx";
import LoginForm from "../components/LoginForm.jsx";
import RegisterForm from "../components/RegisterForm.jsx";
import { ChevronUp } from "lucide-react";

const links = [
  { to: "/", label: "Udforsk" },
  { to: "/feed", label: "Feed" },
  { to: "/likes", label: "Likes" },
  { to: "/historik", label: "Historik" },
  { to: "/playlister", label: "Playlister" },
];

export default function AppLayout() {
  const [aktueltNummer, setAktueltNummer] = useState(null);
  const [authVisning, setAuthVisning] = useState("login");
  const [aabenMenu, setAabenMenu] = useState(false);
  const [spillet, setSpillet] = useState(false);
  const [afspilFejl, setAfspilFejl] = useState(false);
  const authRef = useRef(null);
  const { user: bruger, signOut } = useAuth();
  console.log("bruger", bruger);

  function aabnLogin() {
    authRef.current.showModal();
  }

  function afspilNummer(track) {
    setAktueltNummer(track);
    setSpillet(false);
    setAfspilFejl(false);

    if (!bruger) return;

    createPlay(track.id, track.duration_sec * 1000)
      .then(() => {
        setSpillet(true);
      })
      .catch((err) => {
        setAfspilFejl(err);
      });
  }

  function klikUdenfor(event) {
    if (event.target === event.currentTarget) {
      authRef.current.close();
    }
  }

  return (
    <div className="flex flex-col md:flex-row">
      <nav className="bg-baggrund fixed z-10 bottom-0 inset-x-0 p-2 md:sticky md:top-4 md:bottom-auto md:self-start md:m-4 md:h-[calc(100vh-2rem)] md:w-60 md:shrink-0 md:rounded-3xl md:bg-white/6 md:p-2 md:flex md:flex-col md:justify-between md:overflow-hidden">
        <div>
          <div className="hidden z-10 md:block absolute inset-x-0 top-0 h-14 bg-linear-to-b from-black/95 to-transparent pointer-events-none" />

          <img src="../public/logo/recordshelf-logo-farve.png" alt="Recordshelf logo" className="hidden z-0 md:block absolute left-1/2 -translate-x-1/2 -top-30 w-48 pointer-events-none" />

          <Link to="/" className="hidden md:block relative pl-14 pt-3 pb-10 text-xl font-medium text-baggrund">
            recordshelf
          </Link>

          <ul className="flex justify-around md:flex-col md:gap-0.5">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={({ isActive }) => `flex h-10 items-center rounded-2xl px-4 text-[15px] ${isActive ? "bg-white text-baggrund" : "text-white hover:bg-white/10"}`}>
                  {link.label}
                </NavLink>
              </li>
            ))}

            {/* Log ind på mobil */}
            {!bruger && (
              <li className="md:hidden">
                <button onClick={aabnLogin} className="flex h-10 cursor-pointer items-center rounded-2xl px-4 text-[15px] text-white hover:bg-white/10">
                  Log ind
                </button>
              </li>
            )}
          </ul>
        </div>
        <div className="hidden md:flex md:flex-col md:gap-2">
          <Link to="/opret" className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-white font-medium text-baggrund text-[15px]">
            <span>+</span>
            Opret udgivelse
          </Link>

          <p className="mt-4 pl-2 text-[10px] tracking-wider uppercase text-graa">profil</p>

          {bruger ? (
            <div>
              <button onClick={() => setAabenMenu((aaben) => !aaben)} aria-expanded={aabenMenu} aria-controls="profil-menu" className="flex h-12 w-full cursor-pointer items-center gap-2.5 rounded-3xl bg-white/10 py-2 pl-2 pr-3.5 hover:bg-white/15">
                <div className="size-8 shrink-0 rounded-full bg-accent" />
                <span className="truncate font-medium text-[15px]">{bruger.display_name}</span>
                <ChevronUp className={`ml-auto transition-transform duration-300 motion-reduce:transition-none ${aabenMenu ? "rotate-180" : ""}`} />
              </button>

              <div id="profil-menu" inert={!aabenMenu} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${aabenMenu ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="min-h-0 overflow-hidden">
                  <div className="mt-2 flex flex-col gap-1 rounded-3xl bg-white/10">
                    <Link to={`/profil/${bruger.id}`} onClick={() => setAabenMenu(false)} className="flex h-12 w-full cursor-pointer items-center gap-2.5 rounded-t-3xl pl-4 hover:bg-white/15">
                      <span className="truncate font-medium text-[15px]">Vis profil</span>
                    </Link>
                    <button
                      onClick={() => {
                        setAabenMenu(false);
                        signOut();
                      }}
                      className="flex h-12 w-full cursor-pointer items-center gap-2.5 rounded-b-3xl pl-4 hover:bg-white/15"
                    >
                      <span className="truncate font-medium text-[15px]">Log ud</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button onClick={aabnLogin} className="flex h-12 w-full cursor-pointer items-center gap-2.5 rounded-3xl bg-white/10 py-2 pl-2 pr-3.5 hover:bg-white/15">
              <div className="size-8 shrink-0 rounded-full bg-white/20" />
              <span className="font-medium text-[15px]">Log ind</span>
            </button>
          )}
        </div>
      </nav>
      <main className="min-w-0 flex-1 pb-40 md:pb-24">
        <Outlet context={{ afspilNummer }} />
        {aktueltNummer && <Afspiller key={aktueltNummer.id} track={aktueltNummer} bruger={bruger} spillet={spillet} afspilFejl={afspilFejl} />}
      </main>

      <dialog id="auth" ref={authRef} onClick={klikUdenfor} className="m-auto w-[calc(100%-2rem)] max-w-140 rounded-[54px] border border-white/10 bg-baggrund p-0 text-white md:rounded-[70px]">
        <div className="p-8 md:p-12">{authVisning === "login" ? <LoginForm onSkift={() => setAuthVisning("register")} onSuccess={() => authRef.current.close()} /> : <RegisterForm onSkift={() => setAuthVisning("login")} onSuccess={() => authRef.current.close()} />}</div>
      </dialog>
    </div>
  );
}
