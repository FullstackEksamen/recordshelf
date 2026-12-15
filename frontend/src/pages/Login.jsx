import { useState } from "react";
import { login } from "../api/auth.js";
import { useNavigate } from "react-router";
import { useOutletContext } from "react-router";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { setToken } = useOutletContext();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    login(username, password)
      .then((res) => {
        setToken(res.accesstoken);
        navigate("/");
      })
      .catch((err) => setError(err));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>
      {error && <p className="text-accent">{error.message}</p>}

      <label>
        Brugernavn
        <input value={username} required onChange={(e) => setUsername(e.target.value)} />
      </label>

      <label>
        Password
        <input type="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
      </label>

      <button type="submit">Login</button>
    </form>
  );
}
