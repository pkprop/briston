import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

type ResponseData = {
  success?: boolean;
  message?: string;
  error?: string;
};

const resend = new Resend('re_PzSTw5AX_6PZif7yFmFYgUFmws6G7umGr');

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, phone, email, subject, message } = req.body;

  if (!name || !phone || !email) {
    return res.status(400).json({ message: 'Name, phone, and email are required' });
  }

  try {
    await resend.emails.send({
      from: 'Briston Website <onboarding@resend.dev>',
      to: 'pkpropxpo@gmail.com',
      subject: `New Contact Form: ${subject || 'Briston Website Enquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="background: #c4a676; color: white; padding: 20px; margin: 0;">New Enquiry from Briston Website</h2>
          <div style="padding: 20px; border: 1px solid #ddd;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Name</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Subject</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${subject || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold;">Message</td>
                <td style="padding: 10px;">${message || 'N/A'}</td>
              </tr>
            </table>
          </div>
          <p style="background: #f5f5f5; padding: 10px; font-size: 12px; color: #666;">
            Sent from Briston Website Contact Form
          </p>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}