import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, service, message } = body;

    if (!name || !phone || !service || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Skip sending email if API key is not configured (e.g. local dev)
    if (!process.env.RESEND_API_KEY) {
      console.log('Skipping email send because RESEND_API_KEY is not set. Simulating success.');
      return NextResponse.json({ success: true, dummy: true }, { status: 200 });
    }

    const { data, error } = await resend.emails.send({
      from: 'Jago Towing <onboarding@resend.dev>',
      to: ['info@jagotowing.com'],
      subject: `New Contact Request from ${name} - ${service}`,
      html: `
        <h2>New Contact Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
