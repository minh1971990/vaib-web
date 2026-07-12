import { NextResponse } from "next/server";
import { getResendClient, getResendEnv } from "@/lib/resend";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  request?: string;
  message?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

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
  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeEmail = escapeHtml(email);
  const safeRequest = escapeHtml(requestType);
  const safeMessage = escapeHtml(message || "—");

  const { data, error } = await resend.emails.send({
    from: env.fromEmail,
    to: [env.contactToEmail],
    replyTo: email,
    subject: `VAIB Contact — ${requestType} (${name})`,
    html: `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Request:</strong> ${safeRequest}</p>
      <p><strong>Message:</strong></p>
      <p>${safeMessage.replaceAll("\n", "<br />")}</p>
    `,
    text: [
      "New contact form submission",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Request: ${requestType}`,
      "",
      "Message:",
      message || "—",
    ].join("\n"),
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: data?.id });
}
