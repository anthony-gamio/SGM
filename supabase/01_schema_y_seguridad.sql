-- =============================================================================
-- PARROQUIA SAN GREGORIO MAGNO – MANGOMARCA (Diócesis de Chosica · Vicaría III)
-- Archivo 01: Esquema de Base de Datos y Políticas de Seguridad (RLS)
-- Ejecutar en Supabase -> SQL Editor
-- =============================================================================

create extension if not exists "pgcrypto";

-- Función auxiliar para actualizar automáticamente `updated_at`
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. ESTADO DE LA PARROQUIA, AVISO EN VIVO Y HORARIOS EDITABLES (fila única id=1)
--    Lectura pública | Edición solo usuarios autenticados (Secretaría / Párroco)
-- -----------------------------------------------------------------------------
create table if not exists public.estado_parroquia (
  id integer primary key default 1 check (id = 1),
  templo_abierto boolean not null default true,
  santisimo_expuesto boolean not null default true,
  despacho_abierto boolean not null default true,
  aviso_activo boolean not null default true,
  aviso_portada text not null default '',
  horario_despacho text not null default 'Lunes a viernes, 5:00 p. m. – 7:00 p. m.',
  horario_despacho_corto text not null default '5:00 p. m. – 7:00 p. m.',
  misas_dominicales text not null default '8:00 a. m. · 9:30 a. m. · 12:00 m. · 7:00 p. m.',
  misas_diarias text not null default 'Martes a sábado: 7:00 p. m. (Lunes: Celebración de la Palabra 7:00 p. m.)',
  confesiones text not null default 'Martes a viernes: 6:15 p. m. – 6:50 p. m. (antes de Misa) o agendando cita',
  adoracion text not null default 'Jueves Eucarístico: 5:45 p. m. – 7:00 p. m. · Capilla del Santísimo abierta a diario',
  imagen_portada text not null default 'fachada-sgm.jpg',
  tiempo_liturgico text not null default 'Tiempo de Adviento',
  frase_liturgica text not null default '«Preparad el camino del Señor, allanad sus senderos.» (Lc 3, 4)',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_estado_parroquia_updated on public.estado_parroquia;
create trigger trg_estado_parroquia_updated
  before update on public.estado_parroquia
  for each row execute function public.set_updated_at();

alter table public.estado_parroquia enable row level security;

drop policy if exists "estado_parroquia_select_public" on public.estado_parroquia;
create policy "estado_parroquia_select_public"
  on public.estado_parroquia for select
  to anon, authenticated
  using (true);

drop policy if exists "estado_parroquia_write_auth" on public.estado_parroquia;
create policy "estado_parroquia_write_auth"
  on public.estado_parroquia for all
  to authenticated
  using (true)
  with check (true);

-- -----------------------------------------------------------------------------
-- 2. EVENTOS DEL CALENDARIO PARROQUIAL
--    Lectura pública | CRUD completo solo usuarios autenticados
-- -----------------------------------------------------------------------------
create table if not exists public.eventos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  fecha text not null,
  hora text not null default '',
  lugar text not null default 'Templo Principal',
  categoria text not null check (
    categoria in (
      'Liturgia',
      'Jóvenes y Misión',
      'Catequesis',
      'Acompañamiento Familiar',
      'Solidaridad'
    )
  ),
  descripcion text not null default '',
  destacar_jovenes boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.eventos enable row level security;

drop policy if exists "eventos_select_public" on public.eventos;
create policy "eventos_select_public"
  on public.eventos for select
  to anon, authenticated
  using (true);

drop policy if exists "eventos_write_auth" on public.eventos;
create policy "eventos_write_auth"
  on public.eventos for all
  to authenticated
  using (true)
  with check (true);

-- -----------------------------------------------------------------------------
-- 3. SOLICITUDES DE TRÁMITES (ACTAS Y PARTIDAS)
--    Inserción pública (cualquier feligrés) | Lectura y actualización solo autenticados
-- -----------------------------------------------------------------------------
create table if not exists public.solicitudes_tramites (
  id uuid primary key default gen_random_uuid(),
  tipo_acta text not null,
  nombre_titular text not null default '',
  nombre_solicitante text not null,
  fecha_aprox text not null,
  padres_o_conyuge text not null default '',
  correo text not null,
  whatsapp text not null,
  observaciones text not null default '',
  estado text not null default 'Pendiente' check (estado in ('Pendiente', 'En atención', 'Listo')),
  created_at timestamptz not null default now()
);

alter table public.solicitudes_tramites enable row level security;

drop policy if exists "solicitudes_tramites_insert_public" on public.solicitudes_tramites;
create policy "solicitudes_tramites_insert_public"
  on public.solicitudes_tramites for insert
  to anon, authenticated
  with check (true);

drop policy if exists "solicitudes_tramites_manage_auth" on public.solicitudes_tramites;
create policy "solicitudes_tramites_manage_auth"
  on public.solicitudes_tramites for select
  to authenticated
  using (true);

drop policy if exists "solicitudes_tramites_update_auth" on public.solicitudes_tramites;
create policy "solicitudes_tramites_update_auth"
  on public.solicitudes_tramites for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "solicitudes_tramites_delete_auth" on public.solicitudes_tramites;
create policy "solicitudes_tramites_delete_auth"
  on public.solicitudes_tramites for delete
  to authenticated
  using (true);

-- -----------------------------------------------------------------------------
-- 4. LISTA "AVÍSAME" (INSCRIPCIONES SACRAMENTALES)
--    Inserción pública | Lectura solo autenticados
-- -----------------------------------------------------------------------------
create table if not exists public.lista_avisame (
  id uuid primary key default gen_random_uuid(),
  sacramento text not null,
  nombre text not null,
  correo text not null,
  whatsapp text not null,
  created_at timestamptz not null default now()
);

alter table public.lista_avisame enable row level security;

drop policy if exists "lista_avisame_insert_public" on public.lista_avisame;
create policy "lista_avisame_insert_public"
  on public.lista_avisame for insert
  to anon, authenticated
  with check (true);

drop policy if exists "lista_avisame_select_auth" on public.lista_avisame;
create policy "lista_avisame_select_auth"
  on public.lista_avisame for select
  to authenticated
  using (true);

drop policy if exists "lista_avisame_delete_auth" on public.lista_avisame;
create policy "lista_avisame_delete_auth"
  on public.lista_avisame for delete
  to authenticated
  using (true);

-- -----------------------------------------------------------------------------
-- 5. CONSULTAS Y BUZÓN PARROQUIAL (INTENCIONES DE ORACIÓN Y MENSAJES)
--    Inserción pública | Lectura y edición solo autenticados
-- -----------------------------------------------------------------------------
create table if not exists public.consultas_buzon (
  id uuid primary key default gen_random_uuid(),
  tipo text not null default 'Consulta General',
  nombre text not null,
  contacto text not null default '',
  correo text not null default '',
  whatsapp text not null default '',
  mensaje text not null,
  estado text not null default 'Pendiente' check (estado in ('Pendiente', 'En atención', 'Listo')),
  created_at timestamptz not null default now()
);

alter table public.consultas_buzon enable row level security;

drop policy if exists "consultas_buzon_insert_public" on public.consultas_buzon;
create policy "consultas_buzon_insert_public"
  on public.consultas_buzon for insert
  to anon, authenticated
  with check (true);

drop policy if exists "consultas_buzon_select_auth" on public.consultas_buzon;
create policy "consultas_buzon_select_auth"
  on public.consultas_buzon for select
  to authenticated
  using (true);

drop policy if exists "consultas_buzon_update_auth" on public.consultas_buzon;
create policy "consultas_buzon_update_auth"
  on public.consultas_buzon for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "consultas_buzon_delete_auth" on public.consultas_buzon;
create policy "consultas_buzon_delete_auth"
  on public.consultas_buzon for delete
  to authenticated
  using (true);

-- -----------------------------------------------------------------------------
-- 6. JORNADAS DE TRABAJO / CONVOCATORIAS Y VOLUNTARIOS (MÓDULO COMUNIDAD VIVA)
--    Jornadas: lectura pública, CRUD autenticados
--    Inscripciones: inserción pública, lectura/gestión autenticados
-- -----------------------------------------------------------------------------
create table if not exists public.jornadas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  etiqueta text not null default 'Jornada de Trabajo',
  fecha_hora text not null,
  lugar text not null default 'Atrio Parroquial',
  descripcion text not null default '',
  meta_voluntarios integer not null default 20 check (meta_voluntarios > 0),
  base_inscritos integer not null default 0 check (base_inscritos >= 0),
  activa boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.jornadas enable row level security;

drop policy if exists "jornadas_select_public" on public.jornadas;
create policy "jornadas_select_public"
  on public.jornadas for select
  to anon, authenticated
  using (true);

drop policy if exists "jornadas_write_auth" on public.jornadas;
create policy "jornadas_write_auth"
  on public.jornadas for all
  to authenticated
  using (true)
  with check (true);

create table if not exists public.inscripciones_jornadas (
  id uuid primary key default gen_random_uuid(),
  jornada_id uuid not null references public.jornadas(id) on delete cascade,
  nombre text not null,
  etapa_edad text not null default 'Joven (18–29)',
  whatsapp text not null,
  nota text not null default '',
  created_at timestamptz not null default now()
);

alter table public.inscripciones_jornadas enable row level security;

drop policy if exists "inscripciones_jornadas_insert_public" on public.inscripciones_jornadas;
create policy "inscripciones_jornadas_insert_public"
  on public.inscripciones_jornadas for insert
  to anon, authenticated
  with check (true);

drop policy if exists "inscripciones_jornadas_select_auth" on public.inscripciones_jornadas;
create policy "inscripciones_jornadas_select_auth"
  on public.inscripciones_jornadas for select
  to authenticated
  using (true);

drop policy if exists "inscripciones_jornadas_delete_auth" on public.inscripciones_jornadas;
create policy "inscripciones_jornadas_delete_auth"
  on public.inscripciones_jornadas for delete
  to authenticated
  using (true);

-- -----------------------------------------------------------------------------
-- 7. CITAS PASTORALES ("CONVERSAR CON EL PADRE") E INTERÉS EN PASTORALES
--    Inserción pública | Lectura y seguimiento solo autenticados
-- -----------------------------------------------------------------------------
create table if not exists public.citas_pastorales (
  id uuid primary key default gen_random_uuid(),
  motivo text not null,
  nombre text not null,
  whatsapp text not null,
  correo text not null default '',
  horario_preferido text not null,
  mensaje text not null default '',
  estado text not null default 'Pendiente' check (estado in ('Pendiente', 'En atención', 'Listo')),
  created_at timestamptz not null default now()
);

alter table public.citas_pastorales enable row level security;

drop policy if exists "citas_pastorales_insert_public" on public.citas_pastorales;
create policy "citas_pastorales_insert_public"
  on public.citas_pastorales for insert
  to anon, authenticated
  with check (true);

drop policy if exists "citas_pastorales_select_auth" on public.citas_pastorales;
create policy "citas_pastorales_select_auth"
  on public.citas_pastorales for select
  to authenticated
  using (true);

drop policy if exists "citas_pastorales_update_auth" on public.citas_pastorales;
create policy "citas_pastorales_update_auth"
  on public.citas_pastorales for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "citas_pastorales_delete_auth" on public.citas_pastorales;
create policy "citas_pastorales_delete_auth"
  on public.citas_pastorales for delete
  to authenticated
  using (true);

create table if not exists public.inscripciones_pastorales (
  id uuid primary key default gen_random_uuid(),
  grupo_pastoral text not null,
  nombre text not null,
  edad text not null default '',
  whatsapp text not null,
  nota text not null default '',
  created_at timestamptz not null default now()
);

alter table public.inscripciones_pastorales enable row level security;

drop policy if exists "inscripciones_pastorales_insert_public" on public.inscripciones_pastorales;
create policy "inscripciones_pastorales_insert_public"
  on public.inscripciones_pastorales for insert
  to anon, authenticated
  with check (true);

drop policy if exists "inscripciones_pastorales_select_auth" on public.inscripciones_pastorales;
create policy "inscripciones_pastorales_select_auth"
  on public.inscripciones_pastorales for select
  to authenticated
  using (true);

drop policy if exists "inscripciones_pastorales_delete_auth" on public.inscripciones_pastorales;
create policy "inscripciones_pastorales_delete_auth"
  on public.inscripciones_pastorales for delete
  to authenticated
  using (true);

-- -----------------------------------------------------------------------------
-- 8. FUNCIONES RPC SEGURAS PARA CONTEOS PÚBLICOS (SIN EXPONER DATOS PERSONALES)
-- -----------------------------------------------------------------------------
create or replace function public.get_avisame_conteos()
returns table(sacramento text, total bigint)
language sql
security definer
set search_path = public
as $$
  select sacramento, count(*)::bigint as total
  from public.lista_avisame
  group by sacramento;
$$;

grant execute on function public.get_avisame_conteos() to anon, authenticated;

create or replace function public.get_jornadas_conteos()
returns table(jornada_id uuid, total bigint)
language sql
security definer
set search_path = public
as $$
  select jornada_id, count(*)::bigint as total
  from public.inscripciones_jornadas
  group by jornada_id;
$$;

grant execute on function public.get_jornadas_conteos() to anon, authenticated;
