import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { ApiError } from '../utils/ApiError.js';

let transporter;

function getTransporter() {
  const email = env.email;
  const isConfigured =
    email.provider === 'nodemailer' &&
    email.smtpHost &&
    email.smtpUser &&
    email.smtpPassword &&
    email.notificationEmail;

  if (!isConfigured) {
    throw new ApiError(
      503,
      'Email delivery is not configured yet. Please email me directly instead.'
    );
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: email.smtpHost,
      port: email.smtpPort,
      secure: email.smtpPort === 465,
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 30_000,
      auth: {
        user: email.smtpUser,
        pass: email.smtpPassword,
      },
    });
  }

  return transporter;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const replacements = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return replacements[character];
  });
}

export async function sendContactMessage({ name, email, subject, message }) {
  const emailConfig = env.email;
  const plainMessage = message.replace(/\r\n/g, '\n');
  const htmlMessage = escapeHtml(plainMessage).replace(/\n/g, '<br>');

  try {
    await getTransporter().sendMail({
      from: {
        name: 'Safwan Ahmad Portfolio',
        address: emailConfig.smtpUser,
      },
      to: emailConfig.notificationEmail,
      replyTo: { name, address: email },
      subject: `Portfolio inquiry: ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        '',
        plainMessage,
      ].join('\n'),
      html: `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p>${htmlMessage}</p>
      `,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    logger.error({ err: error }, 'Contact email delivery failed');
    throw new ApiError(
      502,
      'Your message could not be sent right now. Please email me directly instead.'
    );
  }
}

export default { sendContactMessage };
