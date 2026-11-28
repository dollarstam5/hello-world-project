import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { getClientEnvironment } from "@/config/env.public";

function createPublicClient() {
  const { supabaseUrl, supabasePublishableKey } = getClientEnvironment();
  const fetchWithPublicKey: typeof fetch = (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined,
    );
    if (init?.headers) {
      new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    }
    if (
      (supabasePublishableKey.startsWith("sb_publishable_") ||
        supabasePublishableKey.startsWith("sb_secret_")) &&
      headers.get("Authorization") === `Bearer ${supabasePublishableKey}`
    ) {
      headers.delete("Authorization");
    }
    headers.set("apikey", supabasePublishableKey);
    return fetch(input, { ...init, headers });
  };

  return createClient<Database>(supabaseUrl, supabasePublishableKey, {
    global: { fetch: fetchWithPublicKey },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

let client: ReturnType<typeof createPublicClient> | undefined;

/**
 * Anonymous-only client for public profile reads. It deliberately does not
 * hydrate the signed-in user's session, so the anon RLS policy is always used.
 */
export const publicProfileSupabase = new Proxy(
  {} as ReturnType<typeof createPublicClient>,
  {
    get(_, property, receiver) {
      if (!client) client = createPublicClient();
      return Reflect.get(client, property, receiver);
    },
  },
);
