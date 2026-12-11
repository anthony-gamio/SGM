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
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';
import { resolveAssetUrl } from '../../lib/supabase';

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
      <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-marian/35 to-gold" />
      <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-serif font-semibold tracking-[0.18em] uppercase text-burgundy px-2">
        <span className="text-gold-dark">✦</span>
        <span>{label || '✠'}</span>
        <span className="text-gold-dark">✦</span>
      </span>
      <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-marian/35 to-gold" />
    </div>
  );
}

export default function HomeView({ onNavigate, onOpenModal }) {
  const { state, getWorkdayVolunteerTotal } = useParish();
  const { parishInfo, liturgy, liveStatus, events, workdays, worksProjects, schedules } = state;

  const upcomingThree = events.slice(0, 3);
  const activeWorkdays = workdays.filter((w) => w.active);
  const mainWorkProject = worksProjects[0];

  const sundayPills = schedules.sundayMasses
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="space-y-10 sm:space-y-14 pb-12">
      {/* Aviso Rápido en Vivo */}
      {liveStatus.urgentNoticeActive && liveStatus.urgentNoticeText && (
        <div className="bg-gradient-to-r from-burgundy-dark via-burgundy to-[#A63D15] text-white border-b border-gold/55 shadow-sm">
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

      {/* UMBRAL DEL TEMPLO: TIEMPO LITÚRGICO Y PALABRA DEL DÍA (CON LUZ DE VITRAL SACRO) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-5">
        <div className="relative overflow-hidden rounded-2xl border-2 border-gold/65 shadow-warm bg-marian-dark text-white">
          <img
            src={resolveAssetUrl(parishInfo.stainedGlassImage || 'vitral-sgm.jpg')}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-30 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#112642]/92 via-[#19375E]/82 to-[#4C2111]/88" />

          <div className="relative z-10 px-5 sm:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-gold/20 border border-gold/60 flex items-center justify-center text-[#FFE599] font-serif text-xl shrink-0">
                ✠
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-bold text-[#FFE082]">
                  <span>{liturgy.season}</span>
                  <span className="text-gold/60">·</span>
                  <span className="text-white/85 font-medium normal-case tracking-normal">
                    {liturgy.liturgicalSubtitle}
                  </span>
                </div>
                <p className="font-serif italic text-base sm:text-lg text-white mt-0.5 leading-snug">
                  {liturgy.verse}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 border-t md:border-t-0 md:border-l border-gold/30 pt-2.5 md:pt-0 md:pl-5">
              <div className="text-left md:text-right">
                <div className="text-[11px] uppercase tracking-[0.15em] text-[#FFE082] font-semibold">
                  Espíritu de San Gregorio Magno
                </div>
                <div className="text-xs text-white/85 font-serif italic">
                  Palabra · Eucaristía · Caridad
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PORTADA HERO: ATRIO Y FACHADA DEL TEMPLO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Columna Texto Pastoral */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF7] border border-gold/70 shadow-sm text-xs font-semibold text-marian">
              <span className="text-burgundy font-serif text-sm leading-none">✠</span>
              <span>{parishInfo.diocese}</span>
              <span className="text-gold-dark">·</span>
              <span className="text-burgundy font-bold">Párroco: {parishInfo.priest}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-marian leading-[1.16] tracking-tight">
              {parishInfo.motto}
            </h1>

            <p className="text-charcoal-muted text-base sm:text-lg leading-relaxed">
              Bienvenidos a la casa espiritual de{' '}
              <strong className="text-charcoal">San Gregorio Magno en Mangomarca</strong>. Al cruzar
              este umbral te recibe una Iglesia viva: arraigada en la fe de los Apóstoles, centrada
              en Cristo Eucaristía y abierta a jóvenes, familias y adultos mayores.
            </p>

            {/* Dos botones clave */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('horarios')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-burgundy text-white font-semibold text-sm sm:text-base hover:bg-burgundy-dark shadow-warm border border-gold/40 transition-all"
              >
                <Clock className="w-4 h-4 text-[#FFE599]" />
                Horarios de Misa
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tramites')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFDF7] text-marian font-semibold text-sm sm:text-base border-2 border-marian/40 hover:border-marian hover:bg-marian hover:text-white transition-all"
              >
                <FileText className="w-4 h-4 text-burgundy" />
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

            {/* Tarjeta estilo Misal de Misas Dominicales */}
            <div className="missal-frame border-l-4 border-l-marian rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-burgundy flex items-center gap-1.5">
                  <span>✠</span>
                  <span>Santa Misa Dominical</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {sundayPills.map((time, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-ivory-warm/80 text-charcoal font-bold text-xs sm:text-sm border border-gold/55"
                    >
                      {time}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-gold-soft text-gold-dark border border-gold/50 font-semibold">
                Horarios referenciales por confirmar
              </span>
            </div>
          </div>

          {/* Columna Imagen Real Restaurada en Marco Sacro */}
          <div className="lg:col-span-6">
            <div className="missal-frame sanctuary-arch p-2.5 shadow-warm">
              <div className="relative rounded-3xl overflow-hidden bg-marian-dark group">
                <img
                  src={resolveAssetUrl(parishInfo.heroImage || 'fachada-sgm.jpg')}
                  alt="Fachada de la Parroquia San Gregorio Magno en Mangomarca"
                  className="w-full h-[310px] sm:h-[400px] lg:h-[435px] object-cover object-center group-hover:scale-[1.015] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12233B]/92 via-[#12233B]/15 to-transparent" />

                {/* Arriba a la derecha: Templo Abierto (Cruz izquierda 100% libre) */}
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

                {/* Abajo a la izquierda: Capilla del Santísimo (justo en su ubicación física real) */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-2.5">
                  <div className="flex flex-wrap items-center">
                    <div
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl backdrop-blur-md text-xs font-semibold shadow-lg border ${
                        liveStatus.santisimoOpen
                          ? 'bg-[#142F50]/92 text-[#FFE599] border-gold/85'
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
                      <span className="hidden sm:inline-flex items-center gap-0.5 text-[11px] text-white/85 pl-1.5 border-l border-white/20">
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

      <LiturgicalDivider label="✠ Puertas Abiertas de la Parroquia" />

      {/* 4 TARJETAS DE ACCESO RÁPIDO ESTILO MISAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('horarios')}
            className="text-left missal-frame hover:bg-white p-5 rounded-2xl border-t-4 border-t-gold hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-gold-soft text-gold-dark border border-gold/40 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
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
            className="text-left missal-frame hover:bg-white p-5 rounded-2xl border-t-4 border-t-marian hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-marian-soft text-marian border border-marian/25 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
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
            className="text-left missal-frame hover:bg-white p-5 rounded-2xl border-t-4 border-t-burgundy hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-burgundy-soft text-burgundy border border-burgundy/25 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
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
            className="text-left missal-frame hover:bg-white p-5 rounded-2xl border-t-4 border-t-olive hover:shadow-warm transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-olive-soft text-olive border border-olive/25 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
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

      {/* NAVE DOCTRINAL Y VITRAL SACRO: ESPÍRITU DE SAN GREGORIO MAGNO Y LA IGLESIA CATÓLICA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="missal-frame sanctuary-arch overflow-hidden border-2 border-gold/65 shadow-warm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Vitral Sacro Tripartito (Llaves Apostólicas · Santísimo + Espíritu Santo · Libro Gregoriano) */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] bg-marian-dark overflow-hidden">
              <img
                src={resolveAssetUrl(parishInfo.stainedGlassImage || 'vitral-sgm.jpg')}
                alt="Vitral sacro inspirado en San Gregorio Magno, la Eucaristía y la Tradición Apostólica"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11243E]/90 via-transparent to-[#11243E]/25" />
              <div className="absolute bottom-4 left-4 right-4 text-white flex items-center gap-3">
                <img
                  src={resolveAssetUrl(parishInfo.logoImage || 'logo-sgm.jpg')}
                  alt="Escudo San Gregorio Magno"
                  className="w-12 h-12 rounded-full ring-2 ring-gold shadow-md bg-[#FDD043] shrink-0 object-cover"
                />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#FFE082] font-bold">
                    Papa y Doctor de la Iglesia
                  </p>
                  <p className="font-serif font-bold text-sm sm:text-base leading-tight">
                    San Gregorio Magno · «Servus Servorum Dei»
                  </p>
                </div>
              </div>
            </div>

            {/* Espíritu Doctrinal Católico */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 bg-gradient-to-br from-[#FFFDF7] via-[#FDF5DC] to-[#F7E7B8]/80 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-burgundy">
                  <BookOpen className="w-4 h-4 text-gold-dark" />
                  <span>Identidad Católica y Tradición Apostólica</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-marian leading-snug">
                  Un lugar de encuentro con Cristo, los Apóstoles y nuestra fe viva
                </h2>

                <blockquote className="border-l-4 border-burgundy bg-white/75 rounded-r-xl py-3 px-4 italic font-serif text-charcoal text-sm sm:text-base shadow-sm">
                  {parishInfo.quote}
                  <footer className="not-italic font-sans text-xs font-semibold text-gold-dark mt-1.5">
                    — {parishInfo.quoteAuthor}
                  </footer>
                </blockquote>

                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {liturgy.gregoryNote}
                </p>

                {/* Tres pilares doctrinales del vitral */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {liturgy.pillars.map((pillar, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FFFDF7]/90 rounded-xl p-3.5 border border-ivory-border border-t-2 border-t-marian/70"
                    >
                      <div className="text-[10px] font-bold uppercase tracking-widest text-gold-dark">
                        {pillar.latin}
                      </div>
                      <h3 className="font-serif font-bold text-sm text-marian mt-0.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('comunidad')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-marian text-white text-sm font-semibold hover:bg-marian-light transition-colors"
                >
                  <Users className="w-4 h-4 text-gold" />
                  Conocer pastorales y jóvenes
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'appointment' })}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF7] border border-marian/35 text-marian text-sm font-semibold hover:bg-white transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-burgundy" />
                  Pedir dirección espiritual o cita
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONVOCATORIAS Y JORNADAS ACTIVAS ("MANOS A LA OBRA" & PROTAGONISMO JOVEN) */}
      {activeWorkdays.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-marian via-marian-dark to-[#112744] rounded-3xl p-6 sm:p-8 text-white shadow-warm border-2 border-gold/50">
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
                  Apúntate en 15 segundos para colaborar en el cuidado del templo, campañas
                  solidarias o espacios juveniles de Mangomarca.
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
                const count = getWorkdayVolunteerTotal(wk);
                const pct = Math.min(100, Math.round((count / wk.goalVolunteers) * 100));
                return (
                  <div
                    key={wk.id}
                    className="bg-white/10 backdrop-blur-sm border border-gold/35 rounded-2xl p-5 flex flex-col justify-between gap-4"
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
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-burgundy text-white font-bold text-xs sm:text-sm hover:bg-burgundy-dark border border-gold/40 transition-colors"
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
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-burgundy">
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
              className="missal-frame rounded-2xl border-t-4 border-t-marian p-5 flex flex-col justify-between"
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

      {/* BLOQUE OBRAS DEL TEMPLO Y SOSTENIMIENTO */}
      {mainWorkProject && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="missal-frame rounded-3xl border-t-4 border-t-burgundy p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-burgundy">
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
            </div>

            <div className="lg:w-96 shrink-0 space-y-4">
              <div className="bg-ivory rounded-2xl p-4 border border-ivory-border">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold mb-2">
                  <span className="text-marian">{mainWorkProject.goalLabel}</span>
                  <span className="text-burgundy">{mainWorkProject.progressPercent}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-ivory-warm overflow-hidden border border-gold/35">
                  <div
                    className="h-full bg-gradient-to-r from-burgundy to-gold rounded-full"
                    style={{ width: `${mainWorkProject.progressPercent}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('obras')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-burgundy text-white text-sm font-semibold hover:bg-burgundy-dark transition-colors"
              >
                Ver Obras, Yape / Plin y Apoyo
                <ArrowRight className="w-4 h-4 text-[#FFE599]" />
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
