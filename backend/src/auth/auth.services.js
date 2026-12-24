import { createHash, randomBytes } from "node:crypto";
import * as jose from "jose";
import * as argon2 from "argon2";
import "dotenv/config";
import * as authRepository from "./auth.repository.js";
import HttpError from "../utils/HttpErrors.js";
const secret = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET);

// Signup / Register user logic

export async function registerUser(user) {
  const passwordHash = await argon2.hash(user.password);
  const newUser = await authRepository.registerUser(user.username, passwordHash, user.display_name, user.city, user.bio, user.birth_date);
  const refreshToken = await issueRefresh(newUser.id);
  const accessToken = await signAccess(newUser.id);
  return { newUser, refreshToken, accessToken };
}

// Login

export async function loginUser(loginData) {
  const user = await authRepository.getUserByUsername(loginData.username);
  if (!user) throw new HttpError("Invalid username or password", 401);
  const ok = await argon2.verify(user.password, loginData.password);
  if (!ok) throw new HttpError("Invalid username or password", 401);
  const refreshToken = await issueRefresh(user.id);
  const accessToken = await signAccess(user.id);
  return { message: "Login successfull", refreshToken, accessToken };
}

export async function logoutUser(refreshToken) {
  if (!refreshToken) return;
  const tokenHash = createHash("sha256").update(refreshToken).digest("hex");
  const result = await authRepository.getRefresh(tokenHash);

  if (result) await authRepository.revokeFamily(result.family_id);
}

// Access Token Logic

export async function signAccess(user_id) {
  if (!secret) throw new HttpError("Secret is not set", 500);
  const token = await new jose.SignJWT({}).setProtectedHeader({ alg: "HS256" }).setSubject(String(user_id)).setIssuedAt().setIssuer("recordshelf-api").setAudience("recordshelf-app").setExpirationTime("5m").sign(secret);
  return token;
}

export async function verifyAccess(token) {
  const { payload } = await jose.jwtVerify(token, secret, {
    algorithms: ["HS256"],
    issuer: "recordshelf-api",
    audience: "recordshelf-app",
  });
  return { id: Number(payload.sub) };
}

// Refresh Token Logic
export async function issueRefresh(userId, familyId = crypto.randomUUID()) {
  const token = randomBytes(32).toString("hex");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  await authRepository.issueRefresh(tokenHash, userId, familyId);
  return token;
}

export async function verifyRefresh(token) {
  if (!token) throw new HttpError("Session expired, please login again", 401);
  const tokenHash = createHash("sha256").update(token).digest("hex");

  const result = await authRepository.getRefresh(tokenHash);

  if (!result) throw new HttpError("Session expired, please login again", 401);
  if (result.revoked_at) {
    await authRepository.revokeFamily(result.family_id);
    throw new HttpError("Session expired, please login again", 401);
  }

  if (result.expires_at < new Date()) {
    await authRepository.revokeToken(result.id);
    throw new HttpError("Session expired, please login again", 401);
  }

  // Race condition logic

  const won = await authRepository.revokeToken(result.id);
  if (!won) {
    await authRepository.revokeFamily(result.family_id);
    throw new HttpError("Session expired, please login again", 401);
  }

  const accessToken = await signAccess(result.user_id);

  return { refreshToken: await issueRefresh(result.user_id, result.family_id), accessToken: accessToken, userId: result.user_id };
}
