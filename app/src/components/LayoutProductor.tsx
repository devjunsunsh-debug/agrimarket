import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSesion } from '../hooks/useSesion';
import { iniciales } from '../services/formato';
import { Icono } from './Icono';
import { Logo, MarcaLogo } from './Logo';

/** Estructura del panel del productor: menú lateral en escritorio y menú inferior en móvil. */
export function LayoutProductor({ titulo, pendientes, children }: { titulo: string; pendientes: number; children: ReactNode }) {
  const { usuario, cerrarSesion } = useSesion();
  const ir = useNavigate();
  const salir = () => { cerrarSesion(); ir('/'); };
  const items = [
    { a: '/productor', icono: 'home' as const, texto: 'Panel', fin: true },
    { a: '/productor/solicitudes', icono: 'inbox' as const, texto: 'Solicitudes', cuenta: pendientes },
  ];
  return (
    <div className="app">
      <aside className="side" aria-label="Menú del productor">
        <Logo a="/productor" />
        {items.map((i) => (
          <NavLink key={i.a} to={i.a} end={i.fin} className={({ isActive }) => 'item' + (isActive ? ' active' : '')}>
            <Icono nombre={i.icono} />{i.texto}{!!i.cuenta && <span className="count">{i.cuenta}</span>}
          </NavLink>
        ))}
        <NavLink to="/" className="item"><Icono nombre="eye" />Ver catálogo</NavLink>
        <button className="item" onClick={salir}><Icono nombre="out" />Salir</button>
        <div className="who">
          <span className="avatar">{iniciales(usuario?.nombre ?? '')}</span>
          <div style={{ lineHeight: 1.25 }}><div style={{ fontWeight: 600, fontSize: 14 }}>{usuario?.nombre}</div><div className="xs muted">Finca El Rosal</div></div>
        </div>
      </aside>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="mtop"><MarcaLogo /><b style={{ fontSize: 17 }}>{titulo}</b></div>
        <main className="main">{children}</main>
      </div>
      <nav className="bnav" aria-label="Menú inferior">
        {items.map((i) => (
          <NavLink key={i.a} to={i.a} end={i.fin} className={({ isActive }) => (isActive ? 'active' : '')}><Icono nombre={i.icono} tam={24} />{i.texto}</NavLink>
        ))}
        <button onClick={salir}><Icono nombre="out" tam={24} />Salir</button>
      </nav>
    </div>
  );
}
