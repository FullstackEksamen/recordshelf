import * as authServices from "./auth.services.js";
import registerUserDto from "./dto/registeruser.dto.js";
import loginUserDto from "./dto/loginuser.dto.js";

// Signup Logic
export async function registerUser(req, res) {
  const user = registerUserDto.parse(req.body);
  const result = await authServices.registerUser(user);
  res.status(201).json(result);
}

export async function loginUser(req, res) {
  const loginData = loginUserDto.parse(req.body);
  const result = await authServices.loginUser(loginData);
  res.status(201).json(result);
}

// Access token

// Refresh token
export async function verifyRefresh(req, res) {
  const refreshToken = req.cookies.refreshToken;
  const result = await authServices.verifyRefresh(refreshToken);
  res.status(201).json(result);
}
