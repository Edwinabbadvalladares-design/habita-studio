export interface ContactConfig {
  studioName: string;
  whatsappNumber: string; // digits only with country code, e.g. 50370000000
  whatsappDisplay: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookHandle: string;
  facebookUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  location: string;
  hours: string;
}

export const DEFAULT_CONTACT_CONFIG: ContactConfig = {
  studioName: "Habita Studio",
  whatsappNumber: "50375173602",
  whatsappDisplay: "+503 7517-3602",
  email: "hola@habitastudio.sv",
  instagramHandle: "@habitastudio.sv",
  instagramUrl: "https://instagram.com/habitastudio.sv",
  facebookHandle: "Habita Studio SV",
  facebookUrl: "https://facebook.com/habitastudio.sv",
  tiktokHandle: "@habitastudio.sv",
  tiktokUrl: "https://tiktok.com/@habitastudio.sv",
  location: "San Salvador y Área Metropolitana, El Salvador",
  hours: "Lunes a sábado · 8:00 a.m. – 6:00 p.m.",
};

const STORAGE_KEY = "habita_contact_config_v1";
export const CONFIG_UPDATED_EVENT = "habita-config-updated";

export function loadContactConfig(): ContactConfig {
  if (typeof window === "undefined") return DEFAULT_CONTACT_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTACT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<ContactConfig>;
    return { ...DEFAULT_CONTACT_CONFIG, ...parsed };
  } catch {
    return DEFAULT_CONTACT_CONFIG;
  }
}

export function saveContactConfig(next: ContactConfig): void {
  if (typeof window === "undefined") return;
  const cleaned: ContactConfig = {
    ...next,
    whatsappNumber: next.whatsappNumber.replace(/[^0-9]/g, "") || DEFAULT_CONTACT_CONFIG.whatsappNumber,
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
  window.dispatchEvent(new Event(CONFIG_UPDATED_EVENT));
}

export function resetContactConfig(): ContactConfig {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(CONFIG_UPDATED_EVENT));
  }
  return DEFAULT_CONTACT_CONFIG;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const digits = phoneDigits.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatClientWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  if (digits.length === 8) return `503${digits}`;
  return digits;
}
