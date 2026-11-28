import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSesion } from '../hooks/useSesion';
import type { Rol } from '../types';

/** Si no hay sesión con el rol pedido, lleva al inicio de sesión y luego regresa aquí. */
export function RutaProtegida({ rol, children }: { rol: Rol; children: ReactNode }) {
  const { usuario } = useSesion();
  const loc = useLocation();
  if (!usuario || usuario.rol !== rol) return <Navigate to="/ingresar" replace state={{ volver: loc.pathname, rol }} />;
  return <>{children}</>;
}
