import { NextResponse } from "next/server";
import {
  buildContactEmailHtml,
  buildContactEmailText,
} from "@/lib/contact-email-template";
import { getResendClient, getResendEnv } from "@/lib/resend";

const MAX_FILES = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB each
const MAX_TOTAL_BYTES = 12 * 1024 * 1024; // 12MB total (Resend limit is 40MB after encoding)

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/zip",
]);

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isAllowedFile(file: File) {
  if (ALLOWED_MIME_TYPES.has(file.type)) {
    return true;
  }

  // Some browsers leave type empty — fall back to extension.
  const name = file.name.toLowerCase();
  return /\.(pdf|jpe?g|png|webp|gif|doc|docx|ppt|pptx|zip)$/.test(name);
}

export async function POST(request: Request) {
  const env = getResendEnv();

  if (!env) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 503 },
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const requestType = String(formData.get("request") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !phone || !email || !requestType) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const rawFiles = formData.getAll("attachments");
  const files = rawFiles.filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (files.length > MAX_FILES) {
    return NextResponse.json(
      { error: `You can attach up to ${MAX_FILES} files.` },
      { status: 400 },
    );
  }

  let totalBytes = 0;
  const attachments: { filename: string; content: Buffer; contentType?: string }[] = [];

  for (const file of files) {
    if (!isAllowedFile(file)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Use PDF, image, Word, PowerPoint, or ZIP.",
        },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: `"${file.name}" is too large. Max size is 5MB per file.` },
        { status: 400 },
      );
    }

    totalBytes += file.size;
    if (totalBytes > MAX_TOTAL_BYTES) {
      return NextResponse.json(
        { error: "Total attachment size is too large. Keep under 12MB." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    attachments.push({
      filename: file.name,
      content: buffer,
      contentType: file.type || undefined,
    });
  }

  const resend = getResendClient();
  const emailData = {
    name,
    phone,
    email,
    request: requestType,
    message,
    attachmentNames: attachments.map((file) => file.filename),
  };

  const { data, error } = await resend.emails.send({
    from: env.fromEmail,
    to: [env.contactToEmail],
    replyTo: email,
    subject: `VAIB Contact — ${requestType} (${name})`,
    html: buildContactEmailHtml(emailData),
    text: buildContactEmailText(emailData),
    attachments: attachments.length > 0 ? attachments : undefined,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: data?.id });
}
