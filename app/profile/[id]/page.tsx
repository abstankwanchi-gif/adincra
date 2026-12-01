"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";


  export default function ResearcherProfile() {
const [profile, setProfile] = useState<any>(null);
const params = useParams();
const id = params.id as string;
const domainDescriptions: Record<string, string> = {
  Sankofa: "Heritage & Historical Knowledge",
  Akofena: "Governance & Public Affairs",
  Nkyimu: "Medicine & Surgery",
  Akoma: "Care, Healing & Human Services",
  Nkonsonkonson: "Human Connectedness & Society",
  "Dame-Dame": "Mathematical & Computational Sciences",
  "Hwe Mu Dua": "Evaluation & Quantitative Sciences",
  Donno: "Information & Communication Sciences",
  Nkyinkyim: "Innovation & Engineering",
  "Asase Ye Duru": "Environment & Sustainability",
  Mpatapo: "Peace, Security & Conflict Transformation",
  Nyansapo: "Education & Knowledge Systems",
  Nserewa: "Business & Organizational Leadership",
  Nsoromma: "Religion & Theology",
  Adinkrahene: "Interdisciplinary Research Leadership",
  "Ananse Ntontan": "Architecture",
};

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();

    setProfile(data);
  }

  if (!profile) {
    return <p className="p-6">Loading profile...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">
        {profile.name}
      </h1>

     {profile.adinkra_symbol && (
  <div className="mt-2">
    <p className="text-yellow-700 font-semibold text-lg">
      {profile.adinkra_symbol}
    </p>

    <p className="text-gray-600">
      {
        domainDescriptions[
          profile.adinkra_symbol
        ]
      }
    </p>
  </div>
)}

      <p>
        <strong>Field:</strong> {profile.field}
      </p>

      <p>
        <strong>Institution:</strong> {profile.institution}
      </p>

      <p>
        <strong>Bio:</strong> {profile.bio}
      </p>

            {profile.publications && (
        <div>
          <strong>Publications</strong>

          <ul className="list-disc ml-6 mt-2">
            {profile.publications
              .split("\n")
              .filter((item: string) => item.trim() !== "")
              .map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
          </ul>
        </div>
      )}
      
      {profile.website_url && (
        <p>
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
  );
}