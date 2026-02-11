import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Use createClient from @supabase/supabase-js directly.
// Do NOT use createBrowserClient from @supabase/ssr — it causes
// getUser/getSession/setSession to hang indefinitely (v0.8.0 bug).

let _supabase: SupabaseClient | null = null;

export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    if (!_supabase) {
      _supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
    }
    return Reflect.get(_supabase, prop);
  },
});
