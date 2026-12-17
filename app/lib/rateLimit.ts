import "server-only";

import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

type RateLimitEndpoint =
  | "contact-scholar"
  | "contact-us"
  | "get-involved";

type RateLimitResult = {
  allowed: boolean;
  currentCount: number;
  retryAfterSeconds: number;
};

const RATE_LIMITS: Record<RateLimitEndpoint, number> = {
  "contact-scholar": 5,
  "contact-us": 3,
  "get-involved": 3,
};

const WINDOW_MINUTES = 60;

export async function checkRateLimit(
  endpoint: RateLimitEndpoint,
  requesterId: string
): Promise<RateLimitResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const hashSecret = process.env.RATE_LIMIT_HASH_SECRET;

  if (!supabaseUrl || !serviceRoleKey || !hashSecret) {
    throw new Error("Rate limiting configuration is missing.");
  }

  if (!requesterId || !requesterId.trim()) {
    throw new Error("Requester identification is unavailable.");
  }

  // Generate a keyed hash without storing the raw identifier.
  const requesterHash = createHmac("sha256", hashSecret)
    .update(requesterId)
    .digest("hex");

  // Connect to Supabase using server-only credentials.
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

  // Call the atomic PostgreSQL rate-limiting function.
  const { data, error } = await supabase.rpc(
    "check_api_rate_limit",
    {
      p_endpoint: endpoint,
      p_requester_hash: requesterHash,
      p_max_requests: RATE_LIMITS[endpoint],
      p_window_minutes: WINDOW_MINUTES,
    }
  );

  if (error) {
    console.error("Rate limit database error:", error.message);
    throw new Error("Rate limiting service is unavailable.");
  }

  const result = Array.isArray(data) ? data[0] : data;

  if (
    !result ||
    typeof result.allowed !== "boolean" ||
    typeof result.current_count !== "number" ||
    typeof result.retry_after_seconds !== "number"
  ) {
    throw new Error("Invalid rate limiting response.");
  }

  return {
    allowed: result.allowed,
    currentCount: result.current_count,
    retryAfterSeconds: result.retry_after_seconds,
  };
}