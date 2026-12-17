const API_URL = "http://localhost:3000/api";

export async function login(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message, result.statusCode);
  }
  return { message: result.message, accesstoken: result.accesstoken };
}

// export async function logout() {
//   const response = await fetch(`${API_URL}/auth/logout`, {
//     method: "POST",
//     credentials: "include",
//   });
// }

//returns message and accessToken
