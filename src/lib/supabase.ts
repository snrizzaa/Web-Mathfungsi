import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Konfigurasi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum diatur.');
}

// Menggunakan session storage bawaan Supabase Auth (bukan manual localStorage data belajar)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Helper konversi username/NISN menjadi email internal Supabase Auth
export const toInternalEmail = (usernameOrNisn: string) =>
  `${usernameOrNisn.trim().toLowerCase()}@mathfungsi.local`;