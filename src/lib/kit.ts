// Kit (ConvertKit) v4 integration. Upserts a subscriber and tags them so
// signups land in Adam's Kit account. Never throws — capture must not block
// the user flow if Kit is down.

const KIT_BASE = "https://api.kit.com/v4";
const DEFAULT_TAG_ID = "21189184"; // "website-newsletter"

type KitResult = { ok: boolean; error?: string };

export async function subscribeToKit(
  email: string,
  opts?: { tagId?: string; fields?: Record<string, string> },
): Promise<KitResult> {
  const apiKey = process.env.KIT_API_KEY;
  if (!apiKey) return { ok: false, error: "kit-not-configured" };

  const tagId = opts?.tagId ?? process.env.KIT_TAG_ID ?? DEFAULT_TAG_ID;
  const headers = {
    "Content-Type": "application/json",
    "X-Kit-Api-Key": apiKey,
  };

  try {
    // 1) Upsert the subscriber (idempotent by email).
    await fetch(`${KIT_BASE}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email_address: email,
        ...(opts?.fields ? { fields: opts.fields } : {}),
      }),
    });

    // 2) Tag them (creates the subscriber too if step 1 missed).
    const res = await fetch(`${KIT_BASE}/tags/${tagId}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email_address: email }),
    });

    if (!res.ok) return { ok: false, error: `kit-${res.status}` };
    return { ok: true };
  } catch {
    return { ok: false, error: "kit-network" };
  }
}
