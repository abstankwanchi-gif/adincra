"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [field, setField] = useState("");
  const [institution, setInstitution] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [website_url, setWebsiteUrl] = useState("");
  const [publications, setPublications] = useState("");
  const [adinkra_symbol, setAdinkraSymbol] = useState("");
  const [location, setLocation] = useState("");
  const [homeland, setHomeland] = useState("");  
  const [languages, setLanguages] = useState("");
  const [scholar_quote, setScholarQuote] = useState("");

  useEffect(() => {
  loadExistingProfile();
}, []);

async function loadExistingProfile() {
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) return;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("owner_id", userData.user.id)
    .maybeSingle();

  if (profile) {

 setProfileId(profile.id);
 setName(profile.name || "");
 setField(profile.field || "");
 setAdinkraSymbol(profile.knowledge_domain || profile.adinkra_symbol || "");
 setInstitution(profile.institution || "");
 setBio(profile.bio || "");
 setWebsiteUrl(profile.website_url || "");
 setPublications(profile.publications || "");
 setLocation(profile.location || "");
 setHomeland(profile.homeland || "");
 setLanguages(profile.languages || "");
 setScholarQuote(profile.scholar_quote || "");
}

}

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    // ✅ Get current user
    const { data: userData } = await supabase.auth.getUser();

let userId: string | null = null;

// ✅ First attempt
if (userData?.user) {
  userId = userData.user.id;
}

// ✅ Fallback: try session
if (!userId) {
  console.log("Retrying session...");

  const { data: sessionData } = await supabase.auth.getSession();

  if (sessionData.session) {
    userId = sessionData.session.user.id;
  }
}

// ❌ If still no user
if (!userId) {
  alert("Please sign up or log in before creating your profile.");
  router.push("/login");  // ✅ redirect to login page
  return;
}

    // ✅ Update profile
    let error;

if (profileId) {
  const result = await supabase
    .from("profiles")
    .update({
 name,
 field,
 adinkra_symbol,
 knowledge_domain: adinkra_symbol,
 institution,
 bio,
 website_url,
 publications,
 location,
 homeland,
 languages,
 scholar_quote,

})
    .eq("id", profileId)
.eq("owner_id", userId);

  error = result.error;
} else {
  const result = await supabase
    .from("profiles")
    .insert({

 owner_id: userId,
 name,
 field,
 adinkra_symbol,
 knowledge_domain: adinkra_symbol,
 institution,
 bio,
 website_url,
 publications,
 location,
 homeland,
 languages,
 scholar_quote,
 status: "pending",
});

  error = result.error;
}

    if (error) {
      console.error(error);
      alert("Failed to save profile");
    } else {
      alert("Profile saved!");
      router.push("/dashboard"); // ✅ go to dashboard
    }

    setLoading(false);
  }

  return (
    <>
                <div className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-xl w-full space-y-4 border p-6 border-yellow-600 rounded-xl"
      >
        <h1 className="text-2xl font-bold">Complete Your Profile</h1>

        <div>
  <input
    placeholder="Full Name, Highest Degree (e.g., Ama Mensah, PhD)"
    className="w-full border p-3 border-yellow-700 rounded"
    value={name}
    onChange={(e) => setName(e.target.value)}
    aria-label="Full name and highest earned degree"
    aria-describedby="name-help"
    required
  />

  <p
    id="name-help"
    className="text-xs text-gray-600 mt-1"
  >
    Please include your highest earned degree or professional
    credential after your name, if applicable.
  </p>
</div>

        <input
          placeholder="Discipline / Field of Research"
          className="w-full border p-3 border-yellow-700 rounded"
          value={field}
          onChange={(e) => setField(e.target.value)}
        />

        <select
  className="w-full border p-3 border-yellow-700 rounded"
  value={adinkra_symbol}
  onChange={(e) => setAdinkraSymbol(e.target.value)}
>
  <option value="">
  Select Knowledge Domain
</option>

<option value="Sankofa">
  Sankofa — Heritage & Historical Knowledge
</option>

<option value="Akofena">
  Akofena — Governance & Public Affairs
</option>

<option value="Nkyimu">
  Nkyimu — Medicine & Surgery
</option>

<option value="Akoma">
  Akoma — Care, Healing & Human Services
</option>

<option value="Nkonsonkonson">
  Nkonsonkonson — Human Connectedness & Society
</option>

<option value="Dame-Dame">
  Dame-Dame — Mathematical & Computational Sciences
</option>

<option value="Hwe Mu Dua">
  Hwe Mu Dua — Evaluation & Quantitative Sciences
</option>

<option value="Donno">
  Donno — Information & Communication Sciences
</option>

<option value="Nkyinkyim">
  Nkyinkyim — Innovation & Engineering
</option>

<option value="Asase Ye Duru">
  Asase Ye Duru — Environment & Sustainability
</option>

<option value="Mpatapo">
  Mpatapo — Peace, Security & Conflict Transformation
</option>

<option value="Nyansapo">
  Nyansapo — Education & Knowledge Systems
</option>

<option value="Nserewa">
  Nserewa — Business & Organizational Leadership
</option>

<option value="Nsoromma">
  Nsoromma — Religion & Theology
</option>

<option value="Adinkrahene">
  Adinkrahene — Interdisciplinary Research Leadership
</option>

<option value="Ananse Ntontan">
  Ananse Ntontan — Architecture
</option> </select>

<input
 placeholder="Institution"
 className="w-full border p-3 border-yellow-600 rounded"
 value={institution}
 onChange={(e) => setInstitution(e.target.value)}

 />
<input
 placeholder="Current Location (City, State/Province, Country)"
 className="w-full border p-3 border-yellow-600 rounded"
 value={location}
 onChange={(e) => setLocation(e.target.value)}
/>

<input
 placeholder="Homeland (Country of Origin)"
 className="w-full border p-3 border-yellow-700 rounded"
 value={homeland}
 onChange={(e) => setHomeland(e.target.value)}
/>

<input
 placeholder="Languages (e.g. English, French, Swahili)"
 className="w-full border p-3 border-yellow-700 rounded"
 value={languages}
 onChange={(e) => setLanguages(e.target.value)}
/>

<textarea
 placeholder="Favorite African proverb, quotation, or scholarly insight"
 className="w-full border p-3 border-yellow-700 rounded"
 value={scholar_quote}
 onChange={(e) => setScholarQuote(e.target.value)}
/>

        <input
  placeholder="Website, LinkedIn, Google Scholar, ORCID, GitHub..."
  className="w-full border p-3 border-yellow-700 rounded"
  value={website_url}
  onChange={(e) => setWebsiteUrl(e.target.value)}
/>

        <textarea
  placeholder="Publications (one per line)"
  className="w-full border p-3 border-yellow-700 rounded"
  value={publications}
  onChange={(e) => setPublications(e.target.value)}
/>
        <textarea
          placeholder="Short Bio"
          className="w-full border p-3 border-yellow-700 rounded"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <button
          type="submit"
          className="bg-yellow-600 text-white px-4 py-3 border p-3 border-yellow-700 rounded w-full"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
    </>
  );
}