import { Link, useNavigate, useOutletContext } from "react-router";
import { useState } from "react";
import Input from "./Input.jsx";
import Button from "./Button.jsx";

export default function RegisterForm() {
  return (
    <>
      <form className="flex flex-col gap-10">
        <h1>Register</h1>
        <div className="flex flex-col gap-5">
          <Input label="Username" type="text" name="username" id="username" isRequired />
          <Input label="Display Name" type="text" name="display_name" id="display_name" isRequired />
          <Input label="Password" type="password" name="password" id="password" isRequired />
          <Input label="Password" type="password" name="password" id="password" isRequired />
        </div>
        <div className="flex gap-2">
          <Button type="submit" label="Register" />
          <Link to={`/login`} className="rounded-full h-12 px-6 uppercase cursor-pointer transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none bg-(--btn-color-dark) text-(--btn-color-light) hover:bg-(--btn-color-light) hover:text-(--btn-color-dark) content-center">
            Login
          </Link>
        </div>
      </form>
    </>
  );
}
