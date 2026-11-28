import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Producto } from '../types';

export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cargar = useCallback(() => {
    setCargando(true); setError(null);
    api.listarProductos().then(setProductos).catch((e: Error) => setError(e.message)).finally(() => setCargando(false));
  }, []);
  useEffect(cargar, [cargar]);
  return { productos, cargando, error, recargar: cargar };
}

export function useProducto(id: string | undefined) {
  const [producto, setProducto] = useState<Producto | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!id) return;
    setCargando(true);
    api.obtenerProducto(id).then(setProducto).catch((e: Error) => setError(e.message)).finally(() => setCargando(false));
  }, [id]);
  return { producto, cargando, error };
}
