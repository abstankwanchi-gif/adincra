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
    
    <main className="max-w-5xl mx-auto px-6 py-8">

  <div className="bg-white border rounded-xl shadow-sm p-4 mb-8">
  <h1 className="text-1xl font-bold">
    {profile.name}
  </h1>

  {profile.adinkra_symbol && (
    <div className="mt-2">
              
        <div className="mb-4">

  <span className="inline-block bg-yellow-100 text-yellow-800 border border-yellow-500 rounded-full px-4 py-2 font-semibold">

    {profile.adinkra_symbol}

  </span>

</div>


      <div className="text-gray-700 text-lg">
  {
    domainDescriptions[
      profile.adinkra_symbol
    ]
  }
</div>
    </div>
  )}

  <div>
  {profile.scholar_stage && (

    <div className="mt-6">

      <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
        Scholar Stage
      </div>

      <span className="inline-block bg-green-100 text-green-800 border border-green-500 rounded-full px-4 py-2 font-semibold">
        {profile.scholar_stage}
      </span>

    </div>

  )}
</div>

</div>
     
     <div className="mb-6">
        <strong>Field:</strong> {profile.field}
      </div>

      <div className="mb-6">
  <strong>Institution:</strong> {profile.institution}
</div>

      <div className="mb-6">
        <strong>Bio:</strong> {profile.bio}
      </div>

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
        <div className="mt-8">
          <strong>External Profile:</strong>{" "}
          <a
            href={profile.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Visit External Site
          </a>
        </div>
      )}

    </main>
  );
}