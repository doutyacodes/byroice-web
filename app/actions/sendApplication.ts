"use server";

import {
  createSmtpTransporter,
  escapeHtml,
  getSmtpFrom,
  sanitizeHeader,
} from "@/lib/mailer";

interface ApplicationData {
  name: string;
  email: string;
  link: string;
  message: string;
  jobTitle: string;
  companyName: string;
}

export async function sendApplication(data: ApplicationData) {
  const safeName = sanitizeHeader(data.name);
  const safeEmail = sanitizeHeader(data.email);
  const safeJobTitle = sanitizeHeader(data.jobTitle);
  const safeCompany = sanitizeHeader(data.companyName);
  const safeLink = data.link.trim();

  try {
    const transporter = createSmtpTransporter();

    const mailOptions = {
      from: getSmtpFrom(),
      to: process.env.JOB_APPLICATION_EMAIL || "careers@byroice.com",
      replyTo: safeEmail,
      subject: `New Application: ${safeJobTitle} at ${safeCompany}`,
      text: `
You have received a new application for the ${safeJobTitle} position at ${safeCompany}.

Name: ${safeName}
Email: ${safeEmail}
LinkedIn/Portfolio: ${safeLink || "Not provided"}

Message:
${data.message}
      `,
      html: `
        <h2>New Application: ${escapeHtml(safeJobTitle)} at ${escapeHtml(safeCompany)}</h2>
        <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
        <p><strong>LinkedIn/Portfolio:</strong> ${safeLink ? `<a href="${escapeHtml(safeLink)}">${escapeHtml(safeLink)}</a>` : "Not provided"}</p>
        <br/>
        <h3>Message/Intro:</h3>
        <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: " + info.response);

    return { success: true };
  } catch (error) {
    console.error("Failed to send application email:", error);
    return { success: false, error: "Failed to send application. Please try again later." };
  }
}
