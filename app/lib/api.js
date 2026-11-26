import { API_URL } from "../config.js";
import { signOut, supabase } from "./supabase.js";

/**
 * Call the Brkeven API as the signed-in user. Returns { ok, status, body }; status 0 means the
 * API couldn't be reached. A 401 means the session is gone: sign out and go to /sign-in.
 */
export async function api(path, { method = "GET", json, form } = {}) {
  const { data } = await supabase.auth.getSession(); // refreshes the token if it's about to expire
  const headers = { Authorization: `Bearer ${data.session?.access_token ?? ""}` };
  let body;
  if (json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(json);
  } else if (form) {
    body = form; // the browser sets the multipart Content-Type
  }
  let resp;
  try {
    resp = await fetch(`${API_URL}${path}`, { method, headers, body });
  } catch {
    return { ok: false, status: 0, body: {} };
  }
  const parsed = await resp.json().catch(() => ({}));
  if (resp.status === 401) {
    await signOut();
  }
  return { ok: resp.ok, status: resp.status, body: parsed };
}

/** A caller-safe message for a failed call. */
export function errorMessage(resp) {
  if (resp.status === 0) return "Couldn’t reach Brkeven. Check your connection and try again.";
  const { detail, errors } = resp.body ?? {};
  if (resp.body?.code === "invalid_input" && errors?.length) {
    // Pydantic prefixes our own validator messages with "Value error, ".
    return errors[0].message.replace(/^Value error, /, "");
  }
  return typeof detail === "string" ? detail : "Something went wrong on our side. Please try again in a moment.";
}
