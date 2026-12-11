import React from 'react';
import {
  Clock,
  Sun,
  Sparkles,
  HeartHandshake,
  Building2,
  MapPin,
  Phone,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';

export default function SchedulesView({ onOpenModal, onOpenAdmin }) {
  const { state } = useParish();
  const { schedules, liveStatus, parishInfo } = state;

  const sundayList = schedules.sundayMasses
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Encabezado con etiqueta discreta requerida */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-marian/20 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-soft border border-gold/35 text-xs font-semibold text-gold-dark">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Horarios referenciales por confirmar</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-marian">
            Horarios de Misa, Santísimo y Despacho
          </h1>
          <p className="text-charcoal-muted max-w-2xl text-base">
            Consulta nuestras celebraciones habituales y el estado actual del templo en{' '}
            <strong>Urb. Mangomarca</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-white border border-ivory-border text-marian hover:bg-marian-soft transition-colors"
        >
          ¿Secretaría / Párroco? Editar horarios en vivo →
        </button>
      </div>

      {/* Tarjeta destacada: Misas Dominicales */}
      <div className="bg-[#FFFDF7] rounded-3xl border border-ivory-border border-t-4 border-t-gold p-6 sm:p-8 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-marian text-gold flex items-center justify-center">
              <Sun className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
                Día del Señor
              </span>
              <h2 className="font-serif text-2xl font-bold text-marian">Misas Dominicales</h2>
            </div>
          </div>
          <span className="text-xs font-medium text-charcoal-muted bg-ivory-warm px-3 py-1.5 rounded-full">
            Templo Principal · Av. Las Lomas 1590
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {sundayList.map((time, index) => (
            <div
              key={index}
              className="bg-ivory rounded-2xl border border-ivory-border p-4 text-center hover:border-marian/40 transition-colors"
            >
              <div className="font-serif text-xl sm:text-2xl font-bold text-marian">{time}</div>
              <div className="text-xs text-charcoal-muted mt-1">
                {index === 0 && 'Misa de la mañana'}
                {index === 1 && 'Familias y niños'}
                {index === 2 && 'Comunidad general'}
                {index === 3 && 'Jóvenes y familias'}
                {index > 3 && 'Eucaristía dominical'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cuadrícula de Misas Diarias, Santísimo, Confesiones y Despacho */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Misas Diarias */}
        <div className="bg-white rounded-2xl border border-ivory-border p-6 shadow-card space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-marian-soft text-marian flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-marian">Misas Diarias</h3>
          </div>
          <p className="text-charcoal font-medium text-base leading-relaxed">
            {schedules.dailyMasses}
          </p>
          <p className="text-xs text-charcoal-muted">
            Puedes anotar intenciones de Misa con anticipación en el despacho parroquial o enviarlas
            por nuestro buzón para oración comunitaria.
          </p>
        </div>

        {/* Capilla del Santísimo */}
        <div className="bg-white rounded-2xl border border-gold/40 p-6 shadow-card space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-soft text-gold-dark flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-marian">
                Capilla del Santísimo
              </h3>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                liveStatus.santisimoOpen
                  ? 'bg-gold-soft text-gold-dark border border-gold/40'
                  : 'bg-ivory-warm text-charcoal-muted'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  liveStatus.santisimoOpen ? 'bg-gold santisimo-pulse' : 'bg-charcoal-subtle'
                }`}
              />
              {liveStatus.santisimoOpen ? 'Expuesto ahora' : 'Cerrada ahora'}
            </span>
          </div>
          <p className="text-charcoal font-medium text-base leading-relaxed">
            {schedules.adoration}
          </p>
          <p className="text-xs text-charcoal-muted">
            Un rincón de silencio y oración en medio del ritmo diario de Mangomarca.
          </p>
        </div>

        {/* Confesiones y Dirección Espiritual */}
        <div className="bg-white rounded-2xl border border-ivory-border p-6 shadow-card flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy-soft text-burgundy flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-marian">
                Confesiones y Escucha Pastoral
              </h3>
            </div>
            <p className="text-charcoal font-medium text-base leading-relaxed">
              {schedules.confessions}
            </p>
            <p className="text-xs text-charcoal-muted">
              Si trabajas o estudias y no logras llegar antes de Misa, puedes pedir una cita breve
              con el {parishInfo.priest}.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'appointment',
                  defaultTopic: 'Confesión o Dirección espiritual',
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Agendar confesión o conversación →
            </button>
          </div>
        </div>

        {/* Despacho Parroquial y Contacto */}
        <div className="bg-white rounded-2xl border border-ivory-border p-6 shadow-card flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-olive-soft text-olive flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-marian">Despacho Parroquial</h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  liveStatus.officeOpen
                    ? 'bg-olive-soft text-olive'
                    : 'bg-ivory-warm text-charcoal-muted'
                }`}
              >
                {liveStatus.officeOpen ? 'Abierto en este momento' : 'Fuera de horario'}
              </span>
            </div>

            <p className="text-charcoal font-medium text-base">{schedules.office}</p>

            <div className="text-xs sm:text-sm text-charcoal-muted space-y-1.5 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-marian shrink-0 mt-0.5" />
                <span>{parishInfo.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-marian shrink-0" />
                <span>Teléfono fijo: {parishInfo.phone}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={parishInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-marian text-white text-xs sm:text-sm font-semibold hover:bg-marian-light transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-gold" />
              Cómo llegar en Google Maps
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
            <a
              href={parishInfo.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-ivory-warm text-marian border border-ivory-border text-xs sm:text-sm font-semibold hover:bg-marian-soft transition-colors"
            >
              Facebook oficial
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
