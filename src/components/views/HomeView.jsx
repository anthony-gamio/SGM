import React from 'react';
import {
  Clock,
  FileText,
  Calendar,
  MessageSquareHeart,
  Megaphone,
  ArrowRight,
  HandHeart,
  Hammer,
  Users,
  MapPin,
  HeartHandshake,
  CornerLeftDown,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';

const CATEGORY_BADGE = {
  Liturgia: 'bg-gold-soft text-gold-dark border-gold/45',
  'Jóvenes y Misión': 'bg-burgundy-soft text-burgundy border-burgundy/30',
  Catequesis: 'bg-marian-soft text-marian border-marian/25',
  'Acompañamiento Familiar': 'bg-olive-soft text-olive border-olive/30',
  Solidaridad: 'bg-amber-100/80 text-amber-900 border-amber-300',
};

function LiturgicalDivider({ label }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-3" aria-hidden="true">
      <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-marian/30 to-gold" />
      <span className="inline-flex items-center gap-2 text-xs font-serif font-semibold tracking-widest uppercase text-burgundy px-2">
        <span className="text-gold-dark">✦</span>
        <span>{label || '✠'}</span>
        <span className="text-gold-dark">✦</span>
      </span>
      <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-marian/30 to-gold" />
    </div>
  );
}

export default function HomeView({ onNavigate, onOpenModal }) {
  const { state } = useParish();
  const { parishInfo, liveStatus, events, workdays, worksProjects, schedules } = state;

  const upcomingThree = events.slice(0, 3);
  const activeWorkdays = workdays.filter((w) => w.active);
  const mainWorkProject = worksProjects[0];

  const sundayPills = schedules.sundayMasses
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="space-y-10 sm:space-y-14 pb-12">
      {/* Aviso Rápido en Vivo (Cintillo litúrgico terracota/dorado) */}
      {liveStatus.urgentNoticeActive && liveStatus.urgentNoticeText && (
        <div className="bg-gradient-to-r from-burgundy-dark via-burgundy to-[#A63D15] text-white border-b border-gold/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gold/25 text-[#FFE599] border border-gold/40 shrink-0">
                <Megaphone className="w-3.5 h-3.5" />
              </span>
              <p className="font-medium leading-snug">{liveStatus.urgentNoticeText}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('comunidad')}
              className="text-xs font-bold text-[#FFE599] hover:text-white underline underline-offset-4 ml-auto"
            >
              Ver detalles y apuntarme →
            </button>
          </div>
        </div>
      )}

      {/* 3. PORTADA HERO CON SELLO PARROQUIAL Y FACHADA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Columna Texto Pastoral */}
          <div className="lg:col-span-6 space-y-5">
            {/* Etiqueta Litúrgica Superior */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF7] border border-gold/60 shadow-sm text-xs font-semibold text-marian">
              <span className="text-burgundy font-serif text-sm leading-none">✠</span>
              <span>{parishInfo.diocese}</span>
              <span className="text-gold-dark">·</span>
              <span className="text-burgundy font-bold">Párroco: {parishInfo.priest}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-marian leading-[1.16] tracking-tight">
              {parishInfo.motto}
            </h1>

            <p className="text-charcoal-muted text-base sm:text-lg leading-relaxed">
              Bienvenidos a la comunidad católica de{' '}
              <strong className="text-charcoal">San Gregorio Magno en Mangomarca</strong>. Una
              parroquia de puertas abiertas para familias, adultos mayores y jóvenes con ganas de
              encontrarse con Dios, servir al prójimo y caminar juntos.
            </p>

            {/* Dos botones clave con los colores parroquiales (Naranja Terracota + Azul Mariano) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('horarios')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-burgundy text-white font-semibold text-sm sm:text-base hover:bg-burgundy-dark shadow-warm border border-gold/30 transition-all"
              >
                <Clock className="w-4 h-4 text-[#FFE599]" />
                Horarios de Misa
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tramites')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFDF7] text-marian font-semibold text-sm sm:text-base border-2 border-marian/35 hover:border-marian hover:bg-marian hover:text-white transition-all"
              >
                <FileText className="w-4 h-4 text-burgundy group-hover:text-white" />
                Solicitar Trámite
              </button>
            </div>

            {/* Puente cero fricción para acercarse al sacerdote */}
            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => onOpenModal({ type: 'appointment' })}
                className="inline-flex items-start sm:items-center gap-2 text-left text-sm font-semibold text-marian hover:text-burgundy group"
              >
                <HeartHandshake className="w-4 h-4 text-burgundy shrink-0 mt-0.5 sm:mt-0" />
                <span className="underline decoration-marian/40 underline-offset-4 group-hover:decoration-burgundy">
                  ¿Se te complica el horario de oficina? Solicita conversar o agendar cita con el Padre
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-1 sm:mt-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Tarjeta rápida de Misas Dominicales con filete azul y dorado */}
            <div className="bg-[#FFFDF7] border-l-4 border-l-marian border border-ivory-border rounded-2xl p-4 shadow-card flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-burgundy flex items-center gap-1.5">
                  <span>✠</span>
                  <span>Santa Misa Dominical</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {sundayPills.map((time, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-ivory-warm/80 text-charcoal font-bold text-xs sm:text-sm border border-gold/45"
                    >
                      {time}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-gold-soft text-gold-dark border border-gold/45 font-semibold">
                Horarios referenciales por confirmar
              </span>
            </div>
          </div>

          {/* Columna Imagen Real Restaurada (Cruz libre arriba + Santísimo ubicado abajo a la izquierda) */}
          <div className="lg:col-span-6">
            <div className="p-2 rounded-[1.75rem] bg-[#FFFDF7] border-2 border-gold/55 shadow-warm">
              <div className="relative rounded-3xl overflow-hidden bg-marian-dark group">
                <img
                  src={parishInfo.heroImage}
                  alt="Fachada de la Parroquia San Gregorio Magno en Mangomarca"
                  className="w-full h-[310px] sm:h-[400px] lg:h-[435px] object-cover object-center group-hover:scale-[1.015] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14253D]/90 via-[#14253D]/15 to-transparent" />

                {/* ARRIBA A LA DERECHA SOLAMENTE: Templo Abierto (la cruz a la izquierda queda 100% despejada) */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md shadow-md border ${
                      liveStatus.templeOpen
                        ? 'bg-olive/95 text-white border-white/25'
                        : 'bg-charcoal/85 text-white/85 border-white/15'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        liveStatus.templeOpen ? 'bg-[#86EFAC]' : 'bg-white/40'
                      }`}
                    />
                    {liveStatus.templeOpen ? 'Templo Abierto Hoy' : 'Templo Cerrado'}
                  </span>
                </div>

                {/* ABAJO A LA IZQUIERDA: Indicador de la Capilla del Santísimo (justo donde se ubica físicamente, arriba del título del Templo) */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-2.5">
                  <div className="flex flex-wrap items-center">
                    <div
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-xs font-semibold shadow-lg border ${
                        liveStatus.santisimoOpen
                          ? 'bg-[#142F50]/90 text-[#FFE599] border-gold/80'
                          : 'bg-charcoal/80 text-white/80 border-white/20'
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          liveStatus.santisimoOpen ? 'bg-gold santisimo-pulse' : 'bg-white/40'
                        }`}
                      />
                      <span>
                        {liveStatus.santisimoOpen
                          ? 'Capilla del Santísimo: Abierta / Expuesto'
                          : 'Capilla del Santísimo: Cerrada'}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-0.5 text-[11px] text-white/80 pl-1 border-l border-white/20">
                        <CornerLeftDown className="w-3 h-3 text-gold" />
                        Ala izq.
                      </span>
                    </div>
                  </div>

                  <div className="pt-0.5">
                    <p className="font-serif font-bold text-base sm:text-lg text-white drop-shadow-sm">
                      Templo San Gregorio Magno – Urb. Mangomarca
                    </p>
                    <p className="text-xs text-white/85 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      Av. Las Lomas 1590 (esq. Jr. Mamacona), San Juan de Lurigancho
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divisor ornamental litúrgico */}
      <LiturgicalDivider label="✠ Servicio Parroquial" />

      {/* 4 TARJETAS DE ACCESO RÁPIDO CON LÍNEAS SUPERIORES EN COLORES PARROQUIALES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('horarios')}
            className="text-left bg-[#FFFDF7] hover:bg-white p-5 rounded-2xl border border-ivory-border border-t-4 border-t-gold shadow-card hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-gold-soft text-gold-dark border border-gold/30 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="font-serif font-bold text-marian text-lg">Horarios y Santísimo</h2>
            <p className="text-sm text-charcoal-muted mt-1 leading-relaxed">
              Misas dominicales y diarias, confesiones, adoración eucarística y despacho.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-burgundy mt-3">
              Consultar horarios <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('tramites')}
            className="text-left bg-[#FFFDF7] hover:bg-white p-5 rounded-2xl border border-ivory-border border-t-4 border-t-marian shadow-card hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-marian-soft text-marian border border-marian/20 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="font-serif font-bold text-marian text-lg">Solicitud de Partidas</h2>
            <p className="text-sm text-charcoal-muted mt-1 leading-relaxed">
              Pide actas de Bautismo, Confirmación o Matrimonio e inscríbete a avisos.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-marian mt-3">
              Iniciar trámite <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('calendario')}
            className="text-left bg-[#FFFDF7] hover:bg-white p-5 rounded-2xl border border-ivory-border border-t-4 border-t-burgundy shadow-card hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-burgundy-soft text-burgundy border border-burgundy/20 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <h2 className="font-serif font-bold text-marian text-lg">Calendario Parroquial</h2>
            <p className="text-sm text-charcoal-muted mt-1 leading-relaxed">
              Encuentros juveniles, Horas Santas, catequesis, charlas familiares y campañas.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-burgundy mt-3">
              Ver agenda viva <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('comunidad', 'buzon')}
            className="text-left bg-[#FFFDF7] hover:bg-white p-5 rounded-2xl border border-ivory-border border-t-4 border-t-olive shadow-card hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-olive-soft text-olive border border-olive/20 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <h2 className="font-serif font-bold text-marian text-lg">Escribir a la Parroquia</h2>
            <p className="text-sm text-charcoal-muted mt-1 leading-relaxed">
              Envía intenciones de oración, consultas, súmate a un grupo o pide conversar.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-olive mt-3">
              Abrir buzón y grupos <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* CONVOCATORIAS Y JORNADAS ACTIVAS (Azul mariano con marcos dorados y acentos terracota) */}
      {activeWorkdays.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-marian via-marian-dark to-[#112744] rounded-3xl p-6 sm:p-8 text-white shadow-warm border-2 border-gold/45">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#FFE082]">
                  <HandHeart className="w-4 h-4" />
                  Comunidad en Acción · Jóvenes y Familias
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                  Convocatorias y Jornadas Parroquiales Abiertas
                </h2>
                <p className="text-white/85 text-sm sm:text-base mt-1 max-w-2xl">
                  No hace falta pertenecer antes a un grupo: apúntate en 15 segundos para apoyar en
                  el cuidado del templo o en nuestros espacios juveniles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('comunidad')}
                className="text-xs sm:text-sm font-bold text-[#FFE082] hover:text-white inline-flex items-center gap-1"
              >
                Ver todas las pastorales <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {activeWorkdays.slice(0, 2).map((wk) => {
                const count = (wk.seedBaseCount || 0) + wk.volunteers.length;
                const pct = Math.min(100, Math.round((count / wk.goalVolunteers) * 100));
                return (
                  <div
                    key={wk.id}
                    className="bg-white/10 backdrop-blur-sm border border-gold/30 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold text-marian-dark">
                          {wk.tag}
                        </span>
                        <span className="text-xs text-white/85 font-medium">{wk.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-white leading-snug">
                        {wk.title}
                      </h3>
                      <p className="text-sm text-white/85 leading-relaxed">{wk.description}</p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-white/15">
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-white/95 font-medium">
                            <strong className="text-[#FFE082]">{count}</strong> de{' '}
                            {wk.goalVolunteers} voluntarios apuntados
                          </span>
                          <span className="text-[#FFE082] font-bold">{pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                          <div
                            className="h-full bg-gold rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-white/80">Lugar: {wk.location}</span>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ type: 'workday', workday: wk })}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-burgundy text-white font-bold text-xs sm:text-sm hover:bg-burgundy-dark border border-gold/35 transition-colors"
                        >
                          <HandHeart className="w-4 h-4 text-[#FFE082]" />
                          Me apunto a apoyar
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* PRÓXIMAS 3 ACTIVIDADES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 pb-3 border-b border-marian/20">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy">
              ✠ Vida Litúrgica y Comunitaria
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-marian mt-1">
              Próximas Actividades en la Parroquia
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('calendario')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-burgundy hover:text-marian"
          >
            Ver calendario completo <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {upcomingThree.map((ev) => (
            <article
              key={ev.id}
              className="bg-[#FFFDF7] rounded-2xl border border-ivory-border border-t-4 border-t-marian p-5 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      CATEGORY_BADGE[ev.category] || 'bg-ivory-warm text-marian border-ivory-border'
                    }`}
                  >
                    {ev.category}
                  </span>
                  {ev.highlightYouth && (
                    <span className="text-[11px] font-bold text-burgundy bg-burgundy-soft px-2 py-0.5 rounded-md border border-burgundy/20">
                      Jóvenes
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-bold text-lg text-marian leading-snug">
                  {ev.title}
                </h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  {ev.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-ivory-border text-xs text-charcoal-muted space-y-1">
                <div className="font-bold text-charcoal flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-burgundy" />
                  {ev.dateLabel}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-marian" />
                  {ev.location}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <LiturgicalDivider label="✠ Espiritualidad y Casa Común" />

      {/* BLOQUE ESPIRITUAL CON IDENTIDAD DE SAN GREGORIO MAGNO + OBRAS DEL TEMPLO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Crecimiento Espiritual e Identidad de San Gregorio Magno */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF7] via-[#FDF6DF] to-[#F7E7B9] rounded-3xl border-2 border-gold/55 p-6 sm:p-8 shadow-card flex flex-col justify-between">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <img
                  src="/logo-sgm.jpg"
                  alt="San Gregorio Magno"
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-gold shadow-md shrink-0"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-burgundy">
                    <Users className="w-3.5 h-3.5" />
                    Nuestro Santo Patrono
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-marian leading-snug">
                    Espiritualidad de San Gregorio Magno
                  </h2>
                </div>
              </div>

              <blockquote className="border-l-4 border-burgundy bg-white/70 rounded-r-xl py-2.5 px-4 italic font-serif text-charcoal text-base">
                {parishInfo.quote}
                <footer className="not-italic font-sans text-xs font-semibold text-gold-dark mt-1">
                  — {parishInfo.quoteAuthor} · Siervo de los siervos de Dios
                </footer>
              </blockquote>

              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                San Gregorio Magno unió la belleza de la oración litúrgica con el amor concreto a
                las familias y necesitados. Te invitamos a vivir esa misma fe hoy en nuestros grupos
                juveniles, coros, catequesis y Horas Santas.
              </p>
            </div>

            <div className="pt-6 flex flex-wrap gap-3 relative z-10">
              <button
                type="button"
                onClick={() => onNavigate('comunidad')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-marian text-white text-sm font-semibold hover:bg-marian-light transition-colors"
              >
                Conocer grupos y pastorales
                <ArrowRight className="w-4 h-4 text-gold" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal({ type: 'appointment' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF7] border border-marian/30 text-marian text-sm font-semibold hover:bg-white transition-colors"
              >
                Conversar con el Padre
              </button>
            </div>
          </div>

          {/* Obras del Templo y Solidaridad */}
          {mainWorkProject && (
            <div className="bg-[#FFFDF7] rounded-3xl border border-ivory-border border-t-4 border-t-burgundy p-6 sm:p-8 shadow-card flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-burgundy">
                    <Hammer className="w-4 h-4" />
                    Cuidado de Nuestro Templo
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold-soft text-gold-dark border border-gold/45">
                    {mainWorkProject.tag}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-marian">
                  {mainWorkProject.title}
                </h2>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  {mainWorkProject.summary}
                </p>

                <div className="bg-ivory rounded-2xl p-4 border border-ivory-border">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold mb-2">
                    <span className="text-marian">{mainWorkProject.goalLabel}</span>
                    <span className="text-burgundy">{mainWorkProject.progressPercent}% de avance</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-ivory-warm overflow-hidden border border-gold/30">
                    <div
                      className="h-full bg-gradient-to-r from-burgundy to-gold rounded-full transition-all duration-500"
                      style={{ width: `${mainWorkProject.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-charcoal-muted font-medium">
                  Colabora con manos voluntarias, materiales o Yape/Plin.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('obras')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-burgundy text-white text-sm font-semibold hover:bg-burgundy-dark transition-colors"
                >
                  Ver Obras y Apoyo
                  <ArrowRight className="w-4 h-4 text-[#FFE599]" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
