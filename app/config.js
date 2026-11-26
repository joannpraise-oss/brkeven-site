// Public by design: the publishable key and the Turnstile site key are meant to be in the page.
// Never put the service role key (or any sb_secret_ key) here.
export const SUPABASE_URL = "https://ubpoqhapwkvaesllwlrh.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_BHUWjER2C3-xGDW1ikXxNQ_1MWYMJn5"; // Supabase → Settings → API Keys → publishable
// Cloudflare → Turnstile → site key. Empty = no CAPTCHA widget (only while Supabase's CAPTCHA protection is off).
export const TURNSTILE_SITE_KEY = "";

// On localhost the pages talk to a local backend (uvicorn main:app --reload), everywhere else to Railway.
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
export const API_URL = LOCAL ? "http://localhost:8000" : "https://agentic-marketing-system-production.up.railway.app";
