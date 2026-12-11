# Parroquia San Gregorio Magno – Mangomarca (Prototipo Navegable)

Prototipo web interactivo, cálido, sobrio y responsivo para la **Parroquia San Gregorio Magno – Mangomarca** (Diócesis de Chosica · Vicaría III, San Juan de Lurigancho, Lima – Perú), guiada pastoralmente por el **P. Víctor García**.

## Características principales

- **Barra superior en vivo:** Estado del Templo, Capilla del Santísimo (con indicador dorado en tiempo real), Despacho Parroquial, acceso a mapa y botón de lectura cómoda `A+`.
- **6 secciones públicas completas:**
  1. **Inicio:** Bienvenida pastoral, fachada arquitectónica restaurada, aviso urgente en vivo, accesos rápidos, convocatorias activas, próximas 3 actividades y bloque de crecimiento espiritual + obras.
  2. **Horarios:** Misas dominicales, diarias, confesiones, adoración y despacho (etiquetados como *referenciales por confirmar*).
  3. **Sacramentos y Trámites:** Solicitud online de Actas/Partidas, lista de espera *«Avísame cuando abran»* y puente directo para *Conversar / Agendar cita con el Padre*.
  4. **Calendario Parroquial:** Filtrable por *Liturgia*, *Jóvenes y Misión*, *Catequesis*, *Acompañamiento Familiar* y *Solidaridad*.
  5. **Comunidad:** Explorador de grupos pastorales (con énfasis juvenil e intergeneracional), jornadas de trabajo (*«Me apunto en 15 seg»*) y Buzón Parroquial.
  6. **Obras y Apoyo:** Avance transparente de proyectos del templo y canales de aporte (Yape, Plin, cuenta bancaria y voluntariado).
- **Centro de Mando / Panel Parroquial (Demo):** 5 pestañas sin tecnicismos con persistencia en `localStorage`, edición en vivo de horarios, gestión de jornadas, bandeja con respuestas prellenadas a WhatsApp/correo y exportación CSV para Excel.

## Comandos

```bash
npm install
npm run dev
```

Para generar versión estática lista para desplegar (Vercel, Netlify, Cloudflare Pages):

```bash
npm run build
```
