"use client";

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
      
    <div className="mb-4">
  <Link
    href="/profiles"
    className="inline-block text-xl text-yellow-700 hover:underline font-semibold"
  >
    ← Back to Directory
  </Link>
</div>

  <div className="bg-white border border-yellow-500 rounded-4xl shadow-sm px-4 py-3 mb-8 max-w-3xl">
  <h1 className="text-2xl font-normal">
    {profile.name}
  </h1>

  {profile.adinkra_symbol && (
    <div className="mt-2 text-sm">
  <span className="font-bold text-yellow-700">
    {profile.knowledge_domain}
  </span>

  <span className="text-yellow-700 font-normal">
    {" • "}
    {domainDescriptions[profile.knowledge_domain]}
  </span>
</div>
  )}

  <div>
  {profile.scholar_stage && (

    <div className="mt-1">

<span className="text-sm text-green-700 font-semibold">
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
  href="/contact"
  className="inline-block mt-2 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-800"
>
  Contact Scholar
</Link>

</div>

</div>
     
  <div className="mb-4">
 <strong>Institution:</strong> {profile.institution}
</div>

{profile.location && (
 <div className="mb-4">
  <strong>Location:</strong> {profile.location}
 </div>
)}

{profile.homeland && (
 <div className="mb-4">
  <strong>Homeland:</strong> {profile.homeland}
 </div>
)}

{profile.languages && (
 <div className="mb-4">
  <strong>Languages:</strong> {profile.languages}
 </div>
)}

<div className="mb-6">
 <strong>Bio:</strong> {profile.bio}
</div>

           
           {profile.scholar_quote && (
 <div className="mb-8 px-5 py-4 rounded-xl bg-yellow-50 border border-yellow-500">
  <h3 className="font-semibold text-yellow-800 mb-2">
   Scholar Inspiration
  </h3>

  <blockquote className="italic text-gray-700">
   {profile.scholar_quote}
  </blockquote>
 </div>
)}

{profile.publications && (

 <div className="mt-8">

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
  <div className="mt-6">
    <a
      href={profile.website_url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-yellow-700 hover:underline"
    >
      External Profile
    </a>
  </div>
)}

    </main>
)
}