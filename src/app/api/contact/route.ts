import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot field check to silently ignore automated bot submissions
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: 'Message received.',
      });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2 || name.length > 100) {
      fieldErrors.name = 'Please enter your name (2–100 characters).';
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (message.length < 10 || message.length > 2000) {
      fieldErrors.message = 'Please enter a message (10–2000 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Please check the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // TODO: Insert Formspree endpoint (e.g., process.env.FORMSPREE_ENDPOINT)
    // or SMTP/Resend transport using environment variables before production email delivery.
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    if (formspreeEndpoint) {
      const forwardRes = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Unable to deliver message at the moment. Please email directly.',
          },
          { status: 502 }
        );
      }
    } else {
      console.info('[Contact Form Submission]', {
        name,
        email,
        messageLength: message.length,
        receivedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      message: 'Thanks for reaching out! Your message has been received.',
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Invalid request payload.',
      },
      { status: 400 }
    );
  }
}
