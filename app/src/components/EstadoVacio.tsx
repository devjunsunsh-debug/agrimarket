import type { ReactNode } from 'react';
import { Icono, type NombreIcono } from './Icono';

export function EstadoVacio({ icono = 'search', titulo, texto, children }: { icono?: NombreIcono; titulo: string; texto?: string; children?: ReactNode }) {
  return (
    <div className="card empty">
      <div className="ico"><Icono nombre={icono} tam={36} /></div>
      <h2>{titulo}</h2>
      {texto && <p className="muted">{texto}</p>}
      {children && <div className="row" style={{ justifyContent: 'center', marginTop: 12 }}>{children}</div>}
    </div>
  );
}

export function Cargando({ texto = 'Cargando…' }: { texto?: string }) {
  return <div className="loading" role="status">{texto}</div>;
}

export function MensajeError({ texto, reintentar }: { texto: string; reintentar?: () => void }) {
  return (
    <div className="alert alert-error" role="alert">
      <Icono nombre="info" tam={18} /><span style={{ flex: 1 }}>{texto}</span>
      {reintentar && <button className="btn btn-text btn-sm" onClick={reintentar}>Reintentar</button>}
    </div>
  );
}
