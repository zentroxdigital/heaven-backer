export const WHATSAPP_NUMBER = "8801822478679";
export const SHOP_PHONE_NUMBERS = ["+880 1822-478679"];
export const SHOP_ADDRESS = "Feni, Bangladesh";
export const SHOP_EMAIL = "hello@redcherrybakery.com";

// Replace these fallback URLs through Vercel environment variables as soon as
// the client provides the final Google Maps share link and Instagram profile.
export const GOOGLE_MAP_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAP_URL ||
  "https://www.google.com/maps/search/?api=1&query=23.00944531681669%2C91.39619257600772";
export const GOOGLE_MAP_EMBED_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAP_EMBED_URL ||
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.3900831561027!2d91.39619257600772!3d23.00944531681669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375369e451c7bd05%3A0xcef2ceddb397c43!2sRed%20Cherry!5e0!3m2!1sen!2sus!4v1788602417908!5m2!1sen!2sus";
export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/";

export function createWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}
