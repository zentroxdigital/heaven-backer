function required(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

const nodeEnv = process.env.NODE_ENV || "development";

function getAuthCookieSameSite(): "lax" | "strict" | "none" {
  const v = process.env.AUTH_COOKIE_SAME_SITE || "lax";
  if (!(["lax", "strict", "none"] as const).includes(v as "lax" | "strict" | "none")) {
    throw new Error("AUTH_COOKIE_SAME_SITE must be one of: lax, strict, none");
  }
  return v as "lax" | "strict" | "none";
}

export const env = {
  nodeEnv,

  get mongodbUri() {
    return required("MONGODB_URI");
  },

  jwtSecret: process.env.JWT_SECRET || "",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  authCookieName: process.env.AUTH_COOKIE_NAME || "heaven_bakers_session",
  authCookieMaxAgeMs: Number(process.env.AUTH_COOKIE_MAX_AGE_MS) || 7 * 24 * 60 * 60 * 1000,
  get authCookieSameSite() {
    return getAuthCookieSameSite();
  },
  authCookieSecure:
    process.env.AUTH_COOKIE_SECURE === undefined
      ? nodeEnv === "production"
      : process.env.AUTH_COOKIE_SECURE === "true",
  authCookieDomain: process.env.AUTH_COOKIE_DOMAIN || undefined,

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
    folder: process.env.CLOUDINARY_FOLDER || "heaven-bakers/products",
  },

  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 300,
  uploadRateLimitMax: Number(process.env.UPLOAD_RATE_LIMIT_MAX) || 60,

  whatsapp: {
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN || "",
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || "",
    apiVersion: process.env.WHATSAPP_API_VERSION || "v21.0",
    adminNumber: process.env.ADMIN_WHATSAPP_NUMBER || "",
    templateName: process.env.WHATSAPP_TEMPLATE_NAME || "new_order_alert",
    templateLang: process.env.WHATSAPP_TEMPLATE_LANG || "en_US",
  },
};

export const isProduction = env.nodeEnv === "production";
