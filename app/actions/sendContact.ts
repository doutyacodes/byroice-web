"use server";

import {
  createSmtpTransporter,
  escapeHtml,
  getSmtpFrom,
  sanitizeHeader,
} from "@/lib/mailer";

export interface ContactSubmission {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface ContactActionResult {
  success: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates a contact form submission and sends an enquiry email to contact@byroice.com. */
export async function sendContact(data: ContactSubmission): Promise<ContactActionResult> {
  const firstName = sanitizeHeader(data.firstName);
  const lastName = sanitizeHeader(data.lastName);
  const email = sanitizeHeader(data.email);
  const message = data.message.trim();

  if (!firstName || !lastName || !email || !message) {
    return { success: false, error: "Please fill in all required fields." };
  }

  if (!EMAIL_RE.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const fullName = `${firstName} ${lastName}`;
  const recipient = process.env.CONTACT_EMAIL || "contact@byroice.com";

  try {
    const transporter = createSmtpTransporter();
    await transporter.sendMail({
      from: getSmtpFrom(),
      to: recipient,
      replyTo: email,
      subject: `Contact Enquiry: ${fullName}`,
      text: [
        "New contact enquiry submitted on byroice.com.",
        "",
        `Name: ${fullName}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <h2>New Contact Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <br/>
        <h3>Message:</h3>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send contact enquiry email:", error);
    return {
      success: false,
      error: "Unable to send your message right now. Please try again later.",
    };
  }
}
