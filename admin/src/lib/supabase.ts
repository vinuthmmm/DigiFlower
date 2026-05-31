import { createClient } from '@supabase/supabase-js';

// Setup types for Supabase if needed, or fallback safely
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Single entrypoint check to determine if Supabase is active
export const isSupabaseConfigured = (): boolean => {
  return supabaseUrl.length > 0 && supabaseAnonKey.length > 0;
};

// Create client conditionally
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

if (!isSupabaseConfigured()) {
  if (typeof window !== 'undefined') {
    console.info(
      '%cDigiBouquet: Database running in Dual-Mode (localStorage Fallback). Setup NEXT_PUBLIC_SUPABASE_URL in .env to use live Postgres database.',
      'color: #db2777; font-weight: bold; font-size: 11px;'
    );
  }
}
