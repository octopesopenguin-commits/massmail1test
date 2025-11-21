import nodemailer from 'nodemailer';

/**
 * Configure Brevo SMTP transport
 */
const transporter = nodemailer.createTransport({
  host: 'smtp-relay.brevo.com',
  port: 587,
  secure: false, // TLS is used automatically on port 587
  auth: {
    user: '9c2946001@smtp-brevo.com',
    pass: '1ZyhgCTqsHBR0JFk',
  },
});

/**
 * Sends a single email using Brevo SMTP.
 * @param to - The recipient's email address.
 * @param subject - The email subject.
 * @param body - The email body.
 */
const sendSingleEmail = async (to: string, subject: string, body: string): Promise<void> => {
  const msg = {
    from: 'octobarnacles@gmail.com', // verified sender in Brevo
    to,
    subject,
    text: body,
  };

  try {
    await transporter.sendMail(msg);
    console.log(`SENT: Email to ${to}`);
  } catch (error) {
    console.error(`ERROR sending to ${to}:`, error);
  }
};

/**
 * Sends emails to a list of recipients and provides progress updates.
 * @param emails - An array of email addresses.
 * @param subject - The email subject.
 * @param body - The email body.
 * @param onProgress - A callback function to report progress.
 */
export const sendMassEmail = async (
  emails: string[],
  subject: string,
  body: string,
  onProgress: (sentCount: number) => void
): Promise<void> => {
  let sentCount = 0;
  for (const email of emails) {
    await sendSingleEmail(email, subject, body);
    sentCount++;
    onProgress(sentCount);
  }
};

