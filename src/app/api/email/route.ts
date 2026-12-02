import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export async function POST(req: NextRequest) {
  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });
  }

  const { name, email, message } = body;
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
  }

  // Server-only credentials. The NEXT_PUBLIC_ fallbacks keep the form working until the old
  // variables are removed from Vercel; delete them (and these fallbacks) once that's done.
  const myEmail = process.env.EMAIL_USERNAME ?? process.env.NEXT_PUBLIC_EMAIL_USERNAME;
  const password = process.env.EMAIL_PASSWORD ?? process.env.NEXT_PUBLIC_EMAIL_PASSWORD;

  if (!myEmail || !password) {
    console.error('Email credentials are not configured (EMAIL_USERNAME / EMAIL_PASSWORD).');
    return NextResponse.json({ message: 'Email unable to send' }, { status: 500 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: myEmail,
        pass: password
      }
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: myEmail,
      to: myEmail,
      replyTo: email,
      subject: `${name} wants to get in touch!`,
      html: `
          <p>Name: ${safeName}</p>
          <p>Email: ${safeEmail}</p>
          <p>${safeMessage}</p>
          `
    });

    return NextResponse.json({ message: 'Success: Email sent' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email: ', error);
    return NextResponse.json({ message: 'Email unable to send' }, { status: 500 });
  }
}
