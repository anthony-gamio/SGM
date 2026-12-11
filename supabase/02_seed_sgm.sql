-- =============================================================================
-- PARROQUIA SAN GREGORIO MAGNO – MANGOMARCA (Diócesis de Chosica · Vicaría III)
-- Archivo 02: Datos Iniciales Reales y Ejemplos de Arranque
-- Ejecutar en Supabase -> SQL Editor DESPUÉS de 01_schema_y_seguridad.sql
-- =============================================================================

-- 1. Estado inicial en vivo + horarios referenciales de Mangomarca
insert into public.estado_parroquia (
  id,
  templo_abierto,
  santisimo_expuesto,
  despacho_abierto,
  aviso_activo,
  aviso_portada,
  horario_despacho,
  horario_despacho_corto,
  misas_dominicales,
  misas_diarias,
  confesiones,
  adoracion,
  imagen_portada,
  tiempo_liturgico,
  frase_liturgica
)
values (
  1,
  true,
  true,
  true,
  true,
  'Este sábado 9:00 a. m.: Jornada comunitaria de jardines del atrio y bienvenida de jóvenes. ¡Inscríbete y participa!',
  'Lunes a viernes, 5:00 p. m. – 7:00 p. m.',
  '5:00 p. m. – 7:00 p. m.',
  '8:00 a. m. · 9:30 a. m. · 12:00 m. · 7:00 p. m.',
  'Martes a sábado: 7:00 p. m. (Lunes: Celebración de la Palabra 7:00 p. m.)',
  'Martes a viernes: 6:15 p. m. – 6:50 p. m. (antes de Misa) o agendando cita',
  'Jueves Eucarístico: 5:45 p. m. – 7:00 p. m. · Capilla del Santísimo abierta a diario',
  'fachada-sgm.jpg',
  'Tiempo de Adviento',
  '«Preparad el camino del Señor, allanad sus senderos.» (Lc 3, 4)'
)
on conflict (id) do update set
  aviso_portada = excluded.aviso_portada,
  horario_despacho = excluded.horario_despacho,
  misas_dominicales = excluded.misas_dominicales,
  tiempo_liturgico = excluded.tiempo_liturgico,
  frase_liturgica = excluded.frase_liturgica;

-- 2. Eventos iniciales del Calendario Parroquial (solo si la tabla está vacía)
insert into public.eventos (titulo, fecha, hora, lugar, categoria, descripcion, destacar_jovenes)
select * from (
  values
    (
      'Jueves Eucarístico y Hora Santa Comunitaria',
      'Jueves 18',
      '6:00 p. m.',
      'Templo Principal',
      'Liturgia',
      'Adoración al Santísimo Sacramento ofrecida especialmente por la paz de las familias y enfermos de Mangomarca.',
      false
    ),
    (
      'Encuentro Abierto: Jóvenes en Misión y Música',
      'Sábado 20',
      '6:00 p. m.',
      'Salón Parroquial',
      'Jóvenes y Misión',
      'Espacio fraterno para jóvenes de 15 a 29 años: alabanza, diálogo de fe y organización de misión barrial.',
      true
    ),
    (
      'Jornada de Cuidado del Atrio y Jardines del Templo',
      'Sábado 20',
      '9:00 a. m.',
      'Atrio y Jardines Exteriores',
      'Solidaridad',
      'Trabajo comunitario entre jóvenes, padres e hijos para embellecer nuestra casa común. Incluye compartir fraterno.',
      true
    ),
    (
      'Conversatorio: Escucha y Salud Emocional en la Familia',
      'Domingo 21',
      '10:45 a. m.',
      'Auditorio Parroquial',
      'Acompañamiento Familiar',
      'Herramientas de diálogo cristiano entre padres, adolescentes y abuelos, con el equipo familiar de Vicaría III.',
      false
    ),
    (
      'Charla Informativa de Catequesis de Confirmación y Comunión',
      'Martes 23',
      '7:45 p. m.',
      'Templo Principal',
      'Catequesis',
      'Orientación sobre requisitos, etapas y acompañamiento para el próximo ciclo sacramental.',
      true
    ),
    (
      'Campaña Solidaria: Canastas para Adultos Mayores',
      'Domingo 28',
      'Todo el día',
      'Ingreso del Templo',
      'Solidaridad',
      'Recolección de víveres no perecibles durante todas las Misas dominicales para familias vulnerables de Mangomarca.',
      false
    )
) as seed(titulo, fecha, hora, lugar, categoria, descripcion, destacar_jovenes)
where not exists (select 1 from public.eventos limit 1);

-- 3. Jornadas / Convocatorias iniciales abiertas (solo si la tabla está vacía)
insert into public.jornadas (titulo, etiqueta, fecha_hora, lugar, descripcion, meta_voluntarios, base_inscritos, activa)
select * from (
  values
    (
      'Jornada Comunitaria: Jardines Exteriores y Barnizado de Bancas',
      'Jornada de Trabajo',
      'Sábado 20 · 9:00 a. m. – 12:30 p. m.',
      'Atrio y Jardines de Av. Las Lomas',
      'Convocatoria abierta del P. Víctor para arreglar las áreas verdes del frontis, limpiar luminarias y dar mantenimiento a las bancas. Puedes venir una hora o toda la mañana.',
      25,
      11,
      true
    ),
    (
      'Voluntariado Joven: Acogida Dominical, Redes y Misión Barrial',
      'Convocatoria Joven',
      'Domingos · 5:45 p. m. (antes de Misa de 7 p. m.)',
      'Patio Parroquial',
      'Buscamos jóvenes con ganas de servir en fotografía/redes parroquiales, música, bienvenida en las misas o visitas solidarias en Mangomarca.',
      18,
      7,
      true
    )
) as seed(titulo, etiqueta, fecha_hora, lugar, descripcion, meta_voluntarios, base_inscritos, activa)
where not exists (select 1 from public.jornadas limit 1);
