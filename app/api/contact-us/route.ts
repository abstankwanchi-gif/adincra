import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { checkRateLimit } from "../../lib/rateLimit";
import { isIP } from "node:net";


export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    // Verify server-side Supabase configuration.
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      console.error("Missing Supabase server configuration");

      return NextResponse.json(
        { error: "Messaging service is unavailable." },
        { status: 503 }
      );
    }

    // Reject requests originating from another website.
    const origin = req.headers.get("origin");

    if (!origin || new URL(origin).origin !== new URL(req.url).origin) {
      return NextResponse.json(
        { error: "Request origin not permitted." },
        { status: 403 }
      );
    }

    // Limit request size before processing JSON.
    const contentLength = Number(req.headers.get("content-length"));

    if (
      Number.isFinite(contentLength) &&
      contentLength > 10000
    ) {
      return NextResponse.json(
        { error: "Message submission is too large." },
        { status: 413 }
      );
    }

    const body = await req.json();

const {
  sender_name,
  sender_email,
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

    // Validate field types.
    if (
      typeof sender_name !== "string" ||
      typeof sender_email !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid message information." },
        { status: 400 }
      );
    }

    const name = sender_name.trim();
    const email = sender_email.trim();
    const content = message.trim();

    // Validate required fields and maximum lengths.
    if (
      !name ||
      !email ||
      !content ||
      name.length > 120 ||
      email.length > 254 ||
      content.length > 5000
    ) {
      return NextResponse.json(
        {
          error:
            "Please complete all fields within the allowed limits.",
        },
        { status: 400 }
      );
    }

    // Basic email format validation.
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
    "contact-us",
    requesterId
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "You have submitted too many messages. Please try again later.",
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
  console.error("Rate limit check failed:", error);

  return NextResponse.json(
    { error: "Messaging service is temporarily unavailable." },
    { status: 503 }
  );
}

    // Establish the server-side Supabase connection.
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

    // Save the Contact Us message.
    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        sender_name: name,
        sender_email: email,
        message: content,
      });

    if (insertError) {
      console.error(
        "Contact Us message insert failed:",
        insertError.message
      );

      return NextResponse.json(
        { error: "Unable to save message." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been submitted successfully.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Contact Us API error:", error);

    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 500 }
    );
  }
}