export const WHATSAPP_NUMBER = "8801997413232";
export const SHOP_PHONE_NUMBERS = ["+880 1997-413232"];
export const SHOP_ADDRESS = "Feni, Bangladesh";
export const SHOP_EMAIL = "hello@heavenbakers.com";

// Replace these fallback URLs through Vercel environment variables as soon as
// the client provides the final Google Maps share link and Instagram profile.
export const GOOGLE_MAP_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAP_URL ||
  "https://www.google.com/maps/search/?api=1&query=Feni%2C+Bangladesh";
export const GOOGLE_MAP_EMBED_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAP_EMBED_URL ||
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29379.0!2d91.3976!3d23.0101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37536900bf6e7c21%3A0x1bf03a16271f3f4f!2sFeni!5e0!3m2!1sen!2sbd";
export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/";

export function createWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}
