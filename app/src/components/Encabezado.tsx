import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSesion } from '../hooks/useSesion';
import { iniciales } from '../services/formato';
import { Icono } from './Icono';
import { Logo } from './Logo';

export function Encabezado({ pendientes = 0 }: { pendientes?: number }) {
  const { usuario, cerrarSesion } = useSesion();
  const ir = useNavigate();
  const consumidor = usuario?.rol === 'consumidor';
  return (
    <header className="hdr">
      <div className="wrap">
        <Logo />
        <nav className="nav" aria-label="Principal">
          <NavLink to="/" end>Catálogo</NavLink>
          {consumidor && (
            <NavLink to="/mis-solicitudes">
              Mis solicitudes{pendientes > 0 && <span className="count" aria-label={`${pendientes} pendientes`}>{pendientes}</span>}
            </NavLink>
          )}
          {usuario?.rol === 'productor' && <NavLink to="/productor">Mi panel</NavLink>}
        </nav>
        <div className="right">
          {usuario ? (
            <>
              {consumidor && <Link className="btn btn-secondary btn-sm show-m" to="/mis-solicitudes" aria-label="Mis solicitudes"><Icono nombre="bag" tam={18} />Mis pedidos</Link>}
              {usuario.rol === 'productor' && <Link className="btn btn-secondary btn-sm show-m" to="/productor">Mi panel</Link>}
              <span className="avatar" title={usuario.nombre} aria-label={`Sesión de ${usuario.nombre}`}>{iniciales(usuario.nombre)}</span>
              <button className="btn btn-secondary btn-sm" aria-label="Salir" onClick={() => { cerrarSesion(); ir('/'); }}><Icono nombre="out" tam={18} /><span className="hide-m">Salir</span></button>
            </>
          ) : (
            <Link className="btn btn-primary btn-sm" to="/ingresar">Iniciar sesión</Link>
          )}
        </div>
      </div>
    </header>
  );
}
