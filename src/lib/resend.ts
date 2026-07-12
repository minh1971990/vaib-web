import { Resend } from "resend";

export type ResendEnv = {
  apiKey: string;
  fromEmail: string;
  contactToEmail: string;
};

let resendClient: Resend | null = null;

export function getResendEnv(): ResendEnv | null {
  const apiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "VAIB <onboarding@resend.dev>";

  if (!apiKey || !contactToEmail) {
    return null;
  }

  return { apiKey, fromEmail, contactToEmail };
}

export function isResendConfigured(): boolean {
  return getResendEnv() !== null;
}

export function getResendClient(): Resend {
  const env = getResendEnv();

  if (!env) {
    throw new Error("Resend is not configured. Set RESEND_API_KEY and CONTACT_TO_EMAIL.");
  }

  if (!resendClient) {
    resendClient = new Resend(env.apiKey);
  }

  return resendClient;
}
