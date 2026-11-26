import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/+esm";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "../config.js";

// PKCE: the confirmation, Google and reset links come back with ?code=..., which supabase-js
// exchanges for a session on page load (detectSessionInUrl).
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
});

/** Where signed-in users land: the app, on the Create tab. */
export const APP_HOME = "/#create";

export const callbackUrl = () => `${location.origin}/auth/callback/`;

/** The signed-in user, or a redirect to /sign-in. Call at the top of every signed-in page. */
export async function requireUser() {
  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    location.replace("/sign-in/");
    return new Promise(() => {}); // never resolves: the page is leaving
  }
  return data.session.user;
}

export async function signOut() {
  await supabase.auth.signOut(); // scope "global": ends the session on every device
  location.replace("/sign-in/");
}

/** Starts the Google redirect. Resolves to an error message only if it couldn't start. */
export async function continueWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callbackUrl() } });
  return error ? "Google sign-in isn’t available right now. Use your email instead." : null;
}
