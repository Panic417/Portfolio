import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();
    // const myEmail = process.env.NEXT_PUBLIC_EMAIL_USERNAME;
    // const password = process.env.NEXT_PUBLIC_EMAIL_PASSWORD;

    const myEmail = 'jezryoung669@gmail.com';
    const password = 'lhcr zufm gapw vkzo';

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

    if (!name || !email || !email) {
      throw new Error('Missing required fields');
    }

    const resp = await transporter.sendMail({
      from: myEmail,
      to: myEmail,
      replyTo: email,
      subject: `${name} wants to get in touch!`,
      html: `
          <p>Name: ${name} </p>
          <p>Email: ${email} </p>
          <p>${message} </p>
          `
    });

    if (resp.accepted.includes(email)) {
      await transporter.sendMail({
        from: myEmail,
        to: email,
        subject: `Contact confirmaton`,
        html: `
            <p>Hi ${name}, thanks for getting in touch! I'll get back to you shortly </p>
            `
      });
    }

    console.log('Email sent: ', resp);

    return NextResponse.json({
      message: 'Success: Email sent',
      status: 200
    });
  } catch (error) {
    console.error('Error sending email: ', error);
    return NextResponse.json({
      message: 'Email unable to send',
      status: 500
    });
  }
}
