import { useEffect, useRef, type ReactNode } from 'react';

export function Modal({ titulo, children, alCerrar }: { titulo: string; children: ReactNode; alCerrar: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('textarea, input, button')?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && alCerrar();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [alCerrar]);
  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" ref={ref}>
        <h2 id="modal-titulo" style={{ fontSize: 22, marginBottom: 8 }}>{titulo}</h2>
        {children}
      </div>
    </div>
  );
}
