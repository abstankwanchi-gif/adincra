"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Link from "next/link";

export default function ProfilesPage() {
  const [selectedField, setSelectedField] = useState("");
const [selectedInstitution, setSelectedInstitution] = useState("");
const [profiles, setProfiles] = useState<any[]>([]);
const [searchTerm, setSearchTerm] = useState("");
const fields = [...new Set(profiles.map((p: any) => p.field))];
const institutions = [...new Set(profiles.map((p: any) => p.institution))];

  useEffect(() => {
    getProfiles();
  }, []);

  async function getProfiles() {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("status", "approved");

  if (error) {
    console.error(error);
  } else {
    console.log(
  "Approved profiles:",
  data?.map((p: any) => ({
    id: p.id,
    name: p.name,
    status: p.status,
  }))
);
    setProfiles(data);
  }
}

  return (
    <div className="p-6 space-y-12 bg-white min-h-screen text-black">

            <h1 className="text-3xl font-bold text-center">
        ADINCRA Expertise Directory
      </h1>
      <p className="text-center text-gray-600">
  {profiles.length} Researchers and Scholars currently listed in the ADINCRA Directory
</p>

      <div className="flex flex-col md:flex-row gap-3 justify-center mt-4">

  {/* 🔍 Search box */}
  <input
    type="text"
    placeholder="Search by name, field, or institution..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="w-full max-w-md border p-2 border-yellow-600 rounded"
  />

  {/* 🎓 Field dropdown */}
  <select
    value={selectedField}
    onChange={(e) => setSelectedField(e.target.value)}
    className="border p-2 border-yellow-600 rounded"
  >
    <option value="">All Fields</option>
    {fields.map((field, i) => (
      <option key={i} value={field}>
        {field}
      </option>
    ))}
  </select>

  {/* 🏛️ Institution dropdown */}
  <select
    value={selectedInstitution}
    onChange={(e) => setSelectedInstitution(e.target.value)}
    className="border p-2 border-yellow-600 rounded"
  >
    <option value="">All Institutions</option>
    {institutions.map((inst, i) => (
      <option key={i} value={inst}>
        {inst}
      </option>
    ))}
  </select>

</div>

      <p className="text-center text-gray-700">
        Explore approved scholars and researchers within the ADINCRA network.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {profiles
  .filter((profile: any) => {
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      profile.name?.toLowerCase().includes(term) ||
      profile.field?.toLowerCase().includes(term) ||
      profile.institution?.toLowerCase().includes(term);

    const matchesField =
      selectedField === "" || profile.field === selectedField;

    const matchesInstitution =
      selectedInstitution === "" || profile.institution === selectedInstitution;

    return matchesSearch && matchesField && matchesInstitution;
  })
  .map((profile: any, index: number) => (

          <div
            key={index}
            className="p-5 border border-yellow-600 rounded-2xl shadow-sm hover:shadow-md transition space-y-3"
          >
            <h2 className="text-xl font-semibold">
              {profile.name}
            </h2>

            <p className="text-sm text-gray-600">
              {profile.field}
            </p>

            <p className="text-sm">
              <strong>Institution:</strong> {profile.institution}
            </p>

            <p className="text-sm text-gray-600 line-clamp-3">
  {profile.bio}
</p>

            
  {profile.publications && (
  <div className="text-sm">
    <strong>Publications:</strong>{" "}
    {
      profile.publications
        .split("\n")
        .filter((item: string) => item.trim() !== "")
        .length
    } listed

    <br />

  </div>
)} 

<Link
  href={`/profile/${profile.id}`}
  className="inline-block mt-3 text-blue-600 underline"
>
  View Full Profile
</Link>

{profile.website_url && (
  <p className="text-sm">
    <strong>External Profile:</strong>{" "}
    <a
      href={profile.website_url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 underline"
    >
      Visit External Site
    </a>
  </p>
)}

          </div>
        ))}

      </div>

    </div>
  );
}