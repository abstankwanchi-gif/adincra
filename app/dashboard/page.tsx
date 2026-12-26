"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function handleLogout() {
  await supabase.auth.signOut();
  router.push("/login");
}

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    router.push("/login");
    return;
  }

  const user = userData.user;
  const userId = user.id;

  // ✅ Try to fetch profile
  let { data: profile, error } = await supabase
  .from("profiles")
  .select("*")
  .eq("owner_id", userId)
  .maybeSingle();

  if (error) {
    console.error("Fetch error:", error);
  }

    setProfile(profile);
  setLoading(false);
}

  return (
  <div className="min-h-screen p-6 max-w-4xl mx-auto">

    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">
        User Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="bg-yellow-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>

        {!loading && !profile && (
  <div className="space-y-4">
    <p>No profile found. Please complete your profile.</p>

    <button
  onClick={() => router.push("/contact")}
  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded"
>
  Create Profile
</button>
  </div>
)}

    {!loading && profile && (
      <div className="p-6 border rounded-2xl shadow-sm bg-white space-y-4">
        <h2 className="text-xl font-semibold">
          {profile.name}
        </h2>

        <p>
          <strong>Field:</strong> {profile.field}
        </p>

        <p>
          <strong>Institution:</strong> {profile.institution}
        </p>

        <p>
          <strong>Bio:</strong> {profile.bio}
        </p>
        
        {profile.website_url && (
  <p>
    <strong>Website:</strong>{" "}
    <a
      href={profile.website_url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 underline"
    >
      {profile.website_url}
    </a>
  </p>
)}

        <button
          onClick={() => router.push("/contact")}
          className="mt-3 bg-yellow-600 text-white px-4 py-2 rounded"
        >
          Edit Profile
        </button>
      </div>
    )}

  </div>
);
}