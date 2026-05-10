import { NextResponse, type NextRequest } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ApplyPayload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
};

export async function POST(request: NextRequest) {
  let body: ApplyPayload;
  try {
    body = (await request.json()) as ApplyPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "bad-json" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json(
      { ok: false, error: "missing-fields" },
      { status: 400 },
    );
  }

  const webhook = process.env.APPLY_WEBHOOK ?? process.env.EMAIL_CAPTURE_WEBHOOK;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: "work-with-me",
          at: new Date().toISOString(),
          name,
          email,
          company: body.company ?? "",
          service: body.service ?? "",
          budget: body.budget ?? "",
          message,
        }),
      });
    } catch {
      // swallow; user still gets confirmation
    }
  }

  return NextResponse.json({ ok: true });
}
