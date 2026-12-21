import Input from "./Input.jsx";
import Button from "./Button.jsx";

export default function RegisterForm({ onSkift }) {
  return (
    <form className="flex flex-col gap-10">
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

      <div className="flex gap-2">
        <Button type="submit" label="Opret konto" />
        <Button isDark label="Log ind" onClick={onSkift} />
      </div>
    </form>
  );
}
