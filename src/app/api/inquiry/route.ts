import { NextRequest, NextResponse } from "next/server";

// This endpoint receives per-product inquiry submissions.
// See src/app/api/quote/route.ts for notes on wiring up email/CRM delivery.
export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    if (!data.name || !data.phone || !data.product) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    console.log("Product inquiry:", data);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
