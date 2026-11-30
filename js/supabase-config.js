/**
 * ============================================================================
 * KONFIGURASI SUPABASE — PORTOFOLIO SALSABILLA DHEAWAN SHENZA
 * ============================================================================
 * Cara mengisi:
 * 1. Buka Supabase Dashboard -> Project Settings -> API
 * 2. Salin "Project URL" ke properti `url`
 * 3. Salin "anon / public key" ke properti `anonKey`
 *    (Anon Key memang aman diletakkan di frontend selama RLS aktif di schema.sql)
 */
window.SUPABASE_CONFIG = {
  url: '', // Contoh: 'https://abcdefghijklmno.supabase.co'
  anonKey: '', // Contoh: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  storageBucket: 'portfolio-media',
};

window.isSupabaseConfigured = function isSupabaseConfigured() {
  const cfg = window.SUPABASE_CONFIG || {};
  return Boolean(
    cfg.url &&
      cfg.anonKey &&
      cfg.url.startsWith('https://') &&
      cfg.anonKey.length > 20
  );
};

window.createPortfolioSupabaseClient = function createPortfolioSupabaseClient() {
  if (!window.isSupabaseConfigured()) return null;
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    return null;
  }
  const { url, anonKey } = window.SUPABASE_CONFIG;
  return window.supabase.createClient(url, anonKey);
};
