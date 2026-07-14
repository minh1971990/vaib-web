import { vaibBrand as b } from "@/lib/vaib-brand";

export type ContactEmailData = {
  name: string;
  phone: string;
  email: string;
  request: string;
  message: string;
  attachmentNames?: string[];
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fieldBlock(label: string, value: string) {
  return `
    <tr>
      <td style="padding:0 0 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:rgba(255,255,255,0.03);border:1px solid ${b.border};border-radius:12px;">
          <tr>
            <td style="padding:14px 18px;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${b.textMuted};">
                ${label}
              </p>
              <p style="margin:0;font-size:15px;line-height:1.5;color:${b.text};">
                ${value}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function escapeAttr(value: string) {
  return escapeHtml(value).replaceAll("`", "&#96;");
}

/** Edit this file to change how contact form emails look in your inbox. */
export function buildContactEmailHtml(data: ContactEmailData) {
  const name = escapeHtml(data.name);
  const phone = escapeHtml(data.phone);
  const email = escapeHtml(data.email);
  const request = escapeHtml(data.request);
  const message = escapeHtml(data.message || "No message provided.").replaceAll("\n", "<br />");
  const replyHref = `mailto:${escapeAttr(data.email)}?subject=${encodeURIComponent(`Re: VAIB — ${data.request}`)}`;
  const phoneHref = `tel:${escapeAttr(data.phone.replace(/\s+/g, ""))}`;
  const attachmentNames = data.attachmentNames ?? [];
  const attachmentsHtml =
    attachmentNames.length > 0
      ? fieldBlock(
          "Attachments",
          attachmentNames.map((fileName) => escapeHtml(fileName)).join("<br />"),
        )
      : "";
  const attachmentsBeforeMessage =
    attachmentNames.length > 0
      ? `<tr>
              <td style="padding:0 32px 16px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  ${attachmentsHtml}
                </table>
              </td>
            </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>VAIB — New contact request</title>
  </head>
  <body style="margin:0;padding:0;background-color:${b.black};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${b.black};padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;border:1px solid ${b.border};border-radius:24px;overflow:hidden;background-color:${b.surfaceMid};">
            <tr>
              <td style="padding:32px 32px 24px;background:${b.gradientSurface};border-bottom:1px solid ${b.border};">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <p style="margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${b.cyan};">
                        VAIB
                      </p>
                      <h1 style="margin:0;font-size:26px;line-height:1.25;font-weight:700;color:${b.white};">
                        New contact request
                      </h1>
                      <p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:${b.textMuted};">
                        ${b.tagline}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 32px 8px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="padding:8px 14px;border:1px solid ${b.borderFocus};border-radius:999px;background-color:${b.cyanSoft};">
                      <span style="font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${b.cyan};">
                        ${request}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 32px 8px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  ${fieldBlock("Full name", name)}
                  ${fieldBlock("Phone", `<a href="${phoneHref}" style="color:${b.text};text-decoration:none;">${phone}</a>`)}
                  ${fieldBlock("Email", `<a href="mailto:${escapeAttr(data.email)}" style="color:${b.cyan};text-decoration:none;">${email}</a>`)}
                </table>
              </td>
            </tr>

            ${attachmentsBeforeMessage}

            <tr>
              <td style="padding:0 32px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:rgba(255,255,255,0.03);border:1px solid ${b.border};border-radius:12px;">
                  <tr>
                    <td style="padding:18px 20px;">
                      <p style="margin:0 0 10px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${b.textMuted};">
                        Message
                      </p>
                      <p style="margin:0;font-size:15px;line-height:1.65;color:${b.text};">
                        ${message}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:0 32px 32px;">
                <a href="${replyHref}"
                   style="display:inline-block;padding:14px 24px;border-radius:${b.radiusSm};background:${b.gradientButton};box-shadow:${b.shadowCyan};color:${b.white};font-size:15px;font-weight:700;text-decoration:none;">
                  Reply to ${name}
                </a>
              </td>
            </tr>

            <tr>
              <td style="padding:18px 32px;background-color:rgba(0,0,0,0.35);border-top:1px solid ${b.border};">
                <p style="margin:0;font-size:12px;line-height:1.5;color:${b.textMuted};text-align:center;">
                  Sent from the VAIB contact form · vaib.vn/contact
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildContactEmailText(data: ContactEmailData) {
  const attachments =
    data.attachmentNames && data.attachmentNames.length > 0
      ? ["", "Attachments:", ...data.attachmentNames.map((name) => `- ${name}`)]
      : [];

  return [
    "VAIB — New contact request",
    b.tagline,
    "",
    `Request: ${data.request}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    "",
    "Message:",
    data.message || "No message provided.",
    ...attachments,
    "",
    "—",
    "Sent from vaib.vn/contact",
  ].join("\n");
}
