import { NextRequest, NextResponse } from "next/server";

interface EnquiryPayload {
  type?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  city?: string;
  product?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!phone && !email) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please provide at least a phone number or email address.",
      },
      { status: 400 }
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a brief message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    // Do NOT pretend messages are stored or delivered when no backend is configured.
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        error:
          "Enquiry delivery backend is not connected yet. Your details passed validation, but no message was stored or sent. Connect ENQUIRY_WEBHOOK_URL (or an email provider) in src/app/api/enquiry/route.ts to enable live delivery.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: "BOSSWELD",
        submittedAt: new Date().toISOString(),
        type: (body.type ?? "general").trim(),
        name,
        company: (body.company ?? "").trim(),
        email,
        phone,
        city: (body.city ?? "").trim(),
        product: (body.product ?? "").trim(),
        message,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not forward your enquiry to the configured endpoint. Please try again later or reach us via phone/WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "A network error occurred while submitting your enquiry. Please try again.",
      },
      { status: 502 }
    );
  }
}
