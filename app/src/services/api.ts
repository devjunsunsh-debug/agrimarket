// Punto único de acceso a datos: usa Supabase si hay variables de entorno; si no, almacenamiento local.
import { crearApiLocal } from './localApi';
import { crearApiSupabase } from './supabaseApi';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const clave = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const modoDatos: 'supabase' | 'local' = url && clave && import.meta.env.MODE !== 'test' ? 'supabase' : 'local';
export const api = modoDatos === 'supabase' ? crearApiSupabase(url!, clave!) : crearApiLocal();
