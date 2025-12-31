"use client";

import { supabase } from "@/lib/supabase";

export default function Home() {
  const signIn = async () => {
    await supabase.auth.signInWithOtp({
      email: "test@example.com",
    });
  };

  return <button onClick={signIn}>Test Login</button>;
}
