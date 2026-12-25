import { verifyAccess } from "../auth/auth.services.js";
import HttpError from "../utils/HttpErrors.js";

export async function requireAuth(req, res, next) {
  const authHeader = req.get("Authorization") ?? "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme?.toLowerCase() !== "bearer" || !token) {
    throw new HttpError("Missing or malformed token", 401);
  }

  try {
    req.user = await verifyAccess(token);
  } catch {
    throw new HttpError("Invalid or expired token", 401);
  }
  next();
}

export async function optionalAuth(req, res, next) {
  const authHeader = req.get("Authorization") ?? "";
  const [scheme, token] = authHeader.split(" ");
  if (token) {
    if (scheme?.toLowerCase() !== "bearer") {
      throw new HttpError("Missing or malformed token", 401);
    }
    try {
      req.user = await verifyAccess(token);
    } catch {
      throw new HttpError("Invalid or expired token", 401);
    }
  }

  next();
  // If req.user.id is used check authHeader. If not ignore
}
