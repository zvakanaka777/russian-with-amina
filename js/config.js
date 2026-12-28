/* Learn with Amina — accounts settings.
   Leave supabaseUrl empty → the site works without accounts (progress stays on the device).
   Fill both values from Supabase → Project Settings → API (or "Connect"):
     supabaseUrl  = Project URL, like https://abcdefgh.supabase.co
     supabaseKey  = the PUBLIC key: "publishable" (sb_publishable_…) or "anon".
   ⚠️ NEVER put the "secret" / "service_role" key here — it would give anyone full access. */
window.RWA_CONFIG = {
  supabaseUrl: "https://nogtveknzltedlznoncm.supabase.co",
  supabaseKey: "sb_publishable_YBn0viDTzrs8d08tUSadcg_3_2mZB0T",
  requireLogin: false,  /* false = anyone can open the site (progress stays on their device until they sign in); true = only logged-in students */
  paywall: false,       /* false = everything is free for anyone with an account. true = 7-day trial, then the "Хочу продолжить" page (for the future subscription) */
  guestFree: { theory: 2, practice: 2 },  /* without an account: how many rules a guest can read / exercises finish before "create a free account" */
  bookingUrl: ""        /* link for "Book a lesson with Amina" (e.g. your Preply profile). Empty = the button is hidden. */
};
