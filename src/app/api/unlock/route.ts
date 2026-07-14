import { NextResponse, type NextRequest } from "next/server";
import { setUnlocked } from "@/lib/gate";
import { subscribeToKit } from "@/lib/kit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad-json" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "invalid-email" },
      { status: 400 },
    );
  }

  // Subscribe to Kit (ConvertKit). Never blocks the unlock if Kit is down.
  await subscribeToKit(email);

  // Optional generic webhook mirror, if configured.
  const webhook = process.env.EMAIL_CAPTURE_WEBHOOK;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source: "site-gate", at: new Date().toISOString() }),
      });
    } catch {
      // don't block unlock if webhook fails
    }
  }

  await setUnlocked();
  return NextResponse.json({ ok: true });
}
