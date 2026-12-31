import { setAccessToken } from "./fetch";
const API_URL = "/api";

export async function login(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }
  setAccessToken(result.accessToken);
  return { message: result.message };
}

export async function logout() {
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  } catch (err) {
    console.error(err);
  } finally {
    setAccessToken(null);
  }
}

export async function register(username, password, display_name) {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, display_name }),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }
  setAccessToken(result.accessToken);
  return { user: result.user };
}

// For an auth middleware to work i need these things to happen
// 0. The client logs in using a form which calls the login function which send a post request containing the username and password and if theyre correct
// the backend sends back a refreshToken which gets stored in htmlCookie only and an accessToken which the client can read.
// 0.1. The auth middleware sits on requests that require a user to be logged in to on a high level show either guest or authenticated.
// 1. The middleware reads the accessToken
// 2. Then it sends it with whichever post request in the header as accessToken: Bearer <token>
// 2.5. The backend confirms wether or not it is a valid token and returns the user.id which is then used for the "main request"
// 3. The frontend either receives a 401 unauthorized access or the wanted data.

// For all this to be true the frontend has to be able to read the accessToken variable from any component which could be done with useContext and perhaps a custom hook.

//returns message and accessToken
