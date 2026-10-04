import { v2 as cloudinary } from "cloudinary";
import { env } from "./env";

function requiredSetting(value: string, name: string): string {
  const normalized = value.trim();
  if (!normalized) throw new Error(`Missing required environment variable: ${name}`);
  return normalized;
}

function normalizeFolder(folder: string): string {
  const normalized = folder.trim().replace(/^\/+|\/+$/g, "").replace(/\/{2,}/g, "/");
  const segments = normalized.split("/");

  if (!normalized || normalized.length > 218) {
    throw new Error("CLOUDINARY_FOLDER must be between 1 and 218 characters");
  }

  if (segments.some((part) => !/^[a-z0-9_-]+$/i.test(part) || /^v\d+/i.test(part))) {
    throw new Error(
      "CLOUDINARY_FOLDER segments may contain letters, numbers, underscores, or hyphens and cannot start with a version token"
    );
  }

  return normalized;
}

let configured = false;

function ensureConfigured() {
  if (configured) return;
  cloudinary.config({
    cloud_name: requiredSetting(env.cloudinary.cloudName, "CLOUDINARY_CLOUD_NAME"),
    api_key: requiredSetting(env.cloudinary.apiKey, "CLOUDINARY_API_KEY"),
    api_secret: requiredSetting(env.cloudinary.apiSecret, "CLOUDINARY_API_SECRET"),
    secure: true,
  });
  configured = true;
}

export function getCloudinary() {
  ensureConfigured();
  return cloudinary;
}

export function getCloudinaryCloudName(): string {
  return requiredSetting(env.cloudinary.cloudName, "CLOUDINARY_CLOUD_NAME");
}

export function getCloudinaryProductFolder(): string {
  return normalizeFolder(env.cloudinary.folder);
}

export { cloudinary };
