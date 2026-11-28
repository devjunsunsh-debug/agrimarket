# AgriMarket · MVP (Actividad 3)

Plataforma web que conecta a productores agrícolas de la Sabana de Bogotá con consumidores finales.
Este MVP implementa la funcionalidad principal: **solicitud de compra de punta a punta**.

| Rol | Qué puede hacer |
|---|---|
| Consumidora (Laura) | Buscar y filtrar el catálogo, ver el detalle, **enviar una solicitud de compra** y seguir su estado en «Mis solicitudes». |
| Productor (Hernando) | Ver indicadores, **aceptar o rechazar (con motivo)** solicitudes, contactar por WhatsApp y marcar como entregada. |

- **Sitio desplegado:** ver enlace en la descripción del repositorio.
- **Prototipo en Figma (Actividad 2):** https://www.figma.com/design/vsD04qbmuR0aNewIEYMH69
- **Datos:** todos los datos son **simulados** (proyecto académico).

## Tecnologías

React 19 + TypeScript + Vite · React Router · Supabase (PostgreSQL + API REST con RLS) · Vitest + Testing Library · Vercel.

## Estructura

```
src/
  styles/      tokens.css (tokens del UI Kit de Figma) y global.css
  types/       tipos del dominio (Producto, Solicitud, Usuario…)
  data/        datos simulados (semilla)
  services/    acceso a datos (Supabase y respaldo local), reglas y formato
  hooks/       estado y lógica reutilizable (sesión, productos, solicitudes, avisos)
  components/  piezas reutilizables (Encabezado, TarjetaProducto, InsigniaEstado…)
  pages/       consumidor/ y productor/ (una página por pantalla del prototipo)
  tests/       pruebas unitarias
supabase/      schema.sql (tablas, regla del total, RLS) y seed.sql (datos simulados)
```

## Cómo ejecutarlo

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # pruebas unitarias
npm run build    # versión de producción en dist/
```

Cuentas de demostración (se eligen en «Iniciar sesión»): Laura Martínez (consumidora) y Hernando Rodríguez (productor).

## Ramas

`main` (versión estable) · `camilo` (Cristian Camilo Alvarado Beltrán) · `carlos` (Carlos Mario Grisales Marín).
