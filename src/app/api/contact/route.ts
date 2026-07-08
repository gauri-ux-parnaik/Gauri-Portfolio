import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const firstName = (body.firstName ?? "").trim();
  const lastName = (body.lastName ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 422 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email address" },
      { status: 422 },
    );
  }

  try {
    await db.contactMessage.create({
      data: {
        firstName,
        lastName,
        email,
        subject: subject || null,
        message,
      },
    });
  } catch (err) {
    console.error("[contact] failed to persist message", err);
    return NextResponse.json(
      { ok: false, error: "Could not save message" },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { ok: true, message: "Message received" },
    { status: 201 },
  );
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "contact" });
}
