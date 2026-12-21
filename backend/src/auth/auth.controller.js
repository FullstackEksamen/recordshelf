import * as authServices from "./auth.services.js";
import registerUserDto from "./dto/registeruser.dto.js";
import loginUserDto from "./dto/loginuser.dto.js";

// Signup Logic
export async function registerUser(req, res) {
  const user = registerUserDto.parse(req.body);
  const result = await authServices.registerUser(user);
  res.cookie("refreshToken", result.refreshToken, {
    httpOnly: true,
    secure: true,
    maxAge: 7 * 864e5,
    path: "/api/auth",
    sameSite: "lax",
  });
  res.status(201).json({ accessToken: result.accessToken, user: result.newUser });
}

export async function loginUser(req, res) {
  const loginData = loginUserDto.parse(req.body);
  const result = await authServices.loginUser(loginData);
  res
    .cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: true,
      maxAge: 7 * 864e5,
      path: "/api/auth",
      sameSite: "lax",
    })
    .status(201)
    .json({ message: result.message, accessToken: result.accessToken });
}

export async function logoutUser(req, res) {
  const refreshToken = req.cookies.refreshToken;
  await authServices.logoutUser(refreshToken);
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    maxAge: undefined,
    path: "/api/auth",
    sameSite: "lax",
  });
  res.sendStatus(204);
}

// Refresh token
export async function verifyRefresh(req, res) {
  const refreshToken = req.cookies.refreshToken;
  const result = await authServices.verifyRefresh(refreshToken);
  res
    .cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: true,
      maxAge: 7 * 864e5,
      path: "/api/auth",
      sameSite: "lax",
    })
    .status(201)
    .json({ accessToken: result.accessToken, userId: result.userId });
}
