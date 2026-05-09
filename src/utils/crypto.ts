import { randomBytes, createHash } from "crypto";
import { generateWordLocalPart } from "./words";
import type { AliasFormat } from "../db/settings";

const ID_BYTES = 16;
const LOCAL_PART_BYTES = 8;
const STATE_BYTES = 32;
const API_KEY_BYTES = 32;

export const generateId = (): string => randomBytes(ID_BYTES).toString("hex");

export const generateLocalPart = (): string =>
  randomBytes(LOCAL_PART_BYTES).toString("hex");

const sanitizeForPrefix = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/^_+|_+$/g, "");

export const buildAliasLocalPart = (
  format: AliasFormat,
  usernamePrefix?: string
): string => {
  const base =
    format === "words"
      ? generateWordLocalPart()
      : randomBytes(LOCAL_PART_BYTES).toString("hex");

  if (!usernamePrefix) return base;

  const safePrefix = sanitizeForPrefix(usernamePrefix);
  return safePrefix ? `${safePrefix}_${base}` : base;
};

export const generateState = (): string =>
  randomBytes(STATE_BYTES).toString("hex");

export const generateApiKey = (): string =>
  randomBytes(API_KEY_BYTES).toString("base64url");

export const hashApiKey = (key: string): string =>
  createHash("sha256").update(key).digest("hex");
