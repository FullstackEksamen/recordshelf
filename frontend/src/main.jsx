import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppLayout from "./layouts/AppLayout.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Feed from "./pages/Feed.jsx";
import Udforsk from "./pages/Udforsk.jsx";
import Likes from "./pages/Likes.jsx";
import Historik from "./pages/Historik.jsx";
import Playlister from "./pages/Playlister.jsx";
import Playliste from "./pages/Playliste.jsx";
import Opret from "./pages/Opret.jsx";
import Profil from "./pages/Profil.jsx";
import Release from "./pages/Release.jsx";
import NotFound from "./pages/NotFound.jsx";
import { AuthProvider } from "./api/authProvider.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Udforsk /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "feed", element: <Feed /> },
      { path: "likes", element: <Likes /> },
      { path: "historik", element: <Historik /> },
      { path: "playlister", element: <Playlister /> },
      { path: "playlister/:id", element: <Playliste /> },
      { path: "opret", element: <Opret /> },
      { path: "profil/:id", element: <Profil /> },
      { path: "release/:id", element: <Release /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
