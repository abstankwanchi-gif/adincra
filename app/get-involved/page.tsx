"use client";

import Link from "next/link";
import { useState } from "react";

export default function GetInvolvedPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [supportType, setSupportType] = useState("");
  const [message, setMessage] = useState("");

  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (sending) return;

    setSending(true);
setFeedback("");

const formData = new FormData(e.currentTarget);
const website = String(formData.get("website") ?? "");

try {
      const response = await fetch("/api/get-involved", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender_name: name,
          sender_email: email,
          organization: organization || null,
          support_type: supportType,
          message,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit your interest."
        );
      }

      setFeedback(
        "Thank you for your interest in supporting ADINCRA. Your message has been submitted successfully."
      );

      setName("");
      setEmail("");
      setOrganization("");
      setSupportType("");
      setMessage("");

    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Submission failed. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">

      <Link
        href="/"
        className="text-yellow-700 font-semibold hover:underline"
      >
        ← Back to Homepage
      </Link>

      <div className="max-w-2xl mx-auto mt-8 bg-white border border-yellow-600 rounded-2xl shadow-sm p-8">

        <h1 className="text-2xl font-bold text-yellow-700 mb-4">
          Support ADINCRA / Get Involved
        </h1>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Help build a global network connecting African scholars,
          institutions, and communities. Whether through financial
          support, partnership, collaboration, or volunteering,
          your contribution can help advance ADINCRA&apos;s mission.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Honeypot field for automated spam detection */}
<div
  aria-hidden="true"
  className="absolute -left-[9999px] top-auto"
>
  <label htmlFor="get-involved-website">
    Leave this field empty
  </label>

  <input
    id="get-involved-website"
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    defaultValue=""
  />
</div>

          <div>
            <label htmlFor="support-name" className="block font-medium mb-1">
              Your Name
            </label>
            <input
              id="support-name"
              type="text"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-yellow-600 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="support-email" className="block font-medium mb-1">
              Your Email
            </label>
            <input
              id="support-email"
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-yellow-600 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="support-organization" className="block font-medium mb-1">
              Organization (Optional)
            </label>
            <input
              id="support-organization"
              type="text"
              maxLength={200}
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="w-full border border-yellow-600 rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="support-type" className="block font-medium mb-1">
              Type of Support
            </label>
            <select
              id="support-type"
              required
              value={supportType}
              onChange={(e) => setSupportType(e.target.value)}
              className="w-full border border-yellow-600 rounded-lg px-4 py-2 bg-white"
            >
              <option value="">Select an option</option>
              <option value="Financial Support">Financial Support</option>
              <option value="Institutional Partnership">Institutional Partnership</option>
              <option value="Research Collaboration">Research Collaboration</option>
              <option value="Volunteering">Volunteering</option>
              <option value="Other Support">Other Support</option>
            </select>
          </div>

          <div>
            <label htmlFor="support-message" className="block font-medium mb-1">
              Your Message
            </label>
            <textarea
              id="support-message"
              required
              rows={6}
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-yellow-600 rounded-lg px-4 py-2"
              placeholder="Tell us how you would like to support ADINCRA..."
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-800 disabled:opacity-50"
          >
            {sending ? "Submitting..." : "Submit Interest"}
          </button>

          {feedback && (
            <p role="status" aria-live="polite" className="text-sm text-gray-700">
              {feedback}
            </p>
          )}

        </form>
      </div>
    </main>
  );
}