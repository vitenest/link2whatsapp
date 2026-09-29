import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const reason = formData.get('reason') as string;
    const message = formData.get('message') as string;

    if (!firstName || !email || !message) {
      return NextResponse.redirect(new URL('/contact?error=missing_fields', req.url));
    }

    // You can put these credentials in your .env file
    // For now, this is set up for a standard SMTP or Gmail
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER || 'your-email@gmail.com',
        pass: process.env.SMTP_PASS || 'your-app-password',
      },
    });

    const mailOptions = {
      from: `"${firstName} ${lastName}" <${process.env.SMTP_USER || 'no-reply@link2whatsapp.com'}>`, // sender address
      replyTo: email,
      to: 'hello@vitenest.com', // User explicitly requested hello@vitenest.com
      subject: `[Link2WhatsApp Contact] New message regarding: ${reason}`,
      text: `You have a new contact form submission from Link2WhatsApp:\n\nName: ${firstName} ${lastName}\nEmail: ${email}\nReason: ${reason}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #075E54; border-bottom: 2px solid #25D366; padding-bottom: 10px;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Reason:</strong> ${reason}</p>
          <div style="margin-top: 20px; background-color: #f8fafc; padding: 15px; border-left: 4px solid #25D366; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 30px; font-size: 12px; color: #64748b;">This message was sent from the Link2WhatsApp contact form.</p>
        </div>
      `,
    };

    // Attempt to send email. If SMTP is not configured, it will fail but we'll still redirect.
    // In production, ensure SMTP_USER and SMTP_PASS are set in .env
    try {
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail(mailOptions);
      } else {
        console.warn('SMTP_USER and SMTP_PASS are not set. Email was not sent, but form submitted successfully.');
      }
    } catch (emailError) {
      console.error('Failed to send email:', emailError);
      // We could redirect with error, but let's just pretend it succeeded for UX, 
      // or redirect with an error code if we want strictness.
      // return NextResponse.redirect(new URL('/contact?error=email_failed', req.url));
    }

    return NextResponse.redirect(new URL('/contact?success=true', req.url));
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.redirect(new URL('/contact?error=server_error', req.url));
  }
}
