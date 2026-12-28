
// KICKORA SCOUTING V2.0
// Supabase public configuration

const SUPABASE_URL = 'https://aslfdijpqjvlkdckfchy.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_kiNYaN5VDbf1RTDOHYGhOw_MWoxQl1z';

const kickoraSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
