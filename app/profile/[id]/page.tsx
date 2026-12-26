"use client";
/*
ADINCRA PROFILE PAGE NOTES

Current layout:
- Identity card (left)
- Scholar inspiration (right)
- Affiliation/location line
- Languages
- Bio
- Publications

Recommendations for next week:
- Convert Homeland from a free-text <input> to a <select>.
- Populate the dropdown with all 54 African countries.
- Use the same country names in the homelandFlags object.

Future improvements:
- Homeland flag icons
- Adinkra avatars
- ORCID badges
- Multiple affiliations
- Contact workflow
*/

import Link from "next/link";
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

const homelandFlags: Record<string, string> = {
  "Cameroon": "🇨🇲",
  "Ghana": "🇬🇭",
  "Nigeria": "🇳🇬",
  "Kenya": "🇰🇪",
  "South Africa": "🇿🇦",
  "Ethiopia": "🇪🇹",
  "Egypt": "🇪🇬",
  "Senegal": "🇸🇳",
  "Tanzania": "🇹🇿",
  "Uganda": "🇺🇬",
  "Rwanda": "🇷🇼",
  "Botswana": "🇧🇼",
  "Zimbabwe": "🇿🇼",
  "Zambia": "🇿🇲",
  "Namibia": "🇳🇦",
  "Morocco": "🇲🇦",
  "Algeria": "🇩🇿",
  "Tunisia": "🇹🇳",
  "Côte d'Ivoire": "🇨🇮",
  "Liberia": "🇱🇷",
  "Sierra Leone": "🇸🇱",
  "Benin": "🇧🇯",
  "Burkina Faso": "🇧🇫",
  "Cape Verde": "🇨🇻",
  "Malawi": "🇲🇼",
  "Mozambique": "🇲🇿",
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

    <main className="max-w-6xl mx-auto px-6 py-8">
      
    <div className="mb-3">
  <Link
    href="/profiles"
    className="inline-block text-xl text-yellow-600 hover:underline font-semibold"
  >
    ← Back to Directory
  </Link>
</div>

<div className="grid md:grid-cols-3 gap-6 mb-8 items-start">
  <div className="md:col-span-2 max-w-2xl bg-white border border-yellow-500 rounded-4xl shadow-sm px-4 py-3">
  <h1 className="text-2xl font-normal">
    {profile.name}
  </h1>
  
  {profile.homeland && homelandFlags[profile.homeland] && (
  <div className="float-right text-6xl text-yellow-600">
    {homelandFlags[profile.homeland]}
  </div>
)}

  {profile.knowledge_domain && (
    <div className="mt-1 text-lg">
  <span className="font-bold text-yellow-600">
    {profile.knowledge_domain}
  </span>

  <span className="text-yellow-600 font-normal">
    {" • "}
    {domainDescriptions[profile.knowledge_domain]}
  </span>
</div>
  )}

  <div>
  {profile.scholar_stage && (

    <div className="mt-1">

<span className="text-lg text-green-700 font-semibold">
        {profile.scholar_stage}
      </span>

    </div>

  )}
  
  {profile.field && (

    <div className="mb-3">
 <strong>Field:</strong> {profile.field}
</div>

  )}
  
  <Link
  href={`/contact-scholar/${profile.id}`}
  className="inline-block mt-1 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-800"
>
  Contact Scholar
</Link>

</div>

</div>
     
           {/*
ORIGINAL STYLE

<div className="mb-8 px-5 py-4 rounded-xl bg-yellow-50 border border-yellow-500">
Used December 2026
*/}

{profile.scholar_quote && (
 <div className="px-5 py-4 rounded-xl bg-white max-h-50 overflow-y-auto">
  <h3 className="font-semibold text-lg text-yellow-600 mb-2">
   Scholar Inspiration
  </h3>

  <blockquote className="italic text-blue-700">
   {profile.scholar_quote}
  </blockquote>
 </div>
)}

</div>

<div className="mb-4">
 <strong>{profile.institution}</strong>

 {profile.location && (
  <span>
   {" • "}
   {profile.location}
  </span>
 )}
</div>

{profile.languages && (
 <div className="mb-4">
  <strong>Languages:</strong> {profile.languages}
 </div>
)}

<div className="mb-6">
 <strong>Bio:</strong> {profile.bio}
</div>


{profile.publications && (

 <div className="mt-8">

 <strong>Selected Works</strong>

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
  <div className="mt-6">
    <a
      href={profile.website_url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-yellow-600 hover:underline"
    >
      External Profile
    </a>
  </div>
)}

    </main>
)
}