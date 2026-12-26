"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

const SCHOLAR_STAGES = [
  "Dwennimmen Research Apprentice",
  "Wawa Aba Research Fellow",
  "Nea Onnim Emerging Scholar",
  "Nyansapo Established Scholar",
  "Adinkrahene Distinguished Scientist",
  "Boa Me Research Collaborator",
] as const;

export default function AdminPage() {
  const [profiles, setProfiles] = useState<any[]>([]);

  const [selectedStages, setSelectedStages] = useState<
    Record<number, string>
  >({});

  const router = useRouter();

  useEffect(() => {
  checkUser();
}, []);

async function getPendingProfiles() {
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  const token = sessionData.session?.access_token;

  if (sessionError || !token) {
    console.error("Administrator session unavailable.");
    alert("Your session has expired. Please log in again.");
    return;
  }

  try {
    const response = await fetch("/api/admin/profiles", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Profile retrieval failed:", result.error);
      alert(result.error || "Unable to load scholar profiles.");
      return;
    }

    setProfiles(result.profiles || []);
  } catch (error) {
    console.error("Error retrieving scholar profiles:", error);
    alert("Unable to connect to the moderation service.");
  }
}

async function checkUser() {
  const { data: userData } = await supabase.auth.getUser();

  // ✅ Step 1: Not logged in
  if (!userData.user) {
    router.push("/login") // user login page only
    return;
  }

  // ✅ Step 2: Check role in users table
  const { data: userRole, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (error || !userRole) {
    console.error("Role fetch error:", error);
    router.push("/");
    return;
  }

  // ✅ Step 3: Allow only admins
  if (userRole.role !== "admin") {
    alert("Access denied");
    router.push("/");
    return;
  }

  // ✅ Step 4: If admin, load data
  getPendingProfiles();
}
async function saveScholarStage(id: number) {
  const selectedStage = selectedStages[id];

  if (
    !selectedStage ||
    !SCHOLAR_STAGES.some((stage) => stage === selectedStage)
  ) {
    alert("Please select a valid scholar development stage.");
    return;
  }

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  const token = sessionData.session?.access_token;

  if (sessionError || !token) {
    alert("Your session has expired. Please log in again.");
    return;
  }

  try {
    const response = await fetch("/api/admin/profiles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        action: "save_stage",
        profileId: id,
        scholarStage: selectedStage,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.error || "Unable to save scholar stage.");
      return;
    }

    alert("Scholar development stage saved successfully!");

    await getPendingProfiles();
  } catch (error) {
    console.error("Save stage request failed:", error);
    alert("Unable to connect to the moderation service.");
  }
}

async function performModerationAction(
  action: "approve" | "reject" | "delete" | "return_to_pending",
  profileId: number
) {
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  const token = sessionData.session?.access_token;

  if (sessionError || !token) {
    alert("Your session has expired. Please log in again.");
    return;
  }

  try {
    const response = await fetch("/api/admin/profiles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        action,
        profileId,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.error || "Moderation action failed.");
      return;
    }

    alert(`Profile ${action} action completed successfully.`);

    await getPendingProfiles();
  } catch (error) {
    console.error("Moderation request failed:", error);
    alert("Unable to connect to the moderation service.");
  }
}

async function approveProfile(id: number) {
  await performModerationAction("approve", id);
}

async function rejectProfile(id: number) {
  await performModerationAction("reject", id);
}

async function returnProfileToPending(id: number) {
  const confirmed = window.confirm(
    "Return this approved scholar profile to pending review?"
  );

  if (!confirmed) return;

  await performModerationAction("return_to_pending", id);
}

async function deleteProfile(id: number) {
  const confirmed = window.confirm(
    "Are you sure you want to permanently delete this scholar profile?"
  );

  if (!confirmed) return;

  await performModerationAction("delete", id);
}

async function handleLogout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error(error);
  }

  router.push("/login") // user login page only

}

return (
  <div className="p-6 space-y-12 bg-white min-h-screen text-black">


    <div className="flex justify-end">
  <button
    onClick={handleLogout}
    className="px-4 py-2 bg-yellow-600 text-white rounded"
  >
    Logout
  </button>
</div>

<h1 className="text-3xl font-bold text-center">
      Moderation Dashboard
    </h1>

    <p className="text-center text-gray-700">
      Review and approve submitted profiles.
    </p>

    <div className="max-w-4xl mx-auto space-y-4">

      {profiles.length === 0 ? (
        <p className="text-center text-gray-500">
          No pending profiles.
        </p>
      ) : (
        profiles.map((profile: any) => {
          console.log("Profile ID:", profile.id);

          return (
            <div
              key={`${profile.id}-${Math.random()}`}
              className="p-5 border border-yellow-600 rounded-xl shadow-sm space-y-3"
            >
              <h2 className="text-lg font-semibold">
                {profile.name}
              </h2>
<p>
  <strong>Field:</strong> {profile.field}
</p>

<p>
  <strong>Knowledge Domain:</strong>{" "}
  {profile.knowledge_domain ||
    profile.adinkra_symbol ||
    "Not assigned"}
</p>

<p>
  <strong>Institution:</strong> {profile.institution}
</p>

<p>
  <strong>Bio:</strong> {profile.bio}
</p>

{/* Scholar Development Stage */}
<div className="mt-4 space-y-2">
  <label
    htmlFor={`scholar-stage-${profile.id}`}
    className="block font-semibold"
  >
    Scholar Development Stage
  </label>

  <select
    id={`scholar-stage-${profile.id}`}
    value={selectedStages[profile.id] ?? profile.scholar_stage ?? ""}
    onChange={(e) =>
      setSelectedStages((previous) => ({
        ...previous,
        [profile.id]: e.target.value,
      }))
    }
    className="w-full border border-yellow-600 rounded-lg px-3 py-2 bg-white text-black"
  >
    <option value="">Select development stage</option>

    {profile.scholar_stage &&
      !SCHOLAR_STAGES.some(
        (stage) => stage === profile.scholar_stage
      ) && (
        <option value={profile.scholar_stage} disabled>
          {profile.scholar_stage} (previous classification)
        </option>
      )}

    {SCHOLAR_STAGES.map((stage) => (
      <option key={stage} value={stage}>
        {stage}
      </option>
    ))}
  </select>

  <button
    type="button"
    onClick={() => saveScholarStage(profile.id)}
    className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg"
  >
    Save Stage
  </button>
</div>

<div className="flex gap-3 mt-3">

  {profile.status === "pending" && (
  <>
    <button
      type="button"
      onClick={() => approveProfile(profile.id)}
      className="px-4 py-2 rounded-lg text-white"
      style={{ backgroundColor: "#2FAF5A" }}
    >
      Approve
    </button>

    <button
      type="button"
      onClick={() => rejectProfile(profile.id)}
      className="px-4 py-2 rounded-lg text-white"
      style={{ backgroundColor: "#D64545" }}
    >
      Reject
    </button>
  </>
)}

{profile.status === "approved" && (
  <button
  type="button"
  onClick={() => returnProfileToPending(profile.id)}
  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white"
>
  Return to Pending
</button>
)}

<button
  type="button"
  onClick={() => deleteProfile(profile.id)}
  className="px-4 py-2 rounded-lg text-white"
  style={{ backgroundColor: "#555555" }}
>
  Delete
</button>
</div>
            </div>
          );
        })
      )}

    </div>

  </div>
);
}