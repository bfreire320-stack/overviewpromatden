export const WHATSAPP_PHONE = "51905567473";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  "Hola Promatden, me gustaría solicitar una cotización.",
)}`;
export const INSTAGRAM_URL = "https://www.instagram.com/promatden1/";
export const FACEBOOK_URL = "https://www.facebook.com/promatdensac/reels/";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
