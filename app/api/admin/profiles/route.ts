import { createClient, SupabaseClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const SCHOLAR_STAGES = [
  "Dwennimmen Research Apprentice",
  "Wawa Aba Research Fellow",
  "Nea Onnim Emerging Scholar",
  "Nyansapo Established Scholar",
  "Adinkrahene Distinguished Scientist",
  "Boa Me Research Collaborator",
] as const;

const responseHeaders = {
  "Cache-Control": "no-store",
};

function jsonResponse(
  body: unknown,
  status = 200
) {
  return Response.json(body, {
    status,
    headers: responseHeaders,
  });
}

// Create a server-side Supabase administrator client.
function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

// Verify the authenticated user's administrator role.
async function authorizeAdmin(req: Request): Promise<
  | { authorized: true; client: SupabaseClient }
  | { authorized: false; response: Response }
> {
  const authHeader = req.headers.get("authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    return {
      authorized: false,
      response: jsonResponse(
        { error: "Authentication required" },
        401
      ),
    };
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    return {
      authorized: false,
      response: jsonResponse(
        { error: "Invalid authentication token" },
        401
      ),
    };
  }

  const supabaseAdmin = createAdminClient();

  const { data: userData, error: authError } =
    await supabaseAdmin.auth.getUser(token);

  if (authError || !userData.user) {
    return {
      authorized: false,
      response: jsonResponse(
        { error: "Invalid authentication session" },
        401
      ),
    };
  }

  const { data: adminRecord, error: roleError } =
    await supabaseAdmin
      .from("users")
      .select("role")
      .eq("id", userData.user.id)
      .single();

  if (roleError || adminRecord?.role !== "admin") {
    return {
      authorized: false,
      response: jsonResponse(
        { error: "Administrator access required" },
        403
      ),
    };
  }

  return {
    authorized: true,
    client: supabaseAdmin,
  };
}

// GET: Retrieve pending and approved scholar profiles.
export async function GET(req: Request) {
  try {
    const authorization = await authorizeAdmin(req);

    if (!authorization.authorized) {
      return authorization.response;
    }

    const { data, error } = await authorization.client
      .from("profiles")
      .select("*")
      .in("status", ["pending", "approved"])
      .order("id", { ascending: true });

    if (error) {
      console.error("Admin profile retrieval error:", error);

      return jsonResponse(
        { error: "Unable to retrieve scholar profiles" },
        500
      );
    }

    return jsonResponse({
      success: true,
      profiles: data ?? [],
    });
  } catch (error) {
    console.error("Admin GET error:", error);

    return jsonResponse(
      { error: "Internal server error" },
      500
    );
  }
}

// POST: Perform authorized moderation operations.
export async function POST(req: Request) {
  try {
    const authorization = await authorizeAdmin(req);

    if (!authorization.authorized) {
      return authorization.response;
    }

    const supabaseAdmin = authorization.client;

    let body: unknown;

    try {
      body = await req.json();
    } catch {
      return jsonResponse(
        { error: "Invalid JSON request body" },
        400
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return jsonResponse(
        { error: "Invalid moderation request" },
        400
      );
    }

    const request = body as Record<string, unknown>;

    const action = request.action;
    const profileId = request.profileId;
    const scholarStage = request.scholarStage;

    if (
      typeof profileId !== "number" ||
      !Number.isSafeInteger(profileId) ||
      profileId <= 0
    ) {
      return jsonResponse(
        { error: "Invalid profile ID" },
        400
      );
    }

    if (action === "save_stage") {
      if (
        typeof scholarStage !== "string" ||
        !SCHOLAR_STAGES.some(
          (stage) => stage === scholarStage
        )
      ) {
        return jsonResponse(
          { error: "Invalid scholar development stage" },
          400
        );
      }

      const { data, error } = await supabaseAdmin
        .from("profiles")
        .update({ scholar_stage: scholarStage })
        .eq("id", profileId)
        .select("id, scholar_stage")
        .single();

      if (error) {
        console.error("Stage update error:", error);

        return jsonResponse(
          { error: "Unable to update scholar stage" },
          500
        );
      }

      return jsonResponse({
        success: true,
        profile: data,
      });
    }

if (
  action === "approve" ||
  action === "reject" ||
  action === "return_to_pending"
) {
  const status =
    action === "approve"
      ? "approved"
      : action === "reject"
      ? "rejected"
      : "pending";

      const { data, error } = await supabaseAdmin
        .from("profiles")
        .update({ status })
        .eq("id", profileId)
        .select("id, status")
        .single();

      if (error) {
        console.error("Moderation error:", error);

        return jsonResponse(
          { error: "Unable to update profile status" },
          500
        );
      }

      return jsonResponse({
        success: true,
        profile: data,
      });
    }

    if (action === "delete") {
      const { data, error } = await supabaseAdmin
        .from("profiles")
        .delete()
        .eq("id", profileId)
        .select("id")
        .single();

      if (error) {
        console.error("Delete error:", error);

        return jsonResponse(
          { error: "Unable to delete profile" },
          500
        );
      }

      return jsonResponse({
        success: true,
        deleted: data.id,
      });
    }

    return jsonResponse(
      { error: "Unsupported moderation action" },
      400
    );
  } catch (error) {
    console.error("Admin POST error:", error);

    return jsonResponse(
      { error: "Internal server error" },
      500
    );
  }
}