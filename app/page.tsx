"use client";

import AdinkraheneIcon from "./components/AdinkraheneIcon";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const COLORS = {
  gold: "#C99700",
  green: "#2FAF5A",
  red: "#D63A2F",
};

function NyansapoIcon() {
  return (    
<svg viewBox="0 0 64 64" className="w-10 h-10">
      <rect x="16" y="16" width="32" height="32" fill="none" stroke="#C99700" strokeWidth="3" />
      <line x1="32" y1="16" x2="32" y2="48" stroke="#C99700" strokeWidth="3" />
      <line x1="16" y1="32" x2="48" y2="32" stroke="#C99700" strokeWidth="3" />
      <circle cx="32" cy="32" r="4" fill="#C99700" />
    </svg>
  );
}

function SankofaIcon() {
  return (  
<svg viewBox="0 0 64 64" className="w-10 h-10">
      <path d="M20 36 C20 20 44 20 44 36 C44 48 30 50 30 50" 
            fill="none" stroke="#C99700" strokeWidth="3" />
      <circle cx="44" cy="20" r="5" fill="#C99700" />
    </svg>
  );
}

export default function HomePage() {
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const [contactSending, setContactSending] = useState(false);
  const [contactFeedback, setContactFeedback] = useState("");

  async function handleContactSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (contactSending) return;

    setContactSending(true);
    setContactFeedback("");

    const formData = new FormData(e.currentTarget);
const website = String(formData.get("website") ?? "");

    try {
      const response = await fetch("/api/contact-us", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender_name: contactName,
          sender_email: contactEmail,
          message: contactMessage,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send message."
        );
      }

      setContactFeedback(
        "Your message has been submitted successfully."
      );

      setContactName("");
      setContactEmail("");
      setContactMessage("");

    } catch (error) {
      setContactFeedback(
        error instanceof Error
          ? error.message
          : "Message could not be sent. Please try again."
      );
    } finally {
      setContactSending(false);
    }
  }

  return (

    <div className="p-6 space-y-12 bg-white min-h-screen text-black">

      {/* NAVBAR */}

      {/* HERO */}
      
<motion.section
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="text-center py-12 space-y-6"
>

  <h1 className="text-5xl font-bold text-yellow-600 tracking-wider">
    ADINCRA
  </h1>

  <div className="flex justify-center">
    <AdinkraheneIcon />
  </div>

  <p className="max-w-xl mx-auto text-gray-700">
    African Directory for Interdisciplinary Networking and Collaborative Research and Action — a platform connecting knowledge, community, and transformation.
  </p>

  <Link href="/signup">
    <motion.button
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="px-6 py-2 rounded-xl text-white font-medium hover:opacity-90 transition"
      style={{ backgroundColor: "#C99700" }}
    >
      Join ADINCRA
    </motion.button>
  </Link>

</motion.section>

{/* MISSION */}

<motion.section
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.1 }}
  viewport={{ once: true }}
  className="max-w-3xl mx-auto text-center py-12 space-y-6"
>

  <div className="flex justify-center mb-4">
    <SankofaIcon />
  </div>

  <h2 className="text-2xl font-semibold tracking-wide text-[#C99700]">
    Our Mission
  </h2>

  <p className="text-gray-700 leading-relaxed">
    ADINCRA creates a space where knowledge systems rooted in African traditions
    and global scholarship meet to foster collaboration, reflection, and impactful research.
  </p>

</motion.section>

{/* FEATURES / GRID */}

<section className="py-12">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-5 border border-yellow-600 rounded-2xl shadow-sm hover:shadow-md hover:border-yellow-700 transition"
    >
      <div className="flex justify-center mb-4">
        <NyansapoIcon />
      </div>
      <h3 className="font-semibold text-lg text-center">
        Profiles
      </h3>
      <p className="text-gray-700 leading-relaxed text-center">
        Connect with interdisciplinary scholars and practitioners.
      </p>
    </motion.div>

    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-5 border border-yellow-600 rounded-2xl shadow-sm hover:shadow-md hover:border-yellow-700 transition"
    >
      <div className="flex justify-center mb-4">
        <NyansapoIcon />
      </div>
      <h3 className="font-semibold text-lg text-center">
        Research
      </h3>
      <p className="text-gray-700 leading-relaxed text-center">
        Share and explore collaborative research across disciplines.
      </p>
    </motion.div>

    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-5 border border-yellow-600 rounded-2xl shadow-sm hover:shadow-md hover:border-yellow-700 transition"
    >
      <div className="flex justify-center mb-4">
        <NyansapoIcon />
      </div>
      <h3 className="font-semibold text-lg text-center">
        Collaboration
      </h3>
      <p className="text-gray-700 leading-relaxed text-center">
        Build partnerships grounded in collective knowledge.
      </p>
    </motion.div>

  </div>
</section>

      {/* SUPPORT CTA */}
      
<motion.section
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
  className="text-center py-12 space-y-6"
>

  <h2 className="text-2xl text-yellow-600 font-semibold">
    Support ADINCRA
  </h2>

  <p className="max-w-lg mx-auto text-gray-700 leading-relaxed">
    Join us as a donor, volunteer, or partner in building a global research network grounded in collaboration and knowledge.
  </p>

  <Link href="/get-involved">
    <motion.button
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="px-6 py-2 rounded-xl text-white font-medium hover:opacity-90 transition"
      style={{ backgroundColor: "#C99700" }}
    >
      Get Involved
    </motion.button>
  </Link>

</motion.section>


        {/* CONTACT US */}
<section className="max-w-xl mx-auto py-12 space-y-6">

  <h2 className="text-2xl text-yellow-600 font-semibold text-center">
    Contact Us
  </h2>

  <form
    onSubmit={handleContactSubmit}
    className="space-y-3"
  >
    {/* Honeypot field for spam detection */}
<div
  aria-hidden="true"
  className="absolute -left-[9999px] top-auto"
>
  <label htmlFor="contact-us-website">
    Leave this field empty
  </label>

  <input
    id="contact-us-website"
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    defaultValue=""
  />
</div>

    <input
      type="text"
      required
      maxLength={120}
      value={contactName}
      onChange={(e) => setContactName(e.target.value)}
      className="w-full border border-yellow-600 p-2"
      placeholder="Name"
      aria-label="Your name"
    />

    <input
      type="email"
      required
      maxLength={254}
      value={contactEmail}
      onChange={(e) => setContactEmail(e.target.value)}
      className="w-full border border-yellow-600 p-2"
      placeholder="Email"
      aria-label="Your email address"
    />

    <textarea
      required
      rows={5}
      maxLength={5000}
      value={contactMessage}
      onChange={(e) => setContactMessage(e.target.value)}
      className="w-full border border-yellow-600 p-2"
      placeholder="Message"
      aria-label="Your message"
    />

    <motion.button
      type="submit"
      disabled={contactSending}
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="px-6 py-2 rounded-xl text-white font-medium hover:opacity-90 transition disabled:opacity-50"
      style={{ backgroundColor: "#C99700" }}
    >
      {contactSending ? "Sending..." : "Send Message"}
    </motion.button>

    {contactFeedback && (
      <p
        role="status"
        aria-live="polite"
        className="text-sm text-gray-700"
      >
        {contactFeedback}
      </p>
    )}

  </form>

</section>

    </div>
  );
}