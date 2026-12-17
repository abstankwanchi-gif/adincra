import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { checkRateLimit } from "../../lib/rateLimit";
import { isIP } from "node:net";

export const runtime = "nodejs";

const SUPPORT_TYPES = [
  "Financial Support",
  "Institutional Partnership",
  "Research Collaboration",
  "Volunteering",
  "Other Support",
];

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      console.error("Missing Supabase server configuration");

      return NextResponse.json(
        { error: "Support inquiry service is unavailable." },
        { status: 503 }
      );
    }

    // Verify that the request originates from this website.
    const origin = req.headers.get("origin");

    if (!origin || new URL(origin).origin !== new URL(req.url).origin) {
      return NextResponse.json(
        { error: "Request origin not permitted." },
        { status: 403 }
      );
    }

    // Reject oversized submissions.
    const contentLength = Number(req.headers.get("content-length"));

    if (
      Number.isFinite(contentLength) &&
      contentLength > 10000
    ) {
      return NextResponse.json(
        { error: "Submission is too large." },
        { status: 413 }
      );
    }

    const body = await req.json();

const {
  sender_name,
  sender_email,
  organization,
  support_type,
  message,
  website,
} = body ?? {};

// Honeypot spam protection.
if (typeof website !== "string" || website.trim() !== "") {
  return NextResponse.json(
    { error: "Submission could not be processed." },
    { status: 400 }
  );
}

    // Validate required field types.
    if (
      typeof sender_name !== "string" ||
      typeof sender_email !== "string" ||
      typeof support_type !== "string" ||
      typeof message !== "string" ||
      (organization != null && typeof organization !== "string")
    ) {
      return NextResponse.json(
        { error: "Invalid support inquiry information." },
        { status: 400 }
      );
    }

    const name = sender_name.trim();
    const email = sender_email.trim();
    const org = typeof organization === "string"
      ? organization.trim()
      : "";
    const supportType = support_type.trim();
    const content = message.trim();

    // Validate field lengths and selected support category.
    if (
      !name ||
      !email ||
      !content ||
      name.length > 120 ||
      email.length > 254 ||
      org.length > 200 ||
      content.length > 5000 ||
      !SUPPORT_TYPES.includes(supportType)
    ) {
      return NextResponse.json(
        {
          error: "Please complete the form using valid information.",
        },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

 const isVercel = process.env.VERCEL === "1";

const requesterId = isVercel
  ? req.headers.get("x-vercel-forwarded-for")?.trim()
  : process.env.NODE_ENV === "development"
    ? "local-development"
    : null;

// Reject missing or malformed production requester identifiers.
if (!requesterId || (isVercel && isIP(requesterId) === 0)) {
  console.error("Trusted requester identification unavailable or invalid.");

  return NextResponse.json(
    { error: "Messaging service is temporarily unavailable." },
    { status: 503 }
  );
}

try {
  const rateLimit = await checkRateLimit(
    "get-involved",
    requesterId
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "You have submitted too many inquiries. Please try again later.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }
} catch (error) {
  console.error("Get Involved rate limit error:", error);

  return NextResponse.json(
    {
      error: "Support inquiry service is temporarily unavailable.",
    },
    { status: 503 }
  );
}

    // Connect to Supabase using server-side credentials.
    const supabase = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    // Save the support inquiry.
    const { error: insertError } = await supabase
      .from("support_inquiries")
      .insert({
        sender_name: name,
        sender_email: email,
        organization: org || null,
        support_type: supportType,
        message: content,
      });

    if (insertError) {
      console.error(
        "Support inquiry insert failed:",
        insertError.message
      );

      return NextResponse.json(
        { error: "Unable to save support inquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your interest in supporting ADINCRA has been recorded.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Get Involved API error:", error);

    return NextResponse.json(
      { error: "Unable to process your submission." },
      { status: 500 }
    );
  }
}