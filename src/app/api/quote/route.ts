import { NextRequest, NextResponse } from "next/server";

// This endpoint receives "Request a Quote" submissions.
// Wire it up to email/CRM by adding your provider call where noted below
// (e.g. Resend, SendGrid, a Google Sheet via webhook, or your CRM's API).
export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    if (!data.name || !data.phone || !data.product) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // TODO: send email / push to CRM, e.g.:
    // await resend.emails.send({
    //   from: "quotes@luxmohub.com",
    //   to: "luxmohub@gmail.com",
    //   subject: `New quote request: ${data.product}`,
    //   text: JSON.stringify(data, null, 2),
    // });

    console.log("Quote request:", data);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
