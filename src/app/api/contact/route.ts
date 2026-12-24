import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_BYTES = 24_000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 3;
const attempts = new Map<string, { count: number; expires: number }>();
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const error = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });

// A lightweight per-instance throttle. A gateway/WAF limit can complement this
// when deploying on multiple serverless instances.
function allowRequest(key: string) {
  const now = Date.now();
  for (const [id, limit] of attempts) if (limit.expires <= now) attempts.delete(id);
  const current = attempts.get(key);
  if (current) {
    if (current.count >= MAX_REQUESTS) return false;
    current.count++;
  } else {
    if (attempts.size >= 5000) return false;
    attempts.set(key, { count: 1, expires: now + WINDOW_MS });
  }
  return true;
}

async function readLimitedJson(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > MAX_BYTES) throw new Error("too_large");
  if (!request.body) throw new Error("invalid_body");
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await reader.cancel();
        throw new Error("too_large");
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return JSON.parse(text);
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return error("Invalid request.", 415);
  }
  // Reject cross-site browser submissions; direct non-browser requests still
  // need to pass validation and throttling.
  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url).origin;
  // Next can normalize request.url to localhost behind a proxy, so compare
  // the browser's Origin host with the original HTTP Host as well.
  if (origin && origin !== requestOrigin) {
    try {
      const originUrl = new URL(origin);
      const host = request.headers.get("host");
      if (!["http:", "https:"].includes(originUrl.protocol) || originUrl.host !== host) {
        return error("Invalid request origin.", 403);
      }
    } catch {
      return error("Invalid request origin.", 403);
    }
  }
  if (request.headers.get("sec-fetch-site") === "cross-site") return error("Invalid request origin.", 403);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "m.ahsan.ar.official@gmail.com";
  if (!apiKey || !from) return error("The message service is not configured yet. Please use the listed email address.", 503);

  let raw: unknown;
  try {
    raw = await readLimitedJson(request);
  } catch (err) {
    return error("Invalid or oversized message.", err instanceof Error && err.message === "too_large" ? 413 : 400);
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return error("Invalid request.", 400);
  const body = raw as Record<string, unknown>;
  if (typeof body.website === "string" && body.website.trim()) return error("Unable to submit this message.", 400);
  const read = (key: string) => typeof body[key] === "string" ? body[key].trim() : "";
  const name = read("name"), email = read("email"), subject = read("subject"), message = read("message");
  if (!name || name.length > 100 || /[\r\n]/.test(name) ||
      !emailPattern.test(email) || email.length > 254 ||
      !subject || subject.length > 150 || /[\r\n]/.test(subject) ||
      !message || message.length > 3000) {
    return error("Please check your name, email, subject and message.", 400);
  }
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (!allowRequest(ip)) return error("Too many messages. Please wait a minute and try again.", 429);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio inquiry] ${subject}`,
        text: `New inquiry from ahsan.theuntolds.dev\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });
    const result: unknown = await response.json().catch(() => null);
    if (!response.ok || !result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string") {
      console.error("Portfolio contact email rejected", response.status);
      return error("Your message could not be sent right now. Please try again or use the listed email address.", 502);
    }
    return NextResponse.json({ ok: true, message: "Your inquiry has been sent. Thank you for reaching out!" });
  } catch {
    console.error("Portfolio contact email service unavailable");
    return error("Your message could not be sent right now. Please try again or use the listed email address.", 502);
  }
}
