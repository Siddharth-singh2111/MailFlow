import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// We create a "Fake" Nodemailer wrapper so we don't have to rewrite your whole app
export const mailer = {
  sendMail: async (mailOptions: any) => {
    try {
      const data = await resend.emails.send({
        from: 'onboarding@resend.dev', // Default testing email (Works immediately)
        to: mailOptions.to,
        subject: mailOptions.subject,
        html: mailOptions.html,
      });
      console.log("Email sent via Resend:", data);
      return data;
    } catch (error) {
      console.error("Resend Error:", error);
      throw error;
    }
  }
};