"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleSignup(e: any) {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    emailRedirectTo: `${window.location.origin}/auth/callback`,
  },
});

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email to confirm signup!");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"> 
    <form onSubmit={handleSignup}
  className="w-full max-w-md mx-auto p-6 space-y-4"
>

      <h1 className="text-2xl font-bold text-gray-500 text-center">Join ADINCRA</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded border border-yellow-600 p-3 text-base"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 w-full border-yellow-700"
      />

      <button
  type="submit"
  className="w-full rounded bg-yellow-600 px-4 py-3 font-semibold text-white"
>
        Sign Up
      </button>
    </form> 
    </div>
  );
}