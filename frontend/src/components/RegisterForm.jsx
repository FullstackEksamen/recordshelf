import Input from "./Input.jsx";
import Button from "./Button.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";

export default function RegisterForm({ onSkift, onSuccess }) {
  const { signUp } = useAuth();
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
        if (formData.get("password") !== formData.get("password_gentag")) {
          setError("Password doesn't match");
          setPending(false);
          return;
        }
        const username = formData.get("username");
        const display_name = formData.get("display_name");
        const password = formData.get("password");
        try {
          await signUp(username, password, display_name);
          onSuccess?.();
        } catch (err) {
          setError(err.message);
        } finally {
          setPending(false);
        }
      }}
    >
      <div className="flex flex-col gap-3">
        <h2>Opret en konto</h2>
        <p className="text-sm text-graa">Del din musik og lyt til andres.</p>
      </div>

      <div className="flex flex-col gap-6">
        <Input label="Brugernavn" type="text" name="username" id="username" isRequired />
        <Input label="Visningsnavn" type="text" name="display_name" id="display_name" isRequired />
        <Input label="Adgangskode" type="password" name="password" id="password" isRequired />
        <Input label="Gentag adgangskode" type="password" name="password_gentag" id="password_gentag" isRequired />
      </div>

      {error && <p className="text-sm text-accent">{error}</p>}

      <div className="flex gap-2">
        <Button type="submit" disabled={pending ? true : false} label="Opret konto" />
        <Button isDark label="Log ind" onClick={onSkift} />
      </div>
    </form>
  );
}
