import Input from "./atoms/Input.jsx";
import Button from "./atoms/Button.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";
import { Link } from "react-router";

export default function LoginForm() {
  const { signIn } = useAuth();
  const [error, setError] = useState();
  return (
    <>
      <form
        className="flex flex-col gap-[40px]"
        onSubmit={async (e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          const username = formData.get("username");
          const password = formData.get("password");
          try {
            await signIn(username, password);
          } catch (err) {
            setError(err.message);
            console.log(err);
          }
        }}
      >
        <h1>Login</h1>
        <div className="flex flex-col gap-[20px]">
          <Input label="Username" type="text" name="username" id="username" isRequired />
          <Input label="Password" type="password" name="password" id="password" isRequired />
        </div>
        <div className="flex gap-[8px]">
          <Button type="submit" label="Login" />
          <Link to={`/register`} className="rounded-full h-[48px] px-6 uppercase cursor-pointer transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none bg-(--btn-color-dark) text-(--btn-color-light) hover:bg-(--btn-color-light) hover:text-(--btn-color-dark) content-center">
            Register
          </Link>
        </div>
      </form>
    </>
  );
}
