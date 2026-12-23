"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function AuthCallback() {
  const router = useRouter();

  const [message, setMessage] = useState(
    "Confirming your ADINCRA account..."
  );

  useEffect(() => {
    let active = true;

    async function handleCallback() {
      try {
        const params = new URLSearchParams(window.location.search);
        const hashParams = new URLSearchParams(
          window.location.hash.substring(1)
        );

        const callbackError =
          params.get("error_description") ||
          params.get("error") ||
          hashParams.get("error_description") ||
          hashParams.get("error");

        if (callbackError) {
          if (active) {
            setMessage(
              "Email confirmation failed. Please request a new confirmation link."
            );
          }
          return;
        }

        const code = params.get("code");

        if (code) {
          const { error } =
            await supabase.auth.exchangeCodeForSession(code);

          if (error) {
            throw error;
          }
        }

        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
          if (active) {
            setMessage(
              "Unable to verify your account. Please try logging in."
            );
          }
          return;
        }

        if (active) {
          setMessage("Account confirmed. Redirecting...");
          router.replace("/dashboard");
        }
      } catch (error) {
        console.error("Authentication callback failed:", error);

        if (active) {
          setMessage(
            "Authentication could not be completed. Please try logging in."
          );
        }
      }
    }

    handleCallback();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md p-6 text-center">
        <h1 className="text-2xl text-gray-500 font-bold">
          ADINCRA Account Confirmation
        </h1>

        <p className="mt-4 text-sm text-gray-600" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}