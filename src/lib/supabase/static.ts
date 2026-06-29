import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

/** Cookie-free client for SSG/ISR and other build-time reads. */
export function createStaticClient() {
  const env = getSupabasePublicEnv();
  if (!env) {
    return null;
  }

  return createSupabaseClient(env.url, env.anonKey);
}
