import { Resend } from "resend";

// Lazy initialization — avoids build-time errors when RESEND_API_KEY is not set
let _resend: Resend | null = null;

export function getResend(): Resend {
  if (!_resend) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured.");
    }
    _resend = new Resend(apiKey);
  }
  return _resend;
}

export const ADMIN_EMAIL = "paulinefugit@gmail.com";
export const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "contacto@bikecraft.cl";
