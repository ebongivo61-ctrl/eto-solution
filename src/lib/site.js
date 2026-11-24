export const SITE = {
  name: "EtomidateSolution",
  domain: "etomidatesolution.com",
  url: "https://www.etomidatesolution.com",
  whatsappNumber: "13468721280",
  whatsappDisplay: "+1 346 872 1280",
  telegramUsername: "Zhong5cla",
};

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}`;
export const TELEGRAM_URL = `https://t.me/${SITE.telegramUsername}`;

export const whatsappOrderUrl = (text) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
