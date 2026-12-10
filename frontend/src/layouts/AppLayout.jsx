import { Link, Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div>
      <nav>
        <ul className="nav-list flex gap-4 bg-red-50">
          <li className="nav-item">
            <Link to="/">Udforsk</Link>
          </li>
          <li className="nav-item">
            <Link to="/feed">Feed</Link>
          </li>
          <li className="nav-item">
            <Link to="/likes">Likes</Link>
          </li>
          <li className="nav-item">
            <Link to="/historik">Historik</Link>
          </li>
          <li className="nav-item">
            <Link to="/playlister">Mine playlister</Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}
