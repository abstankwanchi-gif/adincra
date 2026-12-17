"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function ContactScholarPage() {
  const params = useParams();
  const id = params.id as string;

  const [scholar, setScholar] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    async function loadScholar() {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, name")
        .eq("id", id)
        .single();

      if (!error && data) {
        setScholar(data);
      }

      setLoading(false);
    }

    if (id) {
      loadScholar();
    }
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");
    setSending(true);

     const formData = new FormData(e.currentTarget);
  const website = String(formData.get("website") ?? "");

    try {
      const response = await fetch("/api/contact-scholar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          scholar_profile_id: scholar.id,
          sender_name: senderName,
          sender_email: senderEmail,
          subject,
          message,
          website,
        }),
      });

if (!response.ok) {
  const errorData = await response.json().catch(() => ({}));

  // Handle expected submission rejections without throwing exceptions.
if (response.status === 429 || response.status === 400) {
  setFeedback(
    response.status === 429
      ? errorData.error ||
          "You have submitted too many messages. Please try again later."
      : "Your submission could not be processed. Please refresh the page and try again."
  );
  return;
}

  // Handle other unsuccessful responses.
  throw new Error(
    errorData.error ||
      `Message submission failed (${response.status})`
  );
}

// Successful submission.
setFeedback("Your message has been submitted successfully.");

setSenderName("");
setSenderEmail("");
setSubject("");
setMessage("");

} catch (error) {
  console.error("Contact Scholar submission error:", error);

  setFeedback(
    error instanceof Error
      ? error.message
      : "Message could not be sent. Please try again."
  );
} finally {
  setSending(false);
}
}

  if (loading) {
    return <p className="p-8">Loading scholar information...</p>;
  }

  if (!scholar) {
    return <p className="p-8">Scholar profile not found.</p>;
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">

      <Link
        href={`/profile/${id}`}
        className="text-yellow-600 font-semibold hover:underline"
      >
        ← Back to Scholar Profile
      </Link>

      <div className="max-w-2xl mx-auto mt-8 bg-white border border-yellow-500 rounded-2xl shadow-sm p-8">

        <h1 className="text-2xl font-bold text-yellow-600 mb-3">
          Contact Scholar
        </h1>

        <p className="text-gray-700 mb-6">
          Send a message to{" "}
          <span className="font-semibold">{scholar.name}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Honeypot field for automated spam detection */}
<div
  aria-hidden="true"
  className="absolute -left-[9999px] top-auto"
>
  <label htmlFor="contact-website">
    Leave this field empty
  </label>

  <input
    id="contact-website"
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    defaultValue=""
  />
</div>

          <div>
            <label className="block font-medium mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full border border-yellow-500 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Your Email
            </label>
            <input
              type="email"
              required
              maxLength={254}
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="w-full border border-yellow-500 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Subject
            </label>
            <input
              type="text"
              required
              maxLength={200}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-yellow-500 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Message
            </label>
            <textarea
              required
              rows={6}
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-yellow-500 rounded-lg px-4 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-800 disabled:opacity-50"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>

          {feedback && (
            <p role="status" aria-live="polite" className="text-sm mt-3">
              {feedback}
            </p>
          )}

        </form>
      </div>
    </main>
  );
}