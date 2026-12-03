import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in all fields.' },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USER || 'hanifabuba6@gmail.com';
    const emailPass = process.env.EMAIL_PASS;

    const escapeHtml = (str: string) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    // Create a transporter using SMTP
    // Standard configuration for Gmail or other providers
    const transporter = nodemailer.createTransport({
      service: 'gmail', // You can change this to your email provider
      auth: {
        user: emailUser, // Add to .env.local / Netlify env vars
        pass: emailPass || 'your-app-password', // Add to .env.local / Netlify env vars
      },
    });

    // Email options
    const mailOptions = {
      from: `Portfolio Contact Form <${emailUser}>`,
      to: emailUser, // Sending the email to yourself
      replyTo: email,
      subject: `New Message From ${name} (Portfolio)`,
      text: `You have received a new message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6;">
          <h2 style="color: #8b5cf6;">New Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <div style="margin-top: 20px; padding: 15px; background: #f9f9f9; border-left: 4px solid #8b5cf6; border-radius: 4px;">
            <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
          </div>
          <p style="margin-top: 20px; font-size: 12px; color: #888;">This email was sent from your portfolio contact form.</p>
        </div>
      `,
    };

    // Send the email
    // For portfolio demonstration purposes before env setup, return "success" if credentials are not configured
    if (!process.env.EMAIL_USER || !emailPass) {
      console.log('Would have sent email with options:', mailOptions);
      return NextResponse.json({ message: 'Email sent successfully (Simulated - Configure EMAIL_USER & EMAIL_PASS for real delivery)' }, { status: 200 });
    }

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}
