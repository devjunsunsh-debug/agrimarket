import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Icono } from '../components/Icono';
import { Logo } from '../components/Logo';
import { USUARIOS } from '../data/semilla';
import { useSesion } from '../hooks/useSesion';

/** P05 · Inicio de sesión con cuentas de demostración (no se piden contraseñas reales). */
export default function Ingresar() {
  const { iniciarSesion } = useSesion();
  const ir = useNavigate();
  const loc = useLocation() as { state?: { volver?: string; rol?: string } };
  const [correo, setCorreo] = useState(loc.state?.rol === 'productor' ? USUARIOS[1].correo : USUARIOS[0].correo);
  const [error, setError] = useState(false);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const u = iniciarSesion(correo);
    if (!u) { setError(true); return; }
    const volver = loc.state?.volver;
    ir(volver && (u.rol === 'productor') === volver.startsWith('/productor') ? volver : u.rol === 'productor' ? '/productor' : '/', { replace: true });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="wrap" style={{ paddingTop: 24 }}><Logo /></div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
        <form className="card" style={{ width: 460, maxWidth: '100%', padding: 36 }} onSubmit={enviar} noValidate>
          <h1 style={{ fontSize: 28 }}>Inicia sesión</h1>
          <p className="muted" style={{ margin: '6px 0 24px' }}>Elige una cuenta de demostración para probar el MVP.</p>
          {error && <div className="alert alert-error" role="alert" style={{ marginBottom: 16 }}><Icono nombre="info" tam={18} />No encontramos esa cuenta. Elige una de las cuentas de demostración.</div>}
          <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
            <legend className="field-label">¿Cómo quieres entrar?</legend>
            <div className="stack" style={{ marginTop: 8 }}>
              {USUARIOS.map((u) => (
                <label key={u.id} className="card row" style={{ padding: 14, gap: 12, cursor: 'pointer', borderColor: correo === u.correo ? 'var(--color-primary-600)' : undefined, boxShadow: correo === u.correo ? '0 0 0 2px var(--color-primary-600)' : undefined }}>
                  <input type="radio" name="cuenta" value={u.correo} checked={correo === u.correo} onChange={() => { setCorreo(u.correo); setError(false); }} style={{ width: 20, height: 20, accentColor: 'var(--color-primary-600)' }} />
                  <span style={{ flex: 1 }}><b>{u.nombre}</b><br /><span className="small muted">{u.rol === 'consumidor' ? 'Consumidora · compra productos' : 'Productor · Finca El Rosal'}</span></span>
                  <Icono nombre={u.rol === 'consumidor' ? 'bag' : 'box'} tam={24} color="var(--color-primary-600)" />
                </label>
              ))}
            </div>
          </fieldset>
          <button className="btn btn-primary btn-block" style={{ marginTop: 24 }}>Entrar</button>
          <p className="demo-note" style={{ marginTop: 16 }}>MVP académico: cuentas y datos simulados. El registro con correo y contraseña queda para la siguiente iteración.</p>
        </form>
      </div>
    </div>
  );
}
