export const SITE = {
  name: "EtomidateSolution",
  domain: "etomidatesolution.com",
  url: "https://www.etomidatesolution.com",
  whatsappNumber: "14323739073",
  whatsappDisplay: "+1 432 373 9073",
  telegramUsername: "hwchemm",
};

export const WHATSAPP_URL = SITE.whatsappNumber ? `https://wa.me/${SITE.whatsappNumber}` : "";
export const TELEGRAM_URL = SITE.telegramUsername ? `https://t.me/${SITE.telegramUsername}` : "";

export const whatsappOrderUrl = (text) => (WHATSAPP_URL ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : "");
