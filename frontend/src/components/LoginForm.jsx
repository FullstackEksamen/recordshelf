import Input from "./Input.jsx";
import Button from "./Button.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";

export default function LoginForm({ onSkift, onSuccess }) {
  const { signIn } = useAuth();
  const [error, setError] = useState();
  const [pending, setPending] = useState(false);
  return (
    <form
      className="flex flex-col gap-10"
      onSubmit={async (e) => {
        setPending(true);
        setError(null);
        e.preventDefault();
        const formData = new FormData(e.target);
        const username = formData.get("username");
        const password = formData.get("password");
        try {
          await signIn(username, password);
          onSuccess?.();
        } catch (err) {
          setError(err.message);
        } finally {
          setPending(false);
        }
      }}
    >
      <div className="flex flex-col gap-3">
        <h2>Velkommen tilbage</h2>
        <p className="text-sm text-graa">Log ind for at like numre, følge andre og lave playlister.</p>
      </div>

      <div className="flex flex-col gap-6">
        <Input label="Brugernavn" type="text" name="username" id="username" isRequired />
        <Input label="Adgangskode" type="password" name="password" id="password" isRequired />
      </div>

      {error && <p className="text-sm text-accent">{error}</p>}

      <div className="flex gap-2">
        <Button type="submit" disabled={pending ? true : false} label="Log ind" />
        <Button isDark label="Opret konto" onClick={onSkift} />
      </div>
    </form>
  );
}
