import React, { useState } from 'react';
import {
  ShieldCheck,
  Radio,
  CalendarPlus,
  Inbox,
  BellRing,
  HandHeart,
  RotateCcw,
  ArrowLeft,
  Trash2,
  Mail,
  MessageCircle,
  Download,
  Copy,
  Check,
  PlusCircle,
  MailCheck,
  Clock,
  Sparkles,
  Users,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';
import {
  buildWhatsAppUrl,
  buildMailtoUrl,
  downloadCsv,
} from '../../utils/contactHelpers';

const TABS = [
  { id: 'estado', label: '1. Estado, Horarios y Avisos', icon: Radio },
  { id: 'participacion', label: '2. Jornadas y Participación', icon: HandHeart },
  { id: 'calendario', label: '3. Calendario y Eventos', icon: CalendarPlus },
  { id: 'bandeja', label: '4. Trámites, Citas y Buzón', icon: Inbox },
  { id: 'avisame', label: '5. Lista «Avísame»', icon: BellRing },
];

export default function AdminPanel({ onExitAdmin }) {
  const {
    state,
    notify,
    updateLiveStatus,
    updateSchedules,
    updateParishInfo,
    addEvent,
    deleteEvent,
    addWorkday,
    toggleWorkdayActive,
    deleteWorkday,
    updateCertificateStatus,
    updateAppointmentStatus,
    updateMailboxStatus,
    resetDemoData,
  } = useParish();

  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('estado');

  // Local editable schedule state
  const [schedDraft, setSchedDraft] = useState(state.schedules);
  const [heroUrlDraft, setHeroUrlDraft] = useState(state.parishInfo.heroImage);
  const [noticeDraft, setNoticeDraft] = useState(state.liveStatus.urgentNoticeText);

  // Event creation form
  const [evForm, setEvForm] = useState({
    title: '',
    category: 'Liturgia',
    dateLabel: '',
    location: 'Templo Principal',
    description: '',
  });

  // Workday creation form
  const [wkForm, setWkForm] = useState({
    title: '',
    tag: 'Jornada de Trabajo',
    dateLabel: '',
    location: 'Atrio Parroquial',
    goalVolunteers: 20,
    description: '',
  });

  // Filters
  const [inboxFilter, setInboxFilter] = useState('todos');
  const [waitlistFilter, setWaitlistFilter] = useState('Todos');
  const [copiedWaitlist, setCopiedWaitlist] = useState(false);

  // Pantalla amigable de ingreso Demo ("Ingresar como Secretaría / Encargado")
  if (!authenticated) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 sm:py-16">
        <div className="bg-[#FFFDF7] rounded-3xl border-2 border-gold/55 p-7 sm:p-9 shadow-warm text-center space-y-5">
          <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-gold/80 shadow-md mx-auto bg-[#FDD043]">
            <img
              src="/logo-sgm.jpg"
              alt="Escudo Parroquia San Gregorio Magno"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
              Demostración Interactiva · Sin Contraseña
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-marian">
              Panel Parroquial – San Gregorio Magno
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Diseñado para que <strong>Secretaría, encargados o el P. Víctor</strong> actualicen el
              estado del templo, horarios, jornadas, calendario y trámites desde celular o
              computadora sin depender de un programador.
            </p>
          </div>

          <div className="bg-ivory rounded-2xl p-4 border border-ivory-border text-xs text-left text-charcoal-muted space-y-1">
            <p className="font-semibold text-marian">¿Qué puedes probar en esta reunión?</p>
            <p>• Cambiar en vivo si el Templo o la Capilla del Santísimo están abiertos.</p>
            <p>• Modificar cualquier horario fijo o publicar un aviso urgente en portada.</p>
            <p>• Convocar una jornada de trabajo, atender partidas por WhatsApp y exportar CSV.</p>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => setAuthenticated(true)}
              className="w-full py-3.5 px-6 rounded-xl bg-marian text-white font-semibold text-sm sm:text-base hover:bg-marian-light shadow-warm transition-all"
            >
              Ingresar como Secretaría / Encargado
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-charcoal-muted hover:bg-ivory-warm"
            >
              Volver a la web pública
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Totales para cabecera del Centro de Mando
  const totalVolunteers =
    state.workdays.reduce(
      (acc, w) => acc + (w.seedBaseCount || 0) + w.volunteers.length,
      0
    ) + state.pastoralSignups.length;

  const pendingInboxCount =
    state.certificateRequests.filter((i) => i.status === 'Pendiente').length +
    state.priestAppointments.filter((i) => i.status === 'Pendiente').length +
    state.mailboxMessages.filter((i) => i.status === 'Pendiente').length;

  const filteredWaitlist =
    waitlistFilter === 'Todos'
      ? state.waitlist
      : state.waitlist.filter((w) => w.sacrament === waitlistFilter);

  const handleSaveSchedules = (e) => {
    e.preventDefault();
    updateSchedules(schedDraft);
    updateLiveStatus({ officeHoursShort: schedDraft.office.replace(/^[^,]+,\s*/, '') });
    if (heroUrlDraft.trim()) {
      updateParishInfo({ heroImage: heroUrlDraft.trim() });
    }
  };

  const handleSaveNotice = (e) => {
    e.preventDefault();
    updateLiveStatus({ urgentNoticeText: noticeDraft, urgentNoticeActive: true });
    notify('Aviso publicado en tiempo real en la Portada.');
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    addEvent(evForm);
    setEvForm({
      title: '',
      category: 'Liturgia',
      dateLabel: '',
      location: 'Templo Principal',
      description: '',
    });
  };

  const handleCreateWorkday = (e) => {
    e.preventDefault();
    addWorkday(wkForm);
    setWkForm({
      title: '',
      tag: 'Jornada de Trabajo',
      dateLabel: '',
      location: 'Atrio Parroquial',
      goalVolunteers: 20,
      description: '',
    });
  };

  const handleCopyWaitlistContacts = () => {
    const text = filteredWaitlist
      .map((w) => `${w.name} (${w.sacrament}) - WhatsApp: ${w.whatsapp} - Email: ${w.email}`)
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopiedWaitlist(true);
    notify(`${filteredWaitlist.length} contactos copiados al portapapeles.`);
    setTimeout(() => setCopiedWaitlist(false), 2500);
  };

  const handleExportWaitlistCsv = () => {
    downloadCsv(
      'lista_avisame_san_gregorio_magno.csv',
      ['Sacramento', 'Nombre', 'WhatsApp', 'Correo', 'Fecha Registro'],
      filteredWaitlist.map((w) => [w.sacrament, w.name, w.whatsapp, w.email, w.createdAt])
    );
    notify('Archivo CSV descargado correctamente.');
  };

  const handleExportParticipationCsv = () => {
    const rows = [
      ...state.workdays.flatMap((w) =>
        w.volunteers.map((v) => [
          'Jornada / Convocatoria',
          w.title,
          v.name,
          v.ageGroup,
          v.whatsapp,
          v.roleNote || '',
          v.createdAt,
        ])
      ),
      ...state.pastoralSignups.map((p) => [
        'Interés en Pastoral',
        p.groupName,
        p.name,
        p.age || 'No especificada',
        p.whatsapp,
        p.note || '',
        p.createdAt,
      ]),
    ];

    downloadCsv(
      'participacion_comunitaria_sgm.csv',
      ['Tipo', 'Espacio o Jornada', 'Nombre', 'Etapa / Edad', 'WhatsApp', 'Nota', 'Registrado'],
      rows
    );
    notify('Base de participación exportada en CSV.');
  };

  const handleResetAll = () => {
    resetDemoData();
    setTimeout(() => {
      window.location.reload();
    }, 350);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Barra superior del Panel */}
      <div className="bg-marian text-white rounded-3xl p-6 sm:p-7 shadow-warm flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5D487]">
            <ShieldCheck className="w-4 h-4" />
            Centro de Mando Parroquial · Modo Demo Editable
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold">
            Gestión de Secretaría y Vida Comunitaria
          </h1>
          <p className="text-xs sm:text-sm text-ivory/80">
            Todo cambio aquí impacta de inmediato en la barra superior, portada y secciones públicas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-ivory border border-white/15 transition-colors"
            title="Volver a los datos originales de ejemplo"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gold" />
            Restaurar demo
          </button>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold text-marian-dark text-xs sm:text-sm font-bold hover:bg-[#d6ac52] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver cambios en Web Pública
          </button>
        </div>
      </div>

      {/* Resumen Rápido de Participación para el Párroco */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-ivory-border p-4">
          <span className="text-xs text-charcoal-muted">Estado en Vivo</span>
          <div className="font-serif font-bold text-lg text-marian mt-0.5">
            {state.liveStatus.templeOpen ? 'Templo Abierto' : 'Templo Cerrado'}
          </div>
          <span className="text-xs text-gold-dark font-medium">
            Santísimo: {state.liveStatus.santisimoOpen ? 'Expuesto' : 'Cerrado'}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-ivory-border p-4">
          <span className="text-xs text-charcoal-muted">Participación Activa</span>
          <div className="font-serif font-bold text-lg text-olive mt-0.5">
            {totalVolunteers} inscritos
          </div>
          <span className="text-xs text-charcoal-subtle">
            En jornadas y grupos pastorales
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-ivory-border p-4">
          <span className="text-xs text-charcoal-muted">Bandeja por Atender</span>
          <div className="font-serif font-bold text-lg text-burgundy mt-0.5">
            {pendingInboxCount} pendientes
          </div>
          <span className="text-xs text-charcoal-subtle">
            Partidas, citas con el Padre y buzón
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-ivory-border p-4">
          <span className="text-xs text-charcoal-muted">Interesados Sacramentos</span>
          <div className="font-serif font-bold text-lg text-marian mt-0.5">
            {state.waitlist.length} personas
          </div>
          <span className="text-xs text-charcoal-subtle">
            En lista «Avísame cuando abran»
          </span>
        </div>
      </div>

      {/* Navegación de Pestañas */}
      <div className="flex overflow-x-auto gap-2 pb-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all ${
                active
                  ? 'bg-marian text-white border-marian shadow-sm'
                  : 'bg-white text-charcoal hover:bg-ivory-warm border-ivory-border'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-gold' : 'text-marian'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* PESTAÑA 1: ESTADO, HORARIOS Y AVISOS                                  */}
      {/* ===================================================================== */}
      {activeTab === 'estado' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interruptores en Vivo + Aviso Rápido */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-marian">
                  Interruptores de Estado en Vivo
                </h2>
                <p className="text-xs sm:text-sm text-charcoal-muted">
                  Toca un interruptor para cambiar al instante la barra superior de toda la web
                  (ideal para feriados o cambios de último minuto).
                </p>
              </div>

              {/* Switch 1: Templo Abierto */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-ivory border border-ivory-border">
                <div>
                  <p className="font-semibold text-charcoal text-sm sm:text-base">
                    Templo Abierto
                  </p>
                  <p className="text-xs text-charcoal-muted">
                    Muestra «Templo: {state.liveStatus.templeOpen ? 'Abierto' : 'Cerrado'}» arriba
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateLiveStatus({ templeOpen: !state.liveStatus.templeOpen })
                  }
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    state.liveStatus.templeOpen ? 'bg-olive' : 'bg-charcoal-subtle/40'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                      state.liveStatus.templeOpen ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Switch 2: Santísimo Expuesto */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-ivory border border-gold/40">
                <div>
                  <p className="font-semibold text-charcoal text-sm sm:text-base flex items-center gap-1.5">
                    <span>Capilla del Santísimo Expuesto</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-gold inline-block" />
                  </p>
                  <p className="text-xs text-charcoal-muted">
                    Activa el punto dorado de adoración en vivo
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateLiveStatus({ santisimoOpen: !state.liveStatus.santisimoOpen })
                  }
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    state.liveStatus.santisimoOpen ? 'bg-gold' : 'bg-charcoal-subtle/40'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                      state.liveStatus.santisimoOpen ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Switch 3: Despacho Abierto */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-ivory border border-ivory-border">
                <div>
                  <p className="font-semibold text-charcoal text-sm sm:text-base">
                    Despacho Parroquial Atendiendo
                  </p>
                  <p className="text-xs text-charcoal-muted">
                    Muestra la etiqueta verde «Atendiendo» junto al horario
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateLiveStatus({ officeOpen: !state.liveStatus.officeOpen })
                  }
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    state.liveStatus.officeOpen ? 'bg-olive' : 'bg-charcoal-subtle/40'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                      state.liveStatus.officeOpen ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Aviso Rápido en Portada */}
            <form
              onSubmit={handleSaveNotice}
              className="bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-xl font-bold text-marian">
                    Aviso Rápido en Portada
                  </h2>
                  <p className="text-xs text-charcoal-muted">
                    Cintillo destacado para comunicados urgentes o fiestas patronales.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateLiveStatus({
                      urgentNoticeActive: !state.liveStatus.urgentNoticeActive,
                    })
                  }
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    state.liveStatus.urgentNoticeActive
                      ? 'bg-olive-soft text-olive'
                      : 'bg-ivory-warm text-charcoal-muted'
                  }`}
                >
                  {state.liveStatus.urgentNoticeActive ? 'Visible en portada' : 'Oculto'}
                </button>
              </div>

              <textarea
                rows={2}
                value={noticeDraft}
                onChange={(e) => setNoticeDraft(e.target.value)}
                placeholder="Escribe aquí un aviso parroquial importante..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-marian/25"
              />

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-burgundy text-white text-xs sm:text-sm font-semibold hover:bg-burgundy-dark transition-colors"
              >
                Publicar aviso en tiempo real
              </button>
            </form>
          </div>

          {/* Edición en Vivo de Horarios Fijos (Para validar en reunión con P. Víctor) */}
          <form
            onSubmit={handleSaveSchedules}
            className="lg:col-span-6 bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  Validación en Reunión
                </span>
                <h2 className="font-serif text-xl font-bold text-marian">
                  Editar Horarios Oficiales e Imagen
                </h2>
                <p className="text-xs text-charcoal-muted">
                  Si el P. Víctor corrige algún horario durante la reunión, actualízalo aquí mismo.
                </p>
              </div>
              <Clock className="w-5 h-5 text-gold-dark shrink-0" />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
                Misas Dominicales (separar horas con « · »)
              </label>
              <input
                type="text"
                value={schedDraft.sundayMasses}
                onChange={(e) =>
                  setSchedDraft({ ...schedDraft, sundayMasses: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
                Misas Diarias
              </label>
              <input
                type="text"
                value={schedDraft.dailyMasses}
                onChange={(e) =>
                  setSchedDraft({ ...schedDraft, dailyMasses: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
                Confesiones
              </label>
              <input
                type="text"
                value={schedDraft.confessions}
                onChange={(e) =>
                  setSchedDraft({ ...schedDraft, confessions: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
                Adoración / Capilla del Santísimo
              </label>
              <input
                type="text"
                value={schedDraft.adoration}
                onChange={(e) =>
                  setSchedDraft({ ...schedDraft, adoration: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
                Atención de Despacho Parroquial
              </label>
              <input
                type="text"
                value={schedDraft.office}
                onChange={(e) => setSchedDraft({ ...schedDraft, office: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
                Fotografía Principal de Portada (ruta o URL)
              </label>
              <input
                type="text"
                value={heroUrlDraft}
                onChange={(e) => setHeroUrlDraft(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 focus:bg-white text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-marian text-white font-semibold text-sm hover:bg-marian-light transition-colors"
            >
              Guardar horarios y actualizar toda la web
            </button>
          </form>
        </div>
      )}

      {/* ===================================================================== */}
      {/* PESTAÑA 2: JORNADAS DE TRABAJO Y PARTICIPACIÓN COMUNITARIA            */}
      {/* ===================================================================== */}
      {activeTab === 'participacion' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Formulario para convocar nueva jornada */}
            <form
              onSubmit={handleCreateWorkday}
              className="lg:col-span-5 bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
                  Convocar a la Comunidad
                </span>
                <h2 className="font-serif text-xl font-bold text-marian">
                  Crear Jornada o Voluntariado
                </h2>
                <p className="text-xs text-charcoal-muted">
                  Permite que el párroco convoque una jornada de trabajo, misión juvenil o campaña y
                  reciba inscritos en tiempo real.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Título de la convocatoria *
                </label>
                <input
                  type="text"
                  required
                  value={wkForm.title}
                  onChange={(e) => setWkForm({ ...wkForm, title: e.target.value })}
                  placeholder="Ej. Jornada de limpieza y armado de nacimiento"
                  className="w-full px-3.5 py-2 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Tipo</label>
                  <select
                    value={wkForm.tag}
                    onChange={(e) => setWkForm({ ...wkForm, tag: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                  >
                    <option value="Jornada de Trabajo">Jornada de Trabajo</option>
                    <option value="Convocatoria Joven">Convocatoria Joven</option>
                    <option value="Campaña Solidaria">Campaña Solidaria</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Meta voluntarios
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="200"
                    value={wkForm.goalVolunteers}
                    onChange={(e) =>
                      setWkForm({ ...wkForm, goalVolunteers: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Día y hora *
                  </label>
                  <input
                    type="text"
                    required
                    value={wkForm.dateLabel}
                    onChange={(e) => setWkForm({ ...wkForm, dateLabel: e.target.value })}
                    placeholder="Ej. Sábado 27 · 9:00 a. m."
                    className="w-full px-3.5 py-2 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Punto de encuentro *
                  </label>
                  <input
                    type="text"
                    required
                    value={wkForm.location}
                    onChange={(e) => setWkForm({ ...wkForm, location: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Invitación breve *
                </label>
                <textarea
                  rows={2}
                  required
                  value={wkForm.description}
                  onChange={(e) => setWkForm({ ...wkForm, description: e.target.value })}
                  placeholder="Describe brevemente en qué apoyarán..."
                  className="w-full px-3.5 py-2 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-burgundy text-white font-semibold text-sm hover:bg-burgundy-dark transition-colors"
              >
                <PlusCircle className="w-4 h-4 text-[#F5D487]" />
                Publicar convocatoria en la web
              </button>
            </form>

            {/* Listado de Jornadas e Inscritos */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-bold text-marian">
                  Voluntarios Inscritos e Interés en Pastorales
                </h2>
                <button
                  type="button"
                  onClick={handleExportParticipationCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-olive text-white text-xs font-semibold hover:bg-olive-dark transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exportar base de participación (CSV)
                </button>
              </div>

              {state.workdays.map((wk) => {
                const count = (wk.seedBaseCount || 0) + wk.volunteers.length;
                return (
                  <div
                    key={wk.id}
                    className="bg-white rounded-3xl border border-ivory-border p-5 shadow-card space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold-soft text-gold-dark">
                            {wk.tag}
                          </span>
                          <span className="text-xs text-charcoal-muted">{wk.dateLabel}</span>
                        </div>
                        <h3 className="font-serif font-bold text-lg text-marian mt-1">
                          {wk.title}
                        </h3>
                        <p className="text-xs text-olive font-semibold mt-0.5">
                          {count} de {wk.goalVolunteers} voluntarios apuntados
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleWorkdayActive(wk.id)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                            wk.active
                              ? 'bg-olive-soft text-olive border-olive/30'
                              : 'bg-ivory-warm text-charcoal-muted border-ivory-border'
                          }`}
                        >
                          {wk.active ? 'Activa en web' : 'Pausada'}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteWorkday(wk.id)}
                          className="p-1.5 rounded-lg text-charcoal-muted hover:text-burgundy hover:bg-burgundy-soft"
                          title="Eliminar convocatoria"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Últimos voluntarios registrados con WhatsApp 1-clic */}
                    <div className="space-y-2 border-t border-ivory-border pt-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-charcoal-subtle">
                        Personas registradas desde la web ({wk.volunteers.length}):
                      </p>
                      {wk.volunteers.length === 0 ? (
                        <p className="text-xs text-charcoal-muted italic">
                          Aún no hay inscritos individuales nuevos en esta convocatoria.
                        </p>
                      ) : (
                        wk.volunteers.map((vol) => (
                          <div
                            key={vol.id}
                            className="flex flex-wrap items-center justify-between gap-2 bg-ivory rounded-xl px-3.5 py-2.5 text-xs"
                          >
                            <div>
                              <strong className="text-charcoal">{vol.name}</strong>{' '}
                              <span className="px-2 py-0.5 rounded bg-marian-soft text-marian font-semibold ml-1">
                                {vol.ageGroup}
                              </span>
                              {vol.roleNote && (
                                <p className="text-charcoal-muted mt-0.5">«{vol.roleNote}»</p>
                              )}
                            </div>
                            <a
                              href={buildWhatsAppUrl(
                                vol.whatsapp,
                                `¡Paz y bien ${vol.name}! Te escribimos de la Parroquia San Gregorio Magno (Mangomarca) para agradecerte por apuntarte a "${wk.title}" (${wk.dateLabel}). ¡Te esperamos!`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-olive text-white font-semibold hover:bg-olive-dark"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              WhatsApp
                            </a>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Nuevos interesados en sumarse a Pastorales */}
              <div className="bg-white rounded-3xl border border-ivory-border p-5 shadow-card space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-burgundy" />
                  <h3 className="font-serif font-bold text-lg text-marian">
                    Jóvenes y Vecinos que quieren sumarse a una Pastoral (
                    {state.pastoralSignups.length})
                  </h3>
                </div>

                <div className="space-y-2">
                  {state.pastoralSignups.map((ps) => (
                    <div
                      key={ps.id}
                      className="flex flex-wrap items-center justify-between gap-2 bg-ivory rounded-xl px-4 py-3 text-xs sm:text-sm"
                    >
                      <div className="space-y-0.5">
                        <div>
                          <strong className="text-charcoal">{ps.name}</strong>
                          {ps.age && (
                            <span className="text-charcoal-muted"> · {ps.age}</span>
                          )}
                          <span className="ml-2 px-2 py-0.5 rounded-full bg-burgundy-soft text-burgundy text-xs font-semibold">
                            {ps.groupName}
                          </span>
                        </div>
                        {ps.note && <p className="text-xs text-charcoal-muted">«{ps.note}»</p>}
                      </div>

                      <a
                        href={buildWhatsAppUrl(
                          ps.whatsapp,
                          `¡Hola ${ps.name}, paz y bien! Qué alegría recibir tu mensaje en la web de la Parroquia San Gregorio Magno. Te escribimos del equipo de ${ps.groupName} para darte la bienvenida.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-olive text-white text-xs font-semibold hover:bg-olive-dark"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Dar bienvenida
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* PESTAÑA 3: CALENDARIO Y EVENTOS                                       */}
      {/* ===================================================================== */}
      {activeTab === 'calendario' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Crear Evento */}
          <form
            onSubmit={handleCreateEvent}
            className="lg:col-span-5 bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4"
          >
            <div>
              <h2 className="font-serif text-xl font-bold text-marian">
                Publicar Nueva Actividad
              </h2>
              <p className="text-xs text-charcoal-muted">
                Aparecerá al instante en el Calendario Parroquial y en las 3 próximas actividades de
                Portada.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Nombre de la actividad *
              </label>
              <input
                type="text"
                required
                value={evForm.title}
                onChange={(e) => setEvForm({ ...evForm, title: e.target.value })}
                placeholder="Ej. Misa y Procesión de Fiesta Patronal"
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Categoría *
                </label>
                <select
                  value={evForm.category}
                  onChange={(e) => setEvForm({ ...evForm, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                >
                  <option value="Liturgia">Liturgia</option>
                  <option value="Jóvenes y Misión">Jóvenes y Misión</option>
                  <option value="Catequesis">Catequesis</option>
                  <option value="Acompañamiento Familiar">Acompañamiento Familiar</option>
                  <option value="Solidaridad">Solidaridad</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Fecha y hora *
                </label>
                <input
                  type="text"
                  required
                  value={evForm.dateLabel}
                  onChange={(e) => setEvForm({ ...evForm, dateLabel: e.target.value })}
                  placeholder="Ej. Viernes 26 · 7:30 p. m."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">Lugar *</label>
              <input
                type="text"
                required
                value={evForm.location}
                onChange={(e) => setEvForm({ ...evForm, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Descripción breve *
              </label>
              <textarea
                rows={3}
                required
                value={evForm.description}
                onChange={(e) => setEvForm({ ...evForm, description: e.target.value })}
                placeholder="Detalle claro para toda la comunidad..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-ivory-border bg-ivory/60 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-marian text-white font-semibold text-sm hover:bg-marian-light transition-colors"
            >
              <PlusCircle className="w-4 h-4 text-gold" />
              Publicar actividad
            </button>
          </form>

          {/* Lista de Eventos Actuales */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4">
            <h2 className="font-serif text-xl font-bold text-marian">
              Actividades Publicadas ({state.events.length})
            </h2>

            <div className="space-y-3">
              {state.events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-start justify-between gap-3 p-4 rounded-2xl bg-ivory border border-ivory-border"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-marian-soft text-marian">
                        {ev.category}
                      </span>
                      <span className="text-xs font-semibold text-gold-dark">
                        {ev.dateLabel}
                      </span>
                      <span className="text-xs text-charcoal-muted">· {ev.location}</span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-charcoal">{ev.title}</h3>
                    <p className="text-xs text-charcoal-muted">{ev.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteEvent(ev.id)}
                    className="p-2 rounded-xl text-charcoal-muted hover:text-burgundy hover:bg-burgundy-soft transition-colors shrink-0"
                    title="Eliminar actividad"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* PESTAÑA 4: TRÁMITES (PARTIDAS), CITAS CON EL PADRE Y BUZÓN            */}
      {/* ===================================================================== */}
      {activeTab === 'bandeja' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'todos', label: 'Toda la Bandeja' },
                {
                  id: 'partidas',
                  label: `Partidas (${state.certificateRequests.length})`,
                },
                {
                  id: 'citas',
                  label: `Citas con el Padre (${state.priestAppointments.length})`,
                },
                {
                  id: 'buzon',
                  label: `Buzón y Oración (${state.mailboxMessages.length})`,
                },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setInboxFilter(pill.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                    inboxFilter === pill.id
                      ? 'bg-marian text-white border-marian'
                      : 'bg-white text-charcoal border-ivory-border hover:bg-ivory-warm'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs text-olive font-medium bg-olive-soft px-3 py-1.5 rounded-full">
              <MailCheck className="w-3.5 h-3.5" />
              En producción: copia automática a {state.parishInfo.email}
            </span>
          </div>

          {/* 1) SOLICITUDES DE PARTIDAS */}
          {(inboxFilter === 'todos' || inboxFilter === 'partidas') && (
            <div className="space-y-3">
              <h3 className="font-serif font-bold text-lg text-marian">
                Solicitudes de Actas y Partidas
              </h3>
              {state.certificateRequests.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-2xl border border-ivory-border p-5 shadow-card flex flex-wrap items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-marian-soft text-marian">
                        {req.certificateType}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          req.status === 'Listo'
                            ? 'bg-olive-soft text-olive'
                            : 'bg-gold-soft text-gold-dark'
                        }`}
                      >
                        {req.status}
                      </span>
                      <span className="text-xs text-charcoal-subtle">{req.createdAt}</span>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-charcoal">
                      Titular: {req.holderName}{' '}
                      <span className="font-normal text-charcoal-muted">
                        (Año aprox: {req.approxYear})
                      </span>
                    </p>
                    <p className="text-xs sm:text-sm text-charcoal-muted">
                      <strong>Padres / Cónyuge:</strong> {req.parentsOrSpouse} ·{' '}
                      <strong>Solicita:</strong> {req.applicantName}
                    </p>
                    {req.purpose && (
                      <p className="text-xs text-charcoal-subtle">Motivo: {req.purpose}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateCertificateStatus(
                          req.id,
                          req.status === 'Listo' ? 'Pendiente' : 'Listo'
                        )
                      }
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        req.status === 'Listo'
                          ? 'bg-ivory-warm text-charcoal border-ivory-border'
                          : 'bg-marian text-white border-marian'
                      }`}
                    >
                      {req.status === 'Listo' ? 'Marcar Pendiente' : 'Marcar Listo'}
                    </button>

                    <a
                      href={buildMailtoUrl(
                        req.email,
                        `${req.certificateType} - Parroquia San Gregorio Magno`,
                        `Paz y bien, estimado(a) ${req.applicantName}:\n\nLe escribimos del despacho de la Parroquia San Gregorio Magno (Mangomarca) respecto a su solicitud de ${req.certificateType} a nombre de ${req.holderName}.\n\nHorario de despacho: ${state.schedules.office}.\nBendiciones.`
                      )}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ivory-warm text-marian border border-ivory-border text-xs font-semibold hover:bg-marian-soft"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Correo
                    </a>

                    <a
                      href={buildWhatsAppUrl(
                        req.whatsapp,
                        `Paz y bien ${req.applicantName}, le escribimos del despacho de la Parroquia San Gregorio Magno (Mangomarca) sobre su solicitud de ${req.certificateType} de ${req.holderName}. ${
                          req.status === 'Listo'
                            ? 'Ya ubicamos el registro y puede pasar por el despacho en horario de atención.'
                            : 'Estamos revisando los libros parroquiales y le confirmaremos pronto.'
                        }`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-olive text-white text-xs font-semibold hover:bg-olive-dark"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 2) CITAS / CONVERSAR CON EL PADRE */}
          {(inboxFilter === 'todos' || inboxFilter === 'citas') && (
            <div className="space-y-3 pt-2">
              <h3 className="font-serif font-bold text-lg text-marian">
                Solicitudes para Conversar / Cita con el Padre
              </h3>
              {state.priestAppointments.map((appt) => (
                <div
                  key={appt.id}
                  className="bg-white rounded-2xl border border-burgundy/25 p-5 shadow-card flex flex-wrap items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-burgundy-soft text-burgundy">
                        {appt.topic}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          appt.status === 'Listo'
                            ? 'bg-olive-soft text-olive'
                            : 'bg-gold-soft text-gold-dark'
                        }`}
                      >
                        {appt.status}
                      </span>
                      <span className="text-xs text-charcoal-subtle">{appt.createdAt}</span>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-charcoal">{appt.name}</p>
                    <p className="text-xs sm:text-sm text-marian font-medium">
                      Disponibilidad indicada: {appt.preferredSlot}
                    </p>
                    {appt.message && (
                      <p className="text-xs sm:text-sm text-charcoal-muted">«{appt.message}»</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateAppointmentStatus(
                          appt.id,
                          appt.status === 'Listo' ? 'Pendiente' : 'Listo'
                        )
                      }
                      className="px-3 py-2 rounded-xl text-xs font-semibold border bg-ivory-warm text-charcoal border-ivory-border hover:bg-marian hover:text-white transition-colors"
                    >
                      {appt.status === 'Listo' ? 'Reabrir' : 'Marcar Atendido'}
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        appt.whatsapp,
                        `Paz y bien ${appt.name}, te saludamos de la Parroquia San Gregorio Magno (Mangomarca). Recibimos tu pedido para "${appt.topic}" y queremos coordinar el horario contigo.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-olive text-white text-xs font-semibold hover:bg-olive-dark"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Coordinar por WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3) BUZÓN PARROQUIAL E INTENCIONES DE ORACIÓN */}
          {(inboxFilter === 'todos' || inboxFilter === 'buzon') && (
            <div className="space-y-3 pt-2">
              <h3 className="font-serif font-bold text-lg text-marian">
                Buzón Parroquial e Intenciones de Oración
              </h3>
              {state.mailboxMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-white rounded-2xl border border-ivory-border p-5 shadow-card flex flex-wrap items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-olive-soft text-olive">
                        {msg.type}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          msg.status === 'Listo'
                            ? 'bg-olive-soft text-olive'
                            : 'bg-gold-soft text-gold-dark'
                        }`}
                      >
                        {msg.status}
                      </span>
                      <span className="text-xs text-charcoal-subtle">{msg.createdAt}</span>
                    </div>

                    <p className="text-sm font-bold text-charcoal">{msg.name}</p>
                    <p className="text-sm text-charcoal-muted leading-relaxed">«{msg.message}»</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateMailboxStatus(
                          msg.id,
                          msg.status === 'Listo' ? 'Pendiente' : 'Listo'
                        )
                      }
                      className="px-3 py-2 rounded-xl text-xs font-semibold border bg-ivory-warm text-charcoal border-ivory-border hover:bg-marian hover:text-white transition-colors"
                    >
                      {msg.status === 'Listo' ? 'Marcar Pendiente' : 'Marcar Listo'}
                    </button>

                    {msg.email && (
                      <a
                        href={buildMailtoUrl(
                          msg.email,
                          `Respuesta Parroquia San Gregorio Magno - ${msg.type}`,
                          `Paz y bien, ${msg.name}:\n\nGracias por escribir a la Parroquia San Gregorio Magno de Mangomarca.\n\nBendiciones.`
                        )}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ivory-warm text-marian border border-ivory-border text-xs font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Correo
                      </a>
                    )}

                    {msg.whatsapp && (
                      <a
                        href={buildWhatsAppUrl(
                          msg.whatsapp,
                          `Paz y bien ${msg.name}, gracias por escribir al Buzón de la Parroquia San Gregorio Magno (Mangomarca). `
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-olive text-white text-xs font-semibold hover:bg-olive-dark"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* PESTAÑA 5: LISTA "AVÍSAME" POR SACRAMENTO                             */}
      {/* ===================================================================== */}
      {activeTab === 'avisame' && (
        <div className="bg-white rounded-3xl border border-ivory-border p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-marian">
                Interesados Registrados en «Avísame cuando abran»
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-muted">
                Cuando abran las inscripciones de un sacramento, filtra la lista y avísales en
                bloque sin perder llamadas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyWaitlistContacts}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-ivory-warm text-marian border border-ivory-border text-xs sm:text-sm font-semibold hover:bg-marian-soft transition-colors"
              >
                {copiedWaitlist ? (
                  <>
                    <Check className="w-4 h-4 text-olive" /> Contactos copiados
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copiar contactos ({filteredWaitlist.length})
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleExportWaitlistCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-marian text-white text-xs sm:text-sm font-semibold hover:bg-marian-light transition-colors"
              >
                <Download className="w-4 h-4 text-gold" />
                Exportar CSV (Excel)
              </button>
            </div>
          </div>

          {/* Filtro por sacramento */}
          <div className="flex flex-wrap gap-2">
            {[
              'Todos',
              ...state.sacramentCampaigns.map((c) => c.sacrament),
            ].map((sac) => {
              const count =
                sac === 'Todos'
                  ? state.waitlist.length
                  : state.waitlist.filter((w) => w.sacrament === sac).length;
              return (
                <button
                  key={sac}
                  type="button"
                  onClick={() => setWaitlistFilter(sac)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    waitlistFilter === sac
                      ? 'bg-burgundy text-white border-burgundy'
                      : 'bg-ivory text-charcoal border-ivory-border hover:bg-ivory-warm'
                  }`}
                >
                  {sac} ({count})
                </button>
              );
            })}
          </div>

          {/* Tabla / Tarjetas de interesados */}
          <div className="space-y-2.5">
            {filteredWaitlist.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-ivory border border-ivory-border"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-sm sm:text-base text-charcoal">{entry.name}</strong>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-marian-soft text-marian">
                      {entry.sacrament}
                    </span>
                  </div>
                  <div className="text-xs text-charcoal-muted">
                    WhatsApp: <strong>{entry.whatsapp}</strong> · Correo: {entry.email} · Registro:{' '}
                    {entry.createdAt}
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    entry.whatsapp,
                    `¡Paz y bien ${entry.name}! Te escribimos de la Parroquia San Gregorio Magno (Mangomarca) porque pediste que te avisemos cuando abrieran las inscripciones de ${entry.sacrament}. ¡Ya tenemos las fechas listas!`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-olive text-white text-xs font-semibold hover:bg-olive-dark"
                >
                  <Users className="w-3.5 h-3.5" />
                  Avisar apertura por WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
