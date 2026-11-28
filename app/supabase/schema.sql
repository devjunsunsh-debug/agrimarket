-- Esquema de base de datos de AgriMarket (PostgreSQL en Supabase).
-- Ejecutar en Supabase → SQL Editor, y después seed.sql.

create table if not exists productores (
  id text primary key,
  nombre text not null,
  finca text not null,
  municipio text not null,
  telefono text not null check (telefono ~ '^3\d{9}$'),
  descripcion text not null default ''
);

create table if not exists productos (
  id text primary key,
  nombre text not null,
  categoria text not null check (categoria in ('Frutas','Verduras','Tubérculos','Lácteos')),
  precio integer not null check (precio > 0),
  unidad text not null check (unidad in ('kg','libra','bulto','unidad')),
  disponible integer not null check (disponible >= 0),
  municipio text not null,
  descripcion text not null default '',
  productor_id text not null references productores(id),
  creado timestamptz not null default now()
);

create table if not exists solicitudes (
  id text primary key default ('s-' || substr(md5(random()::text), 1, 8)),
  numero bigint generated always as identity,
  producto_id text not null references productos(id),
  consumidor_id text not null,
  consumidor_nombre text not null,
  consumidor_telefono text not null check (consumidor_telefono ~ '^3\d{9}$'),
  cantidad integer not null check (cantidad > 0),
  total integer not null default 0,
  fecha_entrega date not null,
  lugar_entrega text not null,
  nota text,
  estado text not null default 'pendiente' check (estado in ('pendiente','aceptada','rechazada','entregada')),
  motivo_rechazo text,
  creada timestamptz not null default now()
);
create index if not exists solicitudes_consumidor_idx on solicitudes (consumidor_id);
create index if not exists solicitudes_producto_idx on solicitudes (producto_id);

-- Regla de negocio en la base de datos: el total se calcula con el precio vigente
-- y no se puede pedir más de lo disponible.
create or replace function calcular_total() returns trigger language plpgsql as $$
declare p productos;
begin
  select * into p from productos where id = new.producto_id;
  if new.cantidad > p.disponible then
    raise exception 'Cantidad mayor a la disponible (%)', p.disponible;
  end if;
  if tg_op = 'INSERT' and new.total = 0 then
    new.total := new.cantidad * p.precio;
  end if;
  return new;
end $$;
drop trigger if exists solicitudes_total on solicitudes;
create trigger solicitudes_total before insert on solicitudes for each row execute function calcular_total();

-- Seguridad a nivel de fila (RLS). El MVP usa cuentas de demostración sin Supabase Auth,
-- por eso la clave pública puede leer el catálogo, crear solicitudes y cambiar su estado.
-- Siguiente iteración: Supabase Auth y políticas por usuario (auth.uid()).
alter table productores enable row level security;
alter table productos enable row level security;
alter table solicitudes enable row level security;

drop policy if exists "catalogo publico" on productores;
create policy "catalogo publico" on productores for select using (true);
drop policy if exists "productos publicos" on productos;
create policy "productos publicos" on productos for select using (true);
drop policy if exists "leer solicitudes" on solicitudes;
create policy "leer solicitudes" on solicitudes for select using (true);
drop policy if exists "crear solicitudes" on solicitudes;
create policy "crear solicitudes" on solicitudes for insert with check (estado = 'pendiente');
drop policy if exists "cambiar estado" on solicitudes;
create policy "cambiar estado" on solicitudes for update using (true)
  with check (estado in ('pendiente','aceptada','rechazada','entregada'));

-- Permisos de la API de datos para la clave pública (anon) y usuarios autenticados.
grant usage on schema public to anon, authenticated;
grant select on productores, productos to anon, authenticated;
grant select, insert, update on solicitudes to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
