import { NextResponse } from "next/server";

/**
 * Mocked submission endpoint for the private-viewing form.
 * No database, no environment variables — safe on Vercel's free tier.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const f = (body ?? {}) as Record<string, unknown>;
  const name = typeof f.name === "string" ? f.name.trim() : "";
  const email = typeof f.email === "string" ? f.email.trim() : "";
  const date = typeof f.date === "string" ? f.date : "";
  const time = typeof f.time === "string" ? f.time : "";

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "A name is required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (!date || !time) {
    return NextResponse.json({ error: "A date and time are required." }, { status: 400 });
  }

  // Deterministic-looking reference, derived from the payload.
  const seed = `${name}${email}${date}${time}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const reference = `AE-V${String(hash % 9000 + 1000)}`;

  // Simulated processing latency so the loading state is visible.
  await new Promise((r) => setTimeout(r, 900));

  return NextResponse.json({
    ok: true,
    reference,
    receivedAt: new Date().toISOString(),
    message: `Viewing request logged for ${name} on ${date} at ${time}.`,
  });
}
