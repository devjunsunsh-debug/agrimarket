// Aviso breve (toast) para confirmar acciones: «Solicitud enviada», «Aceptaste la solicitud».
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Icono } from '../components/Icono';

const Ctx = createContext<(texto: string) => void>(() => {});

export function AvisoProvider({ children }: { children: ReactNode }) {
  const [texto, setTexto] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mostrar = useCallback((x: string) => {
    setTexto(x);
    clearTimeout(t.current);
    t.current = setTimeout(() => setTexto(null), 4000);
  }, []);
  return (
    <Ctx.Provider value={mostrar}>
      {children}
      <div aria-live="polite">{texto && <div className="toast" role="status"><Icono nombre="check" />{texto}</div>}</div>
    </Ctx.Provider>
  );
}
export const useAviso = () => useContext(Ctx);
