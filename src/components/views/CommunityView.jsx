import React, { useEffect, useState } from 'react';
import {
  Users,
  Sparkles,
  HandHeart,
  MessageSquareHeart,
  Clock,
  CheckCircle2,
  Send,
  HeartHandshake,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';

export default function CommunityView({ scrollTarget, onClearScrollTarget, onOpenModal }) {
  const { state, submitMailboxMessage, getWorkdayVolunteerTotal } = useParish();
  const { pastoralGroups, workdays } = state;

  const [boxForm, setBoxForm] = useState({
    type: 'Intención de Oración',
    name: '',
    whatsapp: '',
    email: '',
    message: '',
  });
  const [boxSent, setBoxSent] = useState(false);

  useEffect(() => {
    if (scrollTarget === 'buzon') {
      const el = document.getElementById('buzon-parroquial');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
      if (onClearScrollTarget) onClearScrollTarget();
    }
  }, [scrollTarget, onClearScrollTarget]);

  const handleMailboxSubmit = async (e) => {
    e.preventDefault();
    const ok = await submitMailboxMessage(boxForm);
    if (!ok) return;
    setBoxSent(true);
    setBoxForm({
      type: 'Intención de Oración',
      name: '',
      whatsapp: '',
      email: '',
      message: '',
    });
  };

  const activeWorkdays = workdays.filter((w) => w.active);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* 1. GRUPOS PASTORALES (JÓVENES, FAMILIAS Y COMUNIDAD) */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-burgundy">
            <Sparkles className="w-3.5 h-3.5" />
            Comunidad Abierta e Intergeneracional
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-marian">
            ¿En qué espacio te gustaría participar?
          </h1>
          <p className="text-charcoal-muted text-base leading-relaxed">
            Tanto si eres joven buscando amigos en la fe, músico, padre de familia o vecino con
            deseo de ayudar, en San Gregorio Magno hay un lugar para ti sin trámites complicados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pastoralGroups.map((group) => (
            <div
              key={group.id}
              className={`rounded-2xl p-6 border shadow-card flex flex-col justify-between transition-all ${
                group.highlight
                  ? 'bg-gradient-to-b from-white to-ivory-warm/60 border-gold/50 ring-1 ring-gold/20'
                  : 'bg-white border-ivory-border'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      group.highlight
                        ? 'bg-burgundy text-white'
                        : 'bg-marian-soft text-marian'
                    }`}
                  >
                    {group.badge}
                  </span>
                  <Users className="w-4 h-4 text-gold-dark" />
                </div>

                <h2 className="font-serif text-xl font-bold text-marian">{group.name}</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">{group.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-ivory-border space-y-3">
                <div className="text-xs space-y-1 text-charcoal-muted">
                  <div>
                    <strong className="text-charcoal">Perfil:</strong> {group.audience}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                    <span>{group.schedule}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'pastoral', group })}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    group.highlight
                      ? 'bg-marian text-white hover:bg-marian-light'
                      : 'bg-ivory-warm text-marian hover:bg-marian hover:text-white border border-ivory-border'
                  }`}
                >
                  Quiero sumarme / Recibir info
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. JORNADAS DE TRABAJO Y CONVOCATORIAS ABIERTAS */}
      {activeWorkdays.length > 0 && (
        <section className="space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-olive">
              Voluntariado Puntual · Sin Compromiso Fijo
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-marian mt-1">
              Jornadas de Trabajo y Convocatorias Activas
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted mt-1">
              Si tienes pocas horas libres pero mucha voluntad de colaborar, apúntate a una jornada
              puntual convocada por la parroquia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {activeWorkdays.map((wk) => {
              const count = getWorkdayVolunteerTotal(wk);
              const pct = Math.min(100, Math.round((count / wk.goalVolunteers) * 100));
              return (
                <div
                  key={wk.id}
                  className="bg-white rounded-3xl border border-ivory-border p-6 shadow-card flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-burgundy-soft text-burgundy">
                        {wk.tag}
                      </span>
                      <span className="text-xs font-medium text-charcoal-muted">
                        {wk.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-marian">{wk.title}</h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed">{wk.description}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-ivory-border">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-marian">
                          {count} de {wk.goalVolunteers} personas inscritas
                        </span>
                        <span className="text-olive">{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-ivory-warm overflow-hidden">
                        <div
                          className="h-full bg-olive rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-charcoal-muted">Punto: {wk.location}</span>
                      <button
                        type="button"
                        onClick={() => onOpenModal({ type: 'workday', workday: wk })}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-burgundy text-white text-xs sm:text-sm font-semibold hover:bg-burgundy-dark transition-colors"
                      >
                        <HandHeart className="w-4 h-4 text-[#F5D487]" />
                        Inscribirme en 15 seg
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. BUZÓN PARROQUIAL (CONSULTAS E INTENCIONES DE ORACIÓN) */}
      <section id="buzon-parroquial" className="scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#FFFDF7] rounded-3xl border border-ivory-border border-t-4 border-t-burgundy p-6 sm:p-8 shadow-card">
            <div className="flex items-start gap-3.5 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-olive-soft text-olive flex items-center justify-center shrink-0">
                <MessageSquareHeart className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-marian">Buzón Parroquial</h2>
                <p className="text-sm text-charcoal-muted mt-0.5">
                  Envíanos tus intenciones de oración comunitaria, consultas pastorales o ideas para
                  nuestra parroquia en Mangomarca.
                </p>
              </div>
            </div>

            {boxSent && (
              <div className="mb-5 bg-olive-soft border border-olive/30 rounded-2xl p-4 flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-olive-dark">
                    ¡Gracias por escribirnos! Tu mensaje ya llegó al Buzón Parroquial.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBoxSent(false)}
                    className="text-xs font-semibold text-olive underline mt-1"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleMailboxSubmit} className="space-y-4">
              {/* Selector de tipo */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1.5">
                  Motivo de tu mensaje
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    'Intención de Oración',
                    'Consulta General',
                    'Ofrecimiento de Apoyo',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBoxForm({ ...boxForm, type: option })}
                      className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        boxForm.type === option
                          ? 'bg-marian text-white border-marian'
                          : 'bg-ivory/70 text-charcoal border-ivory-border hover:bg-ivory-warm'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Nombre o familia *
                  </label>
                  <input
                    type="text"
                    required
                    value={boxForm.name}
                    onChange={(e) => setBoxForm({ ...boxForm, name: e.target.value })}
                    placeholder="Tu nombre"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    WhatsApp (opc.)
                  </label>
                  <input
                    type="tel"
                    value={boxForm.whatsapp}
                    onChange={(e) => setBoxForm({ ...boxForm, whatsapp: e.target.value })}
                    placeholder="987 654 321"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Correo *
                  </label>
                  <input
                    type="email"
                    required
                    value={boxForm.email}
                    onChange={(e) => setBoxForm({ ...boxForm, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  {boxForm.type === 'Intención de Oración'
                    ? 'Escribe tu petición o intención de oración *'
                    : 'Escribe tu consulta o mensaje *'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={boxForm.message}
                  onChange={(e) => setBoxForm({ ...boxForm, message: e.target.value })}
                  placeholder={
                    boxForm.type === 'Intención de Oración'
                      ? 'Ej. Por la salud y fortaleza de nuestra familia...'
                      : 'Cuéntanos en qué podemos orientarte...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-marian text-white text-sm font-semibold hover:bg-marian-light shadow-sm transition-colors"
                >
                  <Send className="w-4 h-4 text-gold" />
                  Enviar al Buzón Parroquial
                </button>
              </div>
            </form>
          </div>

          {/* Tarjeta lateral: Escucha directa con el Padre */}
          <div className="lg:col-span-5 bg-ivory-warm rounded-3xl border border-ivory-border p-6 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-burgundy text-white flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-marian">
              ¿Prefieres conversar en persona con el P. Víctor?
            </h3>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              A veces una conversación tranquila de 15 minutos ayuda mucho más que un trámite.
              Si buscas dirección espiritual, confesión, bendecir tu hogar o plantear una iniciativa
              juvenil o barrial, coordina aquí tu horario disponible.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'appointment' })}
              className="w-full py-3 px-5 rounded-xl bg-burgundy text-white font-semibold text-sm hover:bg-burgundy-dark transition-colors"
            >
              Agendar conversación o cita pastoral
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
