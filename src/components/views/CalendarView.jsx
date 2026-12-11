import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, HandHeart } from 'lucide-react';
import { useParish } from '../../context/ParishContext';

const CATEGORIES = [
  'Todas',
  'Liturgia',
  'Jóvenes y Misión',
  'Catequesis',
  'Acompañamiento Familiar',
  'Solidaridad',
];

const BADGE_STYLES = {
  Liturgia: 'bg-gold-soft text-gold-dark border-gold/35',
  'Jóvenes y Misión': 'bg-burgundy-soft text-burgundy border-burgundy/30',
  Catequesis: 'bg-marian-soft text-marian border-marian/25',
  'Acompañamiento Familiar': 'bg-olive-soft text-olive border-olive/30',
  Solidaridad: 'bg-amber-50 text-amber-800 border-amber-200',
};

export default function CalendarView({ onNavigate, onOpenModal }) {
  const { state } = useParish();
  const [selectedCat, setSelectedCat] = useState('Todas');

  const filteredEvents =
    selectedCat === 'Todas'
      ? state.events
      : state.events.filter((ev) => ev.category === selectedCat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Encabezado */}
      <div className="max-w-3xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-burgundy">
          ✠ Agenda Litúrgica y Comunitaria
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-marian">
          Calendario Parroquial
        </h1>
        <p className="text-charcoal-muted text-base">
          Filtra las celebraciones, encuentros juveniles, charlas familiares y jornadas solidarias
          en Mangomarca.
        </p>
      </div>

      {/* Filtros por categoría */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCat === cat;
          const count =
            cat === 'Todas'
              ? state.events.length
              : state.events.filter((e) => e.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                active
                  ? 'bg-marian text-white border-marian shadow-sm'
                  : 'bg-white text-charcoal hover:bg-ivory-warm border-ivory-border'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] ${
                  active ? 'bg-white/20 text-white' : 'bg-ivory-warm text-charcoal-muted'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lista de Eventos */}
      {filteredEvents.length === 0 ? (
        <div className="bg-white rounded-3xl border border-ivory-border p-10 text-center space-y-2">
          <Calendar className="w-10 h-10 text-charcoal-subtle mx-auto" />
          <p className="font-serif font-bold text-lg text-marian">
            No hay actividades registradas en esta categoría por ahora
          </p>
          <p className="text-sm text-charcoal-muted">
            Puedes probar otro filtro o agregar una actividad de prueba desde el Panel Parroquial.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((ev) => (
            <article
              key={ev.id}
              className="bg-[#FFFDF7] rounded-2xl border border-ivory-border border-t-4 border-t-marian/80 p-6 shadow-card flex flex-col justify-between hover:border-burgundy/45 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-semibold border ${
                      BADGE_STYLES[ev.category] || 'bg-ivory-warm text-marian border-ivory-border'
                    }`}
                  >
                    {ev.category}
                  </span>
                  {ev.highlightYouth && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-burgundy bg-burgundy-soft px-2 py-0.5 rounded-md">
                      <Sparkles className="w-3 h-3" />
                      Ideal jóvenes
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-xl font-bold text-marian leading-snug">
                  {ev.title}
                </h2>

                <p className="text-sm text-charcoal-muted leading-relaxed">{ev.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-ivory-border space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-semibold text-charcoal">
                  <Clock className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{ev.dateLabel}</span>
                </div>
                <div className="flex items-center gap-2 text-charcoal-muted">
                  <MapPin className="w-4 h-4 text-marian shrink-0" />
                  <span>{ev.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Llamado inferior a proponer o sumarse */}
      <div className="bg-ivory-warm rounded-3xl border border-ivory-border p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h3 className="font-serif text-xl font-bold text-marian">
            ¿Quieres participar en los grupos que organizan estas actividades?
          </h3>
          <p className="text-sm text-charcoal-muted">
            Conoce nuestras pastorales juveniles, familiares y solidarias o escríbenos al buzón.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('comunidad')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-marian text-white text-sm font-semibold hover:bg-marian-light transition-colors"
          >
            <HandHeart className="w-4 h-4 text-gold" />
            Ver grupos y jornadas
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'appointment' })}
            className="px-4 py-2.5 rounded-xl bg-white border border-ivory-border text-marian text-sm font-semibold hover:bg-white/80 transition-colors"
          >
            Proponer actividad al Padre
          </button>
        </div>
      </div>
    </div>
  );
}
