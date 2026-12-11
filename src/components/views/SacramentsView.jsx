import React, { useState } from 'react';
import {
  FileText,
  Bell,
  CheckCircle2,
  MessageCircleHeart,
  Users,
  MailCheck,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';

export default function SacramentsView({ onOpenModal }) {
  const { state, submitCertificateRequest, getWaitlistCount } = useParish();
  const { sacramentCampaigns } = state;

  const [form, setForm] = useState({
    certificateType: 'Partida de Bautismo',
    holderName: '',
    approxYear: '',
    parentsOrSpouse: '',
    applicantName: '',
    whatsapp: '',
    email: '',
    purpose: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await submitCertificateRequest(form);
    if (!ok) return;
    setSubmitted(true);
    setForm({
      certificateType: 'Partida de Bautismo',
      holderName: '',
      approxYear: '',
      parentsOrSpouse: '',
      applicantName: '',
      whatsapp: '',
      email: '',
      purpose: '',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Encabezado */}
      <div className="max-w-3xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-burgundy">
          ✠ Servicio Pastoral sin Colas
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-marian">
          Sacramentos, Partidas y Acompañamiento
        </h1>
        <p className="text-charcoal-muted text-base leading-relaxed">
          Adelanta la búsqueda de partidas desde casa para evitar viajes dobles, o déjanos tu
          contacto para avisarte apenas abran las próximas inscripciones sacramentales.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* A) FORMULARIO DE ACTAS / PARTIDAS */}
        <div className="lg:col-span-7 bg-[#FFFDF7] rounded-3xl border border-ivory-border border-t-4 border-t-marian p-6 sm:p-8 shadow-card">
          <div className="flex items-start gap-3.5 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-marian text-gold flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-marian">
                Solicitar Acta o Partida Parroquial
              </h2>
              <p className="text-sm text-charcoal-muted mt-0.5">
                Secretaría buscará el registro en los libros parroquiales y te confirmará por
                WhatsApp o correo cuando esté lista para recoger.
              </p>
            </div>
          </div>

          {submitted && (
            <div className="mb-6 bg-olive-soft border border-olive/30 rounded-2xl p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-olive shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-olive-dark">
                  ¡Solicitud registrada correctamente!
                </p>
                <p className="text-charcoal-muted mt-0.5">
                  Ya aparece en la bandeja de Secretaría (puedes verificarlo abriendo el botón{' '}
                  <strong>Acceso Parroquial</strong> arriba a la derecha).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-olive underline mt-2"
                >
                  Enviar otra solicitud
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Documento requerido *
                </label>
                <select
                  value={form.certificateType}
                  onChange={(e) => setForm({ ...form, certificateType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                >
                  <option value="Partida de Bautismo">Partida de Bautismo</option>
                  <option value="Acta de Confirmación">Acta de Confirmación</option>
                  <option value="Partida de Matrimonio">Partida de Matrimonio</option>
                  <option value="Constancia de Primera Comunión">
                    Constancia de Primera Comunión
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Año aproximado del sacramento *
                </label>
                <input
                  type="text"
                  required
                  value={form.approxYear}
                  onChange={(e) => setForm({ ...form, approxYear: e.target.value })}
                  placeholder="Ej. 2005 o entre 2004 y 2006"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-charcoal mb-1">
                Nombres y apellidos completos del titular de la partida *
              </label>
              <input
                type="text"
                required
                value={form.holderName}
                onChange={(e) => setForm({ ...form, holderName: e.target.value })}
                placeholder="Tal como figura en su DNI o partida"
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-charcoal mb-1">
                Nombres de los padres (o del cónyuge si es Matrimonio) *
              </label>
              <input
                type="text"
                required
                value={form.parentsOrSpouse}
                onChange={(e) => setForm({ ...form, parentsOrSpouse: e.target.value })}
                placeholder="Ayuda a ubicar el libro con mayor rapidez"
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Quién solicita *
                </label>
                <input
                  type="text"
                  required
                  value={form.applicantName}
                  onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
                  placeholder="Tu nombre"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  placeholder="987 654 321"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-1">
                  Correo electrónico *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="correo@ejemplo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-charcoal mb-1">
                Motivo del trámite o nota adicional
              </label>
              <input
                type="text"
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                placeholder="Ej. Para matrimonio, para padrino de bautismo, uso personal..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-marian/25 focus:border-marian text-sm"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-muted">
                <MailCheck className="w-4 h-4 text-olive shrink-0" />
                Envía respaldo al despacho parroquial
              </span>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-marian text-white font-semibold text-sm hover:bg-marian-light shadow-sm transition-colors"
              >
                Enviar solicitud de búsqueda
              </button>
            </div>
          </form>
        </div>

        {/* B) PRÓXIMAS INSCRIPCIONES ("AVÍSAME CUANDO ABRAN") + PUENTE CON EL PADRE */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-ivory-warm/80 rounded-3xl border border-ivory-border p-6 space-y-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
                Lista de Espera Inteligente
              </span>
              <h2 className="font-serif text-2xl font-bold text-marian mt-0.5">
                Próximas Inscripciones
              </h2>
              <p className="text-sm text-charcoal-muted mt-1">
                ¿Aún no abren inscripciones? Regístrate en <strong>«Avísame cuando abran»</strong> y
                recibirás las fechas oficiales y requisitos directo en tu WhatsApp.
              </p>
            </div>

            <div className="space-y-3.5">
              {sacramentCampaigns.map((camp) => {
                const count = getWaitlistCount(camp.sacrament);
                return (
                  <div
                    key={camp.id}
                    className="bg-white rounded-2xl border border-ivory-border p-4 shadow-sm space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-marian text-base">
                        {camp.sacrament}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-marian-soft text-marian shrink-0">
                        <Users className="w-3 h-3" />
                        {count} en lista
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-burgundy">{camp.tentativeDate}</p>
                    <p className="text-xs text-charcoal-muted leading-relaxed">
                      <strong>Dirigido a:</strong> {camp.target}.{' '}
                      <span className="text-charcoal-subtle">
                        Ref: {camp.requirementsHint}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({ type: 'waitlist', sacrament: camp.sacrament })
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-ivory-warm hover:bg-marian hover:text-white text-marian font-semibold text-xs sm:text-sm border border-ivory-border transition-colors"
                    >
                      <Bell className="w-3.5 h-3.5 text-gold-dark" />
                      Avísame cuando abran
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* C) PUENTE DIRECTO: CONVERSAR CON EL PADRE */}
          <div className="bg-marian text-white rounded-3xl p-6 space-y-3 shadow-warm">
            <div className="flex items-center gap-2.5 text-[#F5D487] text-xs font-semibold uppercase tracking-wider">
              <MessageCircleHeart className="w-4 h-4" />
              Puente Pastoral sin Fricción
            </div>
            <h3 className="font-serif text-xl font-bold">
              ¿Necesitas conversar con el Padre o tienes un caso especial?
            </h3>
            <p className="text-sm text-ivory/85 leading-relaxed">
              Muchos jóvenes y trabajadores desean acercarse pero no llegan entre 5 y 7 p. m.
              Déjanos tu disponibilidad para coordinar una cita o llamada breve.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'appointment' })}
              className="w-full py-2.5 px-4 rounded-xl bg-gold text-marian-dark font-bold text-sm hover:bg-[#d6ac52] transition-colors"
            >
              Solicitar cita o conversación pastoral
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
