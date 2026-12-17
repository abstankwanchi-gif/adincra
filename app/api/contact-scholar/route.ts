import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { checkRateLimit } from "../../lib/rateLimit";
import { isIP } from "node:net";


export const runtime = "nodejs";

const MAX_MESSAGE_LENGTH = 5000;

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      console.error("Missing Supabase server configuration");

      return NextResponse.json(
        { error: "Messaging service is unavailable." },
        { status: 503 }
      );
    }

    // Verify that the request comes from the same website.
    const origin = req.headers.get("origin");

    if (!origin || new URL(origin).origin !== new URL(req.url).origin) {
      return NextResponse.json(
        { error: "Request origin not permitted." },
        { status: 403 }
      );
    }

    const body = await req.json();

const {
  scholar_profile_id,
  sender_name,
  sender_email,
  subject,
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

    // Validate the scholar profile ID.
    const profileId = Number(scholar_profile_id);

    if (
      !Number.isSafeInteger(profileId) ||
      profileId <= 0
    ) {
      return NextResponse.json(
        { error: "Invalid scholar profile." },
        { status: 400 }
      );
    }

    // Validate the message fields.
    if (
      typeof sender_name !== "string" ||
      typeof sender_email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid message information." },
        { status: 400 }
      );
    }

    const name = sender_name.trim();
    const email = sender_email.trim();
    const title = subject.trim();
    const content = message.trim();

    if (
      !name ||
      !email ||
      !title ||
      !content ||
      name.length > 120 ||
      email.length > 254 ||
      title.length > 200 ||
      content.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json(
        { error: "Please complete all fields within the allowed limits." },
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
const validRequester =
  requesterId &&
  (isVercel ? isIP(requesterId) !== 0 : true);

if (!validRequester) {
  console.error("Trusted requester identification unavailable or invalid.");

  return NextResponse.json(
    { error: "Messaging service is temporarily unavailable." },
    { status: 503 }
  );
}

try {
  const rateLimit = await checkRateLimit(
    "contact-scholar",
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
  console.error("Contact Scholar rate limit error:", error);

  return NextResponse.json(
    { error: "Messaging service is temporarily unavailable." },
    { status: 503 }
  );
}

    // Create a server-side Supabase client.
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

    // Confirm that the scholar profile exists.
    const { data: scholar, error: scholarError } =
      await supabase
        .from("profiles")
        .select("id")
        .eq("id", profileId)
        .maybeSingle();

    if (scholarError) {
      console.error("Scholar lookup failed:", scholarError.message);

      return NextResponse.json(
        { error: "Unable to verify scholar." },
        { status: 500 }
      );
    }

    if (!scholar) {
      return NextResponse.json(
        { error: "Scholar profile not found." },
        { status: 404 }
      );
    }

    // Save the message.
    const { error: insertError } = await supabase
      .from("scholar_messages")
      .insert({
        scholar_profile_id: profileId,
        sender_name: name,
        sender_email: email,
        subject: title,
        message: content,
      });

    if (insertError) {
      console.error("Message insert failed:", insertError.message);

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
    console.error("Contact Scholar API error:", error);

    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 500 }
    );
  }
}