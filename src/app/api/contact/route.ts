import { NextResponse } from "next/server";
import {
  buildContactEmailHtml,
  buildContactEmailText,
} from "@/lib/contact-email-template";
import { getResendClient, getResendEnv } from "@/lib/resend";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  request?: string;
  message?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const env = getResendEnv();

  if (!env) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 503 },
    );
  }

  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const requestType = body.request?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !phone || !email || !requestType) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const resend = getResendClient();
  const emailData = { name, phone, email, request: requestType, message };

  const { data, error } = await resend.emails.send({
    from: env.fromEmail,
    to: [env.contactToEmail],
    replyTo: email,
    subject: `VAIB Contact — ${requestType} (${name})`,
    html: buildContactEmailHtml(emailData),
    text: buildContactEmailText(emailData),
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: data?.id });
}
