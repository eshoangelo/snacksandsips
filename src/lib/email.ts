import { Resend } from "resend";

export const EMAIL_FROM = "Snacks & Sips <snacksnsips@ironcloudsolution.com>";
export const ADMIN_EMAIL = "snacksnsipsmi@gmail.com";

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type EmailRow = { label: string; value: string };

/** A button under the rows, e.g. a link for the owner to act on. */
export type EmailAction = { label: string; href: string; note?: string };

/**
 * Branded admin notification email. Row values are plain text: they are
 * escaped here (and line breaks kept), so callers pass user input as-is.
 */
export function renderBrandedEmail(heading: string, rows: EmailRow[], action?: EmailAction) {
  const actionHtml = action
    ? `
                <tr>
                  <td align="center" style="padding:0 40px 40px;">
                    <a href="${escapeHtml(action.href)}" style="display:inline-block;background-color:#c9a84c;color:#111111;font-family:Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;text-decoration:none;padding:16px 32px;">${escapeHtml(action.label)}</a>${
                      action.note
                        ? `
                    <p style="margin:16px 0 0;font-family:Arial,sans-serif;font-size:12px;color:#888888;line-height:1.6;">${escapeHtml(action.note)}</p>`
                        : ""
                    }
                  </td>
                </tr>`
    : "";

  const rowsHtml = rows
    .map(
      (row, i) => `
                      <tr>
                        <td style="padding:14px 0;${i < rows.length - 1 ? "border-bottom:1px solid #2a2a2a;" : ""}">
                          <p style="margin:0 0 4px;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.2em;color:#c9a84c;text-transform:uppercase;">${escapeHtml(row.label)}</p>
                          <p style="margin:0;font-family:Georgia,serif;font-size:16px;color:#f5f0e8;line-height:1.7;">${escapeHtml(row.value).replace(/\r?\n/g, "<br />")}</p>
                        </td>
                      </tr>`
    )
    .join("");

  return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:0;background-color:#111111;font-family:Georgia,serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#111111;padding:40px 20px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#1a1a1a;border:1px solid #2a2a2a;">
                <tr>
                  <td align="center" style="padding:48px 40px 36px;">
                    <p style="margin:0 0 6px;font-family:Georgia,serif;font-size:11px;letter-spacing:0.35em;color:#c9a84c;text-transform:uppercase;">Catering &amp; Events</p>
                    <h1 style="margin:0;font-family:Georgia,serif;font-size:28px;font-weight:600;letter-spacing:0.25em;color:#c9a84c;text-transform:uppercase;line-height:1.2;">SNACKS &amp; SIPS</h1>
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                      <tr>
                        <td style="height:1px;background:linear-gradient(to right,transparent,#c9a84c,transparent);"></td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:0 40px 36px;">
                    <h2 style="margin:0;font-family:Georgia,serif;font-size:13px;font-weight:400;letter-spacing:0.3em;color:#f5f0e8;text-transform:uppercase;">${escapeHtml(heading)}</h2>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 40px 40px;">
                    <table width="100%" cellpadding="0" cellspacing="0">${rowsHtml}
                    </table>
                  </td>
                </tr>${actionHtml}
                <tr>
                  <td style="padding:0 40px 40px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="height:1px;background:linear-gradient(to right,transparent,#c9a84c,transparent);"></td>
                      </tr>
                    </table>
                    <p style="margin:24px 0 0;text-align:center;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.2em;color:#555555;text-transform:uppercase;">Snacks &amp; Sips &mdash; Catering &amp; Events</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
}

/**
 * Emails the owner. On a local computer without RESEND_API_KEY, the email is
 * saved to .data/emails/ instead of sent, so forms can be tried out.
 */
export async function sendAdminEmail(message: {
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ error: unknown }> {
  const key = process.env.RESEND_API_KEY;
  if (!key && !process.env.VERCEL) {
    const { mkdir, writeFile } = await import("node:fs/promises");
    const dir = `${process.cwd()}/.data/emails`;
    await mkdir(dir, { recursive: true });
    const file = `${dir}/${new Date().toISOString().replace(/[:.]/g, "-")}.html`;
    await writeFile(file, message.html);
    console.log(`[local] "${message.subject}" not sent (no RESEND_API_KEY). Saved to ${file}`);
    return { error: null };
  }
  const { error } = await new Resend(key).emails.send({
    from: EMAIL_FROM,
    to: ADMIN_EMAIL,
    subject: message.subject,
    html: message.html,
    ...(message.replyTo ? { replyTo: message.replyTo } : {}),
  });
  return { error };
}
