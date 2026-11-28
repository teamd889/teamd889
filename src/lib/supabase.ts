import { createClient } from '@supabase/supabase-js';

// Pinned directly to the ORIGINAL project (where all accounts and chat history
// live). Environment variables are ignored on purpose: the published site kept
// receiving stale/wrong values there, which caused the "table not found in
// schema cache" errors. This is the public key only — safe for frontend code.
const SUPABASE_URL = 'https://zeezrgphnzabsqqvhypn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NtXuAaBLc8rrtTvAu98ZSQ_xr9wROet';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type SupabaseClient = typeof supabase;
