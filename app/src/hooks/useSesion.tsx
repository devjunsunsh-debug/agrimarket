// Sesión de demostración: el MVP usa cuentas simuladas (Laura consumidora, Hernando productor).
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { USUARIOS } from '../data/semilla';
import type { Usuario } from '../types';

const CLAVE = 'agrimarket.sesion.v1';

interface Sesion {
  usuario: Usuario | null;
  iniciarSesion: (correo: string) => Usuario | null;
  cerrarSesion: () => void;
}
const Ctx = createContext<Sesion | null>(null);

function leerSesion(): Usuario | null {
  try {
    const id = localStorage.getItem(CLAVE);
    return USUARIOS.find((u) => u.id === id) ?? null;
  } catch { return null; }
}

export function SesionProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(leerSesion);
  const iniciarSesion = useCallback((correo: string) => {
    const u = USUARIOS.find((x) => x.correo === correo.trim().toLowerCase()) ?? null;
    if (u) { setUsuario(u); try { localStorage.setItem(CLAVE, u.id); } catch { /* nada */ } }
    return u;
  }, []);
  const cerrarSesion = useCallback(() => {
    setUsuario(null);
    try { localStorage.removeItem(CLAVE); } catch { /* nada */ }
  }, []);
  const valor = useMemo(() => ({ usuario, iniciarSesion, cerrarSesion }), [usuario, iniciarSesion, cerrarSesion]);
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useSesion(): Sesion {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSesion debe usarse dentro de <SesionProvider>');
  return c;
}
