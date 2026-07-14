export type ContactEmailData = {
  name: string;
  phone: string;
  email: string;
  request: string;
  message: string;
  attachmentNames?: string[];
};

/** Content ID used for the inline VAIB logo attachment. */
export const CONTACT_EMAIL_LOGO_CID = "vaib-logo";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(value: string) {
  return escapeHtml(value).replaceAll("`", "&#96;");
}

function row(label: string, value: string, isLast = false) {
  const border = isLast ? "none" : "1px solid #e8ecee";
  return `
    <tr>
      <td style="padding:14px 0;border-bottom:${border};width:120px;vertical-align:top;font-size:13px;font-weight:600;color:#6b7780;">
        ${label}
      </td>
      <td style="padding:14px 0 14px 16px;border-bottom:${border};vertical-align:top;font-size:15px;line-height:1.5;color:#111827;">
        ${value}
      </td>
    </tr>
  `;
}

/** Edit this file to change how contact form emails look in your inbox. */
export function buildContactEmailHtml(data: ContactEmailData) {
  const name = escapeHtml(data.name);
  const phone = escapeHtml(data.phone);
  const email = escapeHtml(data.email);
  const request = escapeHtml(data.request);
  const message = escapeHtml(data.message || "—").replaceAll("\n", "<br />");
  const replyHref = `mailto:${escapeAttr(data.email)}?subject=${encodeURIComponent(`Re: ${data.request} — ${data.name}`)}`;
  const phoneHref = `tel:${escapeAttr(data.phone.replace(/\s+/g, ""))}`;
  const attachmentNames = data.attachmentNames ?? [];

  const detailRows: Array<{ label: string; value: string }> = [
    { label: "Request", value: `<strong style="color:#0f766e;">${request}</strong>` },
    { label: "Name", value: name },
    {
      label: "Phone",
      value: `<a href="${phoneHref}" style="color:#111827;text-decoration:none;">${phone}</a>`,
    },
    {
      label: "Email",
      value: `<a href="mailto:${escapeAttr(data.email)}" style="color:#0f766e;text-decoration:none;">${email}</a>`,
    },
  ];

  if (attachmentNames.length > 0) {
    detailRows.push({
      label: "Files",
      value: attachmentNames.map((fileName) => escapeHtml(fileName)).join("<br />"),
    });
  }

  if (data.message.trim()) {
    detailRows.push({ label: "Message", value: message });
  }

  const rows = detailRows
    .map((item, index) => row(item.label, item.value, index === detailRows.length - 1))
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>New inquiry — VAIB</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f6f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f6f7;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #e5e9eb;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 20px;border-bottom:1px solid #e8ecee;">
                <img
                  src="cid:${CONTACT_EMAIL_LOGO_CID}"
                  alt="VAIB"
                  width="120"
                  height="48"
                  style="display:block;width:120px;height:auto;border:0;outline:none;text-decoration:none;"
                />
                <h1 style="margin:20px 0 6px;font-size:20px;line-height:1.3;font-weight:700;color:#111827;">
                  New website inquiry
                </h1>
                <p style="margin:0;font-size:14px;line-height:1.5;color:#6b7780;">
                  Someone submitted the contact form. Details below.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 32px 8px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  ${rows}
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:20px 32px 32px;">
                <a href="${replyHref}"
                   style="display:inline-block;padding:12px 20px;border-radius:8px;background-color:#0f766e;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">
                  Reply to ${name}
                </a>
              </td>
            </tr>
          </table>

          <p style="margin:16px 0 0;font-size:12px;line-height:1.5;color:#8a959e;text-align:center;">
            Sent automatically from the VAIB contact form
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildContactEmailText(data: ContactEmailData) {
  const attachments =
    data.attachmentNames && data.attachmentNames.length > 0
      ? ["", "Files:", ...data.attachmentNames.map((name) => `- ${name}`)]
      : [];

  return [
    "VAIB — New website inquiry",
    "",
    `Request: ${data.request}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    "",
    "Message:",
    data.message || "—",
    ...attachments,
  ].join("\n");
}

/** Confirmation email sent to the person who submitted the form. */
export function buildConfirmationEmailHtml(data: ContactEmailData) {
  const name = escapeHtml(data.name);
  const request = escapeHtml(data.request);
  const message = escapeHtml(data.message || "—").replaceAll("\n", "<br />");
  const attachmentNames = data.attachmentNames ?? [];

  const detailRows: Array<{ label: string; value: string }> = [
    { label: "Request", value: `<strong style="color:#0f766e;">${request}</strong>` },
  ];

  if (data.message.trim()) {
    detailRows.push({ label: "Your note", value: message });
  }

  if (attachmentNames.length > 0) {
    detailRows.push({
      label: "Files sent",
      value: attachmentNames.map((fileName) => escapeHtml(fileName)).join("<br />"),
    });
  }

  const rows = detailRows
    .map((item, index) => row(item.label, item.value, index === detailRows.length - 1))
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>We received your message — VAIB</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f6f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f6f7;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #e5e9eb;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 20px;border-bottom:1px solid #e8ecee;">
                <img
                  src="cid:${CONTACT_EMAIL_LOGO_CID}"
                  alt="VAIB"
                  width="120"
                  height="48"
                  style="display:block;width:120px;height:auto;border:0;outline:none;text-decoration:none;"
                />
                <h1 style="margin:20px 0 6px;font-size:20px;line-height:1.3;font-weight:700;color:#111827;">
                  Thanks, ${name}
                </h1>
                <p style="margin:0;font-size:14px;line-height:1.5;color:#6b7780;">
                  We received your message and will get back to you soon.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 32px 8px;">
                <p style="margin:16px 0 4px;font-size:13px;font-weight:600;color:#6b7780;">
                  Summary of your request
                </p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  ${rows}
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 32px 28px;">
                <p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:#6b7780;">
                  If you need to add anything, reply to this email and our team will follow up.
                </p>
              </td>
            </tr>
          </table>

          <p style="margin:16px 0 0;font-size:12px;line-height:1.5;color:#8a959e;text-align:center;">
            VAIB · We Craft Visuals. We Own The Facility.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildConfirmationEmailText(data: ContactEmailData) {
  const attachments =
    data.attachmentNames && data.attachmentNames.length > 0
      ? ["", "Files sent:", ...data.attachmentNames.map((name) => `- ${name}`)]
      : [];

  return [
    `Thanks, ${data.name}`,
    "",
    "We received your message and will get back to you soon.",
    "",
    `Request: ${data.request}`,
    "",
    "Your note:",
    data.message || "—",
    ...attachments,
    "",
    "If you need to add anything, reply to this email.",
    "",
    "VAIB — We Craft Visuals. We Own The Facility.",
  ].join("\n");
}
