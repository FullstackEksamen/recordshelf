import Input from "./Input.jsx";
import Button from "./Button.jsx";

export default function LoginForm({ onSkift }) {
  return (
    <form className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2>Velkommen tilbage</h2>
        <p className="text-sm text-graa">Log ind for at like numre, følge andre og lave playlister.</p>
      </div>

      <div className="flex flex-col gap-6">
        <Input label="Brugernavn" type="text" name="username" id="username" isRequired />
        <Input label="Adgangskode" type="password" name="password" id="password" isRequired />
      </div>

      <div className="flex gap-2">
        <Button type="submit" label="Log ind" />
        <Button isDark label="Opret konto" onClick={onSkift} />
      </div>
    </form>
  );
}
