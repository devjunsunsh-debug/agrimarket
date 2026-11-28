import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';
import type { EstadoSolicitud, Solicitud } from '../types';

/** Carga las solicitudes de un consumidor o de un productor y permite cambiar su estado. */
export function useSolicitudes(tipo: 'consumidor' | 'productor', id: string | undefined) {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(() => {
    if (!id) return;
    setCargando(true); setError(null);
    const p = tipo === 'consumidor' ? api.solicitudesDeConsumidor(id) : api.solicitudesDeProductor(id);
    p.then(setSolicitudes).catch((e: Error) => setError(e.message)).finally(() => setCargando(false));
  }, [tipo, id]);
  useEffect(cargar, [cargar]);

  const cambiarEstado = useCallback(async (sid: string, estado: EstadoSolicitud, motivo?: string) => {
    const act = await api.cambiarEstado(sid, estado, motivo);
    setSolicitudes((l) => l.map((s) => (s.id === sid ? { ...s, ...act } : s)));
    return act;
  }, []);

  return { solicitudes, cargando, error, recargar: cargar, cambiarEstado };
}
