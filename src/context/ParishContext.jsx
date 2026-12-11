import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_PARISH_STATE } from '../data/initialData';

const STORAGE_KEY = 'sgm_mangomarca_parish_state_v1';
const FONT_SCALE_KEY = 'sgm_mangomarca_font_scale_v1';

const ParishContext = createContext(null);

export function ParishProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...INITIAL_PARISH_STATE, ...parsed };
      }
    } catch (err) {
      console.error('Error reading parish localStorage:', err);
    }
    return INITIAL_PARISH_STATE;
  });

  const [largeFont, setLargeFont] = useState(() => {
    try {
      return localStorage.getItem(FONT_SCALE_KEY) === 'large';
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Error saving parish localStorage:', err);
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (largeFont) {
      root.classList.add('font-scale-lg');
      localStorage.setItem(FONT_SCALE_KEY, 'large');
    } else {
      root.classList.remove('font-scale-lg');
      localStorage.setItem(FONT_SCALE_KEY, 'normal');
    }
  }, [largeFont]);

  const notify = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  // 1. Live Status & Schedules Updates
  const updateLiveStatus = (patch) => {
    setState((prev) => ({
      ...prev,
      liveStatus: { ...prev.liveStatus, ...patch },
    }));
  };

  const updateSchedules = (patch) => {
    setState((prev) => ({
      ...prev,
      schedules: { ...prev.schedules, ...patch },
    }));
    notify('Horarios actualizados en toda la web pública.');
  };

  const updateParishInfo = (patch) => {
    setState((prev) => ({
      ...prev,
      parishInfo: { ...prev.parishInfo, ...patch },
    }));
  };

  // 2. Calendar Events
  const addEvent = (eventData) => {
    const newEvent = {
      id: `ev-${Date.now()}`,
      highlightYouth: eventData.category === 'Jóvenes y Misión',
      ...eventData,
    };
    setState((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
    }));
    notify('Actividad publicada en el Calendario y Portada.');
  };

  const deleteEvent = (id) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((ev) => ev.id !== id),
    }));
    notify('Actividad retirada del calendario.', 'info');
  };

  // 3. Workdays / Convocatorias ("Manos a la Obra")
  const addWorkday = (workdayData) => {
    const newWorkday = {
      id: `wk-${Date.now()}`,
      active: true,
      volunteers: [],
      seedBaseCount: 0,
      goalVolunteers: Number(workdayData.goalVolunteers) || 20,
      ...workdayData,
    };
    setState((prev) => ({
      ...prev,
      workdays: [newWorkday, ...prev.workdays],
    }));
    notify('Nueva jornada / convocatoria publicada.');
  };

  const toggleWorkdayActive = (id) => {
    setState((prev) => ({
      ...prev,
      workdays: prev.workdays.map((w) =>
        w.id === id ? { ...w, active: !w.active } : w
      ),
    }));
  };

  const deleteWorkday = (id) => {
    setState((prev) => ({
      ...prev,
      workdays: prev.workdays.filter((w) => w.id !== id),
    }));
    notify('Convocatoria eliminada.', 'info');
  };

  const registerVolunteer = (workdayId, volunteerData) => {
    const entry = {
      id: `v-${Date.now()}`,
      createdAt: 'Ahora mismo',
      ...volunteerData,
    };
    setState((prev) => ({
      ...prev,
      workdays: prev.workdays.map((w) =>
        w.id === workdayId
          ? { ...w, volunteers: [entry, ...w.volunteers] }
          : w
      ),
    }));
    notify('¡Gracias por sumarte! El equipo parroquial recibió tu inscripción.');
  };

  // 4. Pastoral Group Signups
  const registerPastoralInterest = (signupData) => {
    const entry = {
      id: `ps-${Date.now()}`,
      createdAt: 'Ahora mismo',
      ...signupData,
    };
    setState((prev) => ({
      ...prev,
      pastoralSignups: [entry, ...prev.pastoralSignups],
    }));
    notify(`¡Bienvenido(a)! Registramos tu interés en ${signupData.groupName}.`);
  };

  // 5. Certificate Requests
  const submitCertificateRequest = (reqData) => {
    const entry = {
      id: `cr-${Date.now()}`,
      status: 'Pendiente',
      createdAt: 'Ahora mismo',
      ...reqData,
    };
    setState((prev) => ({
      ...prev,
      certificateRequests: [entry, ...prev.certificateRequests],
    }));
    notify('Solicitud de partida registrada y enviada al despacho parroquial.');
  };

  const updateCertificateStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      certificateRequests: prev.certificateRequests.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
  };

  // 6. Priest Appointments ("Conversar con el Padre")
  const submitPriestAppointment = (apptData) => {
    const entry = {
      id: `pa-${Date.now()}`,
      status: 'Pendiente',
      createdAt: 'Ahora mismo',
      ...apptData,
    };
    setState((prev) => ({
      ...prev,
      priestAppointments: [entry, ...prev.priestAppointments],
    }));
    notify('Tu solicitud para conversar con el Padre fue registrada.');
  };

  const updateAppointmentStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      priestAppointments: prev.priestAppointments.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
  };

  // 7. Mailbox Messages (Consultas e Intenciones de Oración)
  const submitMailboxMessage = (msgData) => {
    const entry = {
      id: `mb-${Date.now()}`,
      status: 'Pendiente',
      createdAt: 'Ahora mismo',
      ...msgData,
    };
    setState((prev) => ({
      ...prev,
      mailboxMessages: [entry, ...prev.mailboxMessages],
    }));
    notify(
      msgData.type === 'Intención de Oración'
        ? 'Tu intención de oración fue recibida con cariño por la parroquia.'
        : 'Tu mensaje fue enviado al Buzón Parroquial.'
    );
  };

  const updateMailboxStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      mailboxMessages: prev.mailboxMessages.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
  };

  // 8. Sacrament Waitlist ("Avísame cuando abran")
  const addToWaitlist = (waitlistData) => {
    const today = new Date().toLocaleDateString('es-PE');
    const entry = {
      id: `wl-${Date.now()}`,
      createdAt: today,
      ...waitlistData,
    };
    setState((prev) => ({
      ...prev,
      waitlist: [entry, ...prev.waitlist],
    }));
    notify(`Te avisaremos apenas abran las inscripciones de ${waitlistData.sacrament}.`);
  };

  // 9. Reset Demo Data (crucial during meeting with P. Víctor)
  const resetDemoData = () => {
    setState(INITIAL_PARISH_STATE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PARISH_STATE));
    notify('Datos de demostración restaurados al estado inicial.', 'info');
  };

  return (
    <ParishContext.Provider
      value={{
        state,
        largeFont,
        setLargeFont,
        toast,
        setToast,
        notify,
        updateLiveStatus,
        updateSchedules,
        updateParishInfo,
        addEvent,
        deleteEvent,
        addWorkday,
        toggleWorkdayActive,
        deleteWorkday,
        registerVolunteer,
        registerPastoralInterest,
        submitCertificateRequest,
        updateCertificateStatus,
        submitPriestAppointment,
        updateAppointmentStatus,
        submitMailboxMessage,
        updateMailboxStatus,
        addToWaitlist,
        resetDemoData,
      }}
    >
      {children}
    </ParishContext.Provider>
  );
}

export function useParish() {
  const ctx = useContext(ParishContext);
  if (!ctx) {
    throw new Error('useParish must be used within a ParishProvider');
  }
  return ctx;
}
