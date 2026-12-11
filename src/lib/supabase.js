import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const looksLikePlaceholder =
  !supabaseUrl ||
  !supabaseAnonKey ||
  supabaseUrl.includes('tu-proyecto') ||
  supabaseUrl.includes('your-project') ||
  supabaseAnonKey.includes('tu-clave');

export const isSupabaseConfigured = Boolean(!looksLikePlaceholder);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/**
 * Resuelve rutas de archivos dentro de /public respetando vite `base` (ej. '/SGM/' en GitHub Pages)
 */
export function resolveAssetUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (/^(https?:)?\/\//i.test(pathOrUrl) || pathOrUrl.startsWith('data:')) {
    return pathOrUrl;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleaned = pathOrUrl.replace(/^\/+/, '');
  if (base !== '/' && cleaned.startsWith(base.replace(/^\/+/, ''))) {
    return `/${cleaned}`;
  }
  return `${base}${cleaned}`;
}
