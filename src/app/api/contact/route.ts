import { NextResponse } from "next/server";
import { addDoc, collection, serverTimestamp } from "firebase/firestore/lite";
import { CONTACT } from "@/data/site";
import { getServerDb } from "@/lib/firebase";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024;

export async function POST(req: Request) {
  try {
    const origin = req.headers.get("origin");
    const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(",")[0].trim();
    if (origin && host) {
      try {
        if (new URL(origin).host !== host) {
          return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
      }
    }

    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ ok: false, error: "Content-Type must be application/json." }, { status: 415 });
    }

    const rawText = await req.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request payload too large." }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
    }

    const name = typeof body.name === "string" ? body.name.replace(/[\x00-\x1F\x7F]/g, "").trim() : "";
    const email = typeof body.email === "string" ? body.email.replace(/[\x00-\x1F\x7F]/g, "").trim() : "";
    const timeline = typeof body.timeline === "string" ? body.timeline.trim() : "";
    const message = typeof body.message === "string" ? body.message.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "").trim() : "";
    const rawScopes = Array.isArray(body.scopes) ? body.scopes : [];
    const scopes = rawScopes
      .filter((s): s is string => typeof s === "string")
      .map((s) => s.trim())
      .filter((s) => (CONTACT.scopes as readonly string[]).includes(s))
      .slice(0, CONTACT.scopes.length);

    if (!name || name.length > 100) {
      return NextResponse.json({ ok: false, error: "Please enter a valid name (max 100 characters)." }, { status: 400 });
    }
    if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!(CONTACT.timelines as readonly string[]).includes(timeline)) {
      return NextResponse.json({ ok: false, error: "Please choose a valid project timeline." }, { status: 400 });
    }
    if (!scopes.length) {
      return NextResponse.json({ ok: false, error: "Please select at least one project scope." }, { status: 400 });
    }
    if (!message || message.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "Please enter project details (max 2000 characters)." },
        { status: 400 }
      );
    }

    const db = getServerDb();
    const docRef = await addDoc(collection(db, "inquiries"), {
      name,
      email,
      scopes,
      timeline,
      message,
      source: "portfolio-contact",
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ ok: true, id: docRef.id }, { status: 201 });
  } catch (err) {
    const code = (err as { code?: string })?.code ?? "unknown";
    const detail = err instanceof Error ? err.message : "Unexpected error";
    console.error("[/api/contact] Firestore write error:", code, detail);
    return NextResponse.json(
      { ok: false, error: "Unable to save inquiry right now. Please try again or email directly." },
      { status: 500 }
    );
  }
}
