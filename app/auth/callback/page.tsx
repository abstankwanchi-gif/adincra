"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    async function handleCallback() {
      const { data: userData } = await supabase.auth.getUser();

      if (userData.user) {
        await supabase
          .from("users")
          .upsert({
            id: userData.user.id,
            email: userData.user.email,
            role: "user",
          });
      }

      router.push("/contact");
    }

    handleCallback();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Signing you in...</p>
    </div>
  );
}