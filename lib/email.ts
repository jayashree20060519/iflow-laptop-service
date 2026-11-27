import nodemailer from "nodemailer";

type NotificationDetails = {
  subject: string;
  heading: string;
  fields: Array<{ label: string; value: string | number }>;
  replyTo?: string | null;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function sendAdminNotification(
  details: NotificationDetails
): Promise<boolean> {
  try {
    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD;
    const adminEmail = process.env.ADMIN_EMAIL;
    const secondAdminEmail = process.env.SECOND_ADMIN_EMAIL;

    if (!gmailUser || !gmailPassword || !adminEmail || !secondAdminEmail) {
      console.error("Admin notification email configuration is incomplete.");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser.trim(),
        pass: gmailPassword.replace(/\s/g, ""),
      },
    });

    const rows = details.fields
      .map(
        ({ label, value }) =>
          `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(String(value || "Not provided"))}</p>`
      )
      .join("");

    const emailHtml = `
      <div style="font-family:Arial,sans-serif;color:#26382B;max-width:650px;margin:auto;padding:20px;">
        <div style="background:#80C41C;padding:20px;border-radius:12px 12px 0 0;">
          <h2 style="color:white;margin:0;">iFLOW Systems</h2>
          <p style="color:white;margin:6px 0 0;">${escapeHtml(details.heading)}</p>
        </div>
        <div style="border:1px solid #E1E8DC;padding:22px;border-radius:0 0 12px 12px;">
          ${rows}
          <hr style="border:none;border-top:1px solid #E1E8DC;margin:20px 0;">
          <p style="font-size:13px;color:#788174;">
            Automated notification from the iFLOW Systems website.
          </p>
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"iFLOW Systems Website" <${gmailUser.trim()}>`,
      to: [adminEmail.trim(), secondAdminEmail.trim()],
      replyTo: details.replyTo?.trim() || undefined,
      subject: details.subject,
      html: emailHtml,
    });

    console.log("Admin notification sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Admin notification failed:", error);
    return false;
  }
}
