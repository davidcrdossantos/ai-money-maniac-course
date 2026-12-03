import { NextRequest, NextResponse } from "next/server";
import { notifyOwner } from "@/lib/notify";
import { courseConfig } from "@/lib/course-config";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
    const email = typeof body.email === "string" ? body.email.trim().slice(0, 254) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 5000) : "";

    // Honeypot (optional field the contact form can include): pretend success for bots
    if (typeof body.website === "string" && body.website) return NextResponse.json({ success: true });

    if (!name || !message) {
      return NextResponse.json({ error: "Please fill in your name and message." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // Emails the message to you through Resend (lib/notify.ts). Failures are logged there.
    const delivered = await notifyOwner("contact", { name, email, message });
    // Show the visitor an error whenever the email didn't go out (in development without a key, let it pass)
    if (!delivered && (process.env.RESEND_API_KEY || process.env.NODE_ENV === "production")) {
      return NextResponse.json(
        { error: `Sorry, the message could not be sent. Please email ${courseConfig.contactEmail} directly.` },
        { status: 503 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
