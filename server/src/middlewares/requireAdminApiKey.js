import { timingSafeEqual } from "node:crypto";
import {
  SERVICE_UNAVAILABLE_STATUS,
  UNAUTHORIZED_STATUS,
} from "../constants/server.js";

const MINIMUM_KEY_BYTES = 32;

export function requireAdminApiKey(request, response, next) {
  const configuredKey = process.env.ADMIN_API_KEY;

  if (
    typeof configuredKey !== "string" ||
    Buffer.byteLength(configuredKey, "utf8") < MINIMUM_KEY_BYTES
  ) {
    return response.status(SERVICE_UNAVAILABLE_STATUS).json({
      error: "Autenticacao administrativa nao configurada",
    });
  }

  const authorization = request.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(authorization);

  if (!match) {
    return response
      .status(UNAUTHORIZED_STATUS)
      .json({ error: "Autenticacao necessaria" });
  }

  const providedKey = Buffer.from(match[1], "utf8");
  const expectedKey = Buffer.from(configuredKey, "utf8");

  if (
    providedKey.length !== expectedKey.length ||
    !timingSafeEqual(providedKey, expectedKey)
  ) {
    return response
      .status(UNAUTHORIZED_STATUS)
      .json({ error: "Credenciais invalidas" });
  }

  return next();
}
