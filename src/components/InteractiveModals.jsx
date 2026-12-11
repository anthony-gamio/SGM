import React, { useState, useEffect } from 'react';
import { X, Bell, HandHeart, Users, MessageCircleHeart, CheckCircle2 } from 'lucide-react';
import { useParish } from '../context/ParishContext';

export default function InteractiveModals({ modalState, onClose }) {
  const {
    addToWaitlist,
    registerVolunteer,
    registerPastoralInterest,
    submitPriestAppointment,
  } = useParish();

  // Waitlist form
  const [wlForm, setWlForm] = useState({ name: '', email: '', whatsapp: '' });
  // Workday volunteer form
  const [volForm, setVolForm] = useState({
    name: '',
    ageGroup: 'Joven (18–29)',
    whatsapp: '',
    roleNote: '',
  });
  // Pastoral interest form
  const [pastoralForm, setPastoralForm] = useState({
    name: '',
    age: '',
    whatsapp: '',
    note: '',
  });
  // Priest appointment form
  const [apptForm, setApptForm] = useState({
    topic: 'Conversación pastoral / Escucha personal',
    name: '',
    whatsapp: '',
    email: '',
    preferredSlot: 'Entre semana tarde (5:00 – 8:00 p. m.)',
    message: '',
  });

  useEffect(() => {
    if (!modalState) return;
    setWlForm({ name: '', email: '', whatsapp: '' });
    setVolForm({ name: '', ageGroup: 'Joven (18–29)', whatsapp: '', roleNote: '' });
    setPastoralForm({ name: '', age: '', whatsapp: '', note: '' });
    setApptForm({
      topic: modalState.defaultTopic || 'Conversación pastoral / Escucha personal',
      name: '',
      whatsapp: '',
      email: '',
      preferredSlot: 'Entre semana tarde (5:00 – 8:00 p. m.)',
      message: '',
    });
  }, [modalState]);

  if (!modalState) return null;

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    addToWaitlist({
      sacrament: modalState.sacrament,
      ...wlForm,
    });
    onClose();
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    registerVolunteer(modalState.workday.id, volForm);
    onClose();
  };

  const handlePastoralSubmit = (e) => {
    e.preventDefault();
    registerPastoralInterest({
      groupName: modalState.group.name,
      ...pastoralForm,
    });
    onClose();
  };

  const handleApptSubmit = (e) => {
    e.preventDefault();
    submitPriestAppointment(apptForm);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-marian-dark/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-ivory border border-ivory-border rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden my-8 animate-modal">
        {/* Modal 1: Avísame cuando abran inscripciones */}
        {modalState.type === 'waitlist' && (
          <>
            <div className="bg-marian text-white px-6 py-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold shrink-0">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gold font-semibold">
                    Aviso de Inscripciones
                  </span>
                  <h3 className="font-serif text-lg font-bold leading-snug">
                    {modalState.sacrament}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-white/75 hover:text-white p-1"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleWaitlistSubmit} className="p-6 space-y-4">
              <p className="text-sm text-charcoal-muted">
                Déjanos tus datos y secretaría te avisará por WhatsApp y correo apenas se abran
                las inscripciones y requisitos confirmados.
              </p>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  value={wlForm.name}
                  onChange={(e) => setWlForm({ ...wlForm, name: e.target.value })}
                  placeholder="Ej. Rosa María Huerta o nombre del joven"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    WhatsApp / Celular *
                  </label>
                  <input
                    type="tel"
                    required
                    value={wlForm.whatsapp}
                    onChange={(e) => setWlForm({ ...wlForm, whatsapp: e.target.value })}
                    placeholder="Ej. 987 654 321"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Correo electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={wlForm.email}
                    onChange={(e) => setWlForm({ ...wlForm, email: e.target.value })}
                    placeholder="tucorreo@ejemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-charcoal-muted hover:bg-ivory-warm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-marian text-white hover:bg-marian-light shadow-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                  Avísame cuando abran
                </button>
              </div>
            </form>
          </>
        )}

        {/* Modal 2: Inscripción rápida en 15 seg a Jornada / Voluntariado */}
        {modalState.type === 'workday' && modalState.workday && (
          <>
            <div className="bg-burgundy text-white px-6 py-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#F5D487] shrink-0">
                  <HandHeart className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#F5D487] font-semibold">
                    Manos a la Obra · Inscripción Rápida
                  </span>
                  <h3 className="font-serif text-lg font-bold leading-snug">
                    {modalState.workday.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-white/75 hover:text-white p-1"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleVolunteerSubmit} className="p-6 space-y-4">
              <div className="bg-ivory-warm border border-ivory-border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-charcoal">
                <strong>Cuándo:</strong> {modalState.workday.dateLabel} ·{' '}
                <strong>Lugar:</strong> {modalState.workday.location}
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Tu nombre (o familia/grupo) *
                </label>
                <input
                  type="text"
                  required
                  value={volForm.name}
                  onChange={(e) => setVolForm({ ...volForm, name: e.target.value })}
                  placeholder="Ej. Diego Huamán o Familia Mendoza"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/25 focus:border-burgundy text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Etapa / Participación
                  </label>
                  <select
                    value={volForm.ageGroup}
                    onChange={(e) => setVolForm({ ...volForm, ageGroup: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/25 focus:border-burgundy text-sm"
                  >
                    <option value="Joven (15–17)">Joven (15–17 años)</option>
                    <option value="Joven (18–29)">Joven (18–29 años)</option>
                    <option value="Adulto">Adulto</option>
                    <option value="Familia / Grupo">Vamos en familia / amigos</option>
                    <option value="Adulto Mayor">Adulto Mayor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    WhatsApp de coordinación *
                  </label>
                  <input
                    type="tel"
                    required
                    value={volForm.whatsapp}
                    onChange={(e) => setVolForm({ ...volForm, whatsapp: e.target.value })}
                    placeholder="Ej. 987 654 321"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/25 focus:border-burgundy text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  ¿En qué horario o tarea te gustaría apoyar? (Opcional)
                </label>
                <input
                  type="text"
                  value={volForm.roleNote}
                  onChange={(e) => setVolForm({ ...volForm, roleNote: e.target.value })}
                  placeholder="Ej. Puedo de 9 a 11 a. m., llevo herramientas o guitarra"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/25 focus:border-burgundy text-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-charcoal-muted hover:bg-ivory-warm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-burgundy text-white hover:bg-burgundy-dark shadow-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#F5D487]" />
                  Confirmar mi participación
                </button>
              </div>
            </form>
          </>
        )}

        {/* Modal 3: Sumarme a una Pastoral */}
        {modalState.type === 'pastoral' && modalState.group && (
          <>
            <div className="bg-marian text-white px-6 py-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gold font-semibold">
                    Integrarme a Comunidad
                  </span>
                  <h3 className="font-serif text-lg font-bold leading-snug">
                    {modalState.group.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-white/75 hover:text-white p-1"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePastoralSubmit} className="p-6 space-y-4">
              <p className="text-sm text-charcoal-muted">
                ¡Qué alegría que quieras acercarte! Déjanos tu contacto y el coordinador(a) del
                grupo te escribirá por WhatsApp para darte la bienvenida sin compromiso.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Tu nombre *
                  </label>
                  <input
                    type="text"
                    required
                    value={pastoralForm.name}
                    onChange={(e) => setPastoralForm({ ...pastoralForm, name: e.target.value })}
                    placeholder="Nombre y apellido"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Edad (opc.)
                  </label>
                  <input
                    type="text"
                    value={pastoralForm.age}
                    onChange={(e) => setPastoralForm({ ...pastoralForm, age: e.target.value })}
                    placeholder="Ej. 19 años"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  WhatsApp / Celular *
                </label>
                <input
                  type="tel"
                  required
                  value={pastoralForm.whatsapp}
                  onChange={(e) => setPastoralForm({ ...pastoralForm, whatsapp: e.target.value })}
                  placeholder="Ej. 987 654 321"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Cuéntanos brevemente de ti (Opcional)
                </label>
                <textarea
                  rows={2}
                  value={pastoralForm.note}
                  onChange={(e) => setPastoralForm({ ...pastoralForm, note: e.target.value })}
                  placeholder="Ej. Me gustaría conocer el horario de reuniones o apoyar con música..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-charcoal-muted hover:bg-ivory-warm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-marian text-white hover:bg-marian-light shadow-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                  Quiero sumarme
                </button>
              </div>
            </form>
          </>
        )}

        {/* Modal 4: Conversar con el Padre / Solicitar Cita sin fricción */}
        {modalState.type === 'appointment' && (
          <>
            <div className="bg-marian text-white px-6 py-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold shrink-0">
                  <MessageCircleHeart className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gold font-semibold">
                    Puente Pastoral Directo
                  </span>
                  <h3 className="font-serif text-lg font-bold leading-snug">
                    Conversar con el Padre / Solicitar Cita
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-white/75 hover:text-white p-1"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApptSubmit} className="p-6 space-y-4">
              <p className="text-sm text-charcoal-muted">
                Si por trabajo o estudios se te complica acercarte en horario de oficina, déjanos
                tu disponibilidad para coordinar un momento de escucha, confesión o bendición.
              </p>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  ¿Para qué te gustaría acercarte?
                </label>
                <select
                  value={apptForm.topic}
                  onChange={(e) => setApptForm({ ...apptForm, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                >
                  <option value="Conversación pastoral / Escucha personal">
                    Conversación pastoral / Escucha personal
                  </option>
                  <option value="Confesión o Dirección espiritual">
                    Confesión o Dirección espiritual
                  </option>
                  <option value="Bendición de hogar / Visita a enfermo">
                    Bendición de hogar / Comunión a enfermo
                  </option>
                  <option value="Proponer iniciativa juvenil o voluntariado">
                    Proponer una iniciativa juvenil o apoyo comunitario
                  </option>
                  <option value="Orientación para matrimonio o sacramento">
                    Orientación especial para matrimonio o sacramento
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    Tu nombre *
                  </label>
                  <input
                    type="text"
                    required
                    value={apptForm.name}
                    onChange={(e) => setApptForm({ ...apptForm, name: e.target.value })}
                    placeholder="Nombre y apellido"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">
                    WhatsApp / Celular *
                  </label>
                  <input
                    type="tel"
                    required
                    value={apptForm.whatsapp}
                    onChange={(e) => setApptForm({ ...apptForm, whatsapp: e.target.value })}
                    placeholder="Ej. 987 654 321"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  ¿En qué horarios tienes mayor facilidad? *
                </label>
                <select
                  value={apptForm.preferredSlot}
                  onChange={(e) => setApptForm({ ...apptForm, preferredSlot: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                >
                  <option value="Entre semana tarde (5:00 – 8:00 p. m.)">
                    Entre semana por la tarde/noche (5:00 – 8:00 p. m.)
                  </option>
                  <option value="Después de la Misa de 7:00 p. m.">
                    Brevemente después de la Misa de 7:00 p. m.
                  </option>
                  <option value="Sábado por la mañana">Sábado por la mañana</option>
                  <option value="Domingo entre Misas">Domingo después de Misa</option>
                  <option value="Prefiero coordinar por WhatsApp primero">
                    Prefiero coordinar por WhatsApp primero
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Mensaje breve (Opcional)
                </label>
                <textarea
                  rows={2}
                  value={apptForm.message}
                  onChange={(e) => setApptForm({ ...apptForm, message: e.target.value })}
                  placeholder="Coméntanos brevemente cómo podemos ayudarte..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-white focus:outline-none focus:ring-2 focus:ring-marian/30 focus:border-marian text-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-charcoal-muted hover:bg-ivory-warm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-marian text-white hover:bg-marian-light shadow-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                  Enviar solicitud
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
