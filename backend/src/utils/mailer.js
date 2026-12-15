// mailer.js — transactional email for the Blood Donation Management System.
// Sends the email-verification link on registration. Uses SMTP from env
// (nodemailer). When SMTP is not configured, writes the link to the server
// log and includes a hint in the API response (dev-mode convenience, keeps
// the signup flow usable on a fresh local setup before SMTP is configured).

const nodemailer = require('nodemailer');

const FROM = process.env.MAIL_FROM || 'no-reply@blooddonation.local';
const APP_URL = process.env.APP_URL || `http://localhost:${process.env.PORT || 5000}`;

let transporter = null;
let transportReady = null;

/** Lazily build the transporter once; returns null when SMTP is unconfigured. */
function getTransporter() {
  if (transportReady !== null) return transportReady;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_PORT) {
    transportReady = null;
    return null;
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === 'true' || Number(SMTP_PORT) === 465,
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    tls: { rejectUnauthorized: process.env.SMTP_REJECT_UNAUTHORIZED !== 'false' }
  });

  transportReady = transporter;
  return transporter;
}

/**
 * Send the verification link, or log it when SMTP is not configured.
 * @returns {{sent: boolean, url: string}}
 */
async function sendVerificationEmail(email, token) {
  const url = `${APP_URL}/api/v1/auth/verify/${token}`;
  const tr = getTransporter();

  if (!tr) {
    // No SMTP configured: log the link so a developer can complete the flow.
    console.log(`[mailer] SMTP not configured — verification link for ${email}:\n  ${url}`);
    return { sent: false, url };
  }

  const html = `<p>Welcome to the Blood Donation Management System!</p>
<p>Please confirm your email address to activate your account:</p>
<p><a href="${url}">Verify my email</a></p>
<p>If you did not create this account, you can ignore this message.</p>`;

  try {
    await tr.sendMail({
      from: FROM,
      to: email,
      subject: 'Verify your email — Blood Donation Management System',
      html
    });
    return { sent: true, url };
  } catch (err) {
    // Sending must never break registration; log and let the user retry via resend.
    console.error('[mailer] send failed:', err.message);
    return { sent: false, url };
  }
}

module.exports = { sendVerificationEmail };