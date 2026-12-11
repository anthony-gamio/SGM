import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_PARISH_STATE } from '../data/initialData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const STORAGE_KEY = 'sgm_mangomarca_parish_state_v2';
const FONT_SCALE_KEY = 'sgm_mangomarca_font_scale_v1';

const ParishContext = createContext(null);

function formatRelativeDate(isoStr) {
  if (!isoStr) return 'Reciente';
  try {
    const d = new Date(isoStr);
    return d.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return isoStr;
  }
}

function splitDateLabel(label) {
  const parts = String(label || '').split('·').map((s) => s.trim());
  if (parts.length >= 2) {
    return { fecha: parts[0], hora: parts.slice(1).join(' · ') };
  }
  return { fecha: label || 'Próximamente', hora: '' };
}

export function ParishProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...INITIAL_PARISH_STATE,
          ...parsed,
          parishInfo: {
            ...INITIAL_PARISH_STATE.parishInfo,
            ...(parsed.parishInfo || {}),
          },
          liturgy: {
            ...INITIAL_PARISH_STATE.liturgy,
            ...(parsed.liturgy || {}),
          },
        };
      }
    } catch (err) {
      console.error('Error leyendo respaldo local:', err);
    }
    return INITIAL_PARISH_STATE;
  });

  // Conteos públicos anónimos desde Supabase (sin exponer datos personales)
  const [publicWaitlistCounts, setPublicWaitlistCounts] = useState(null);
  const [publicWorkdayCounts, setPublicWorkdayCounts] = useState({});

  // Estado de autenticación y conexión Supabase
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [syncingAdmin, setSyncingAdmin] = useState(false);

  const [largeFont, setLargeFont] = useState(() => {
    try {
      return localStorage.getItem(FONT_SCALE_KEY) === 'large';
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persistir copia de respaldo local siempre
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Error guardando respaldo local:', err);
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

  // ---------------------------------------------------------------------------
  // CARGA DE DATOS PÚBLICOS DESDE SUPABASE (SIN REQUERIR LOGIN)
  // ---------------------------------------------------------------------------
  const fetchPublicSupabaseData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const [statusRes, eventsRes, workdaysRes, wlCountRes, wkCountRes] = await Promise.all([
        supabase.from('estado_parroquia').select('*').eq('id', 1).maybeSingle(),
        supabase.from('eventos').select('*').order('created_at', { ascending: false }),
        supabase.from('jornadas').select('*').order('created_at', { ascending: false }),
        supabase.rpc('get_avisame_conteos'),
        supabase.rpc('get_jornadas_conteos'),
      ]);

      if (statusRes.error && eventsRes.error) {
        console.warn('Supabase aún sin tablas o inaccesible; usando respaldo local.', statusRes.error);
        setSupabaseConnected(false);
        return;
      }

      setSupabaseConnected(true);

      const wkCountMap = {};
      if (!wkCountRes.error && Array.isArray(wkCountRes.data)) {
        wkCountRes.data.forEach((row) => {
          wkCountMap[row.jornada_id] = Number(row.total) || 0;
        });
        setPublicWorkdayCounts(wkCountMap);
      }

      if (!wlCountRes.error && Array.isArray(wlCountRes.data)) {
        const wlMap = {};
        wlCountRes.data.forEach((row) => {
          wlMap[row.sacramento] = Number(row.total) || 0;
        });
        setPublicWaitlistCounts(wlMap);
      }

      setState((prev) => {
        const next = { ...prev };

        if (statusRes.data) {
          const row = statusRes.data;
          next.liveStatus = {
            templeOpen: Boolean(row.templo_abierto),
            santisimoOpen: Boolean(row.santisimo_expuesto),
            officeOpen: Boolean(row.despacho_abierto),
            officeHoursShort: row.horario_despacho_corto || prev.liveStatus.officeHoursShort,
            urgentNoticeActive: Boolean(row.aviso_activo),
            urgentNoticeText: row.aviso_portada ?? prev.liveStatus.urgentNoticeText,
          };
          next.schedules = {
            office: row.horario_despacho || prev.schedules.office,
            sundayMasses: row.misas_dominicales || prev.schedules.sundayMasses,
            dailyMasses: row.misas_diarias || prev.schedules.dailyMasses,
            confessions: row.confesiones || prev.schedules.confessions,
            adoration: row.adoracion || prev.schedules.adoration,
          };
          if (row.imagen_portada) {
            next.parishInfo = { ...prev.parishInfo, heroImage: row.imagen_portada };
          }
          if (row.tiempo_liturgico || row.frase_liturgica) {
            next.liturgy = {
              ...prev.liturgy,
              season: row.tiempo_liturgico || prev.liturgy.season,
              verse: row.frase_liturgica || prev.liturgy.verse,
            };
          }
        }

        if (!eventsRes.error && Array.isArray(eventsRes.data)) {
          next.events = eventsRes.data.map((ev) => ({
            id: ev.id,
            title: ev.titulo,
            category: ev.categoria,
            dateLabel: ev.hora ? `${ev.fecha} · ${ev.hora}` : ev.fecha,
            location: ev.lugar,
            description: ev.descripcion,
            highlightYouth:
              Boolean(ev.destacar_jovenes) || ev.categoria === 'Jóvenes y Misión',
          }));
        }

        if (!workdaysRes.error && Array.isArray(workdaysRes.data)) {
          next.workdays = workdaysRes.data.map((wk) => {
            const existing = prev.workdays.find((x) => x.id === wk.id);
            return {
              id: wk.id,
              title: wk.titulo,
              tag: wk.etiqueta,
              dateLabel: wk.fecha_hora,
              location: wk.lugar,
              description: wk.descripcion,
              goalVolunteers: wk.meta_voluntarios,
              seedBaseCount: wk.base_inscritos || 0,
              active: Boolean(wk.activa),
              volunteers: existing?.volunteers || [],
            };
          });
        }

        return next;
      });
    } catch (err) {
      console.warn('Error sincronizando datos públicos de Supabase:', err);
    }
  }, []);

  // ---------------------------------------------------------------------------
  // CARGA DE DATOS PRIVADOS DEL PANEL (SOLO CON SESIÓN AUTENTICADA)
  // ---------------------------------------------------------------------------
  const fetchAdminSupabaseData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setSyncingAdmin(true);
    try {
      const [certRes, apptRes, boxRes, wlRes, volRes, pastRes] = await Promise.all([
        supabase.from('solicitudes_tramites').select('*').order('created_at', { ascending: false }),
        supabase.from('citas_pastorales').select('*').order('created_at', { ascending: false }),
        supabase.from('consultas_buzon').select('*').order('created_at', { ascending: false }),
        supabase.from('lista_avisame').select('*').order('created_at', { ascending: false }),
        supabase.from('inscripciones_jornadas').select('*').order('created_at', { ascending: false }),
        supabase.from('inscripciones_pastorales').select('*').order('created_at', { ascending: false }),
      ]);

      setState((prev) => {
        const next = { ...prev };

        if (!certRes.error && Array.isArray(certRes.data)) {
          next.certificateRequests = certRes.data.map((r) => ({
            id: r.id,
            certificateType: r.tipo_acta,
            holderName: r.nombre_titular || r.nombre_solicitante,
            approxYear: r.fecha_aprox,
            parentsOrSpouse: r.padres_o_conyuge || 'No indicado',
            applicantName: r.nombre_solicitante,
            email: r.correo,
            whatsapp: r.whatsapp,
            purpose: r.observaciones || '',
            status: r.estado || 'Pendiente',
            createdAt: formatRelativeDate(r.created_at),
          }));
        }

        if (!apptRes.error && Array.isArray(apptRes.data)) {
          next.priestAppointments = apptRes.data.map((a) => ({
            id: a.id,
            topic: a.motivo,
            name: a.nombre,
            whatsapp: a.whatsapp,
            email: a.correo || '',
            preferredSlot: a.horario_preferido,
            message: a.mensaje || '',
            status: a.estado || 'Pendiente',
            createdAt: formatRelativeDate(a.created_at),
          }));
        }

        if (!boxRes.error && Array.isArray(boxRes.data)) {
          next.mailboxMessages = boxRes.data.map((m) => ({
            id: m.id,
            type: m.tipo,
            name: m.nombre,
            email: m.correo || (m.contacto?.includes('@') ? m.contacto : ''),
            whatsapp: m.whatsapp || (!m.contacto?.includes('@') ? m.contacto : ''),
            message: m.mensaje,
            status: m.estado || 'Pendiente',
            createdAt: formatRelativeDate(m.created_at),
          }));
        }

        if (!wlRes.error && Array.isArray(wlRes.data)) {
          next.waitlist = wlRes.data.map((w) => ({
            id: w.id,
            sacrament: w.sacramento,
            name: w.nombre,
            email: w.correo,
            whatsapp: w.whatsapp,
            createdAt: formatRelativeDate(w.created_at),
          }));
        }

        if (!volRes.error && Array.isArray(volRes.data)) {
          const grouped = {};
          volRes.data.forEach((v) => {
            if (!grouped[v.jornada_id]) grouped[v.jornada_id] = [];
            grouped[v.jornada_id].push({
              id: v.id,
              name: v.nombre,
              ageGroup: v.etapa_edad,
              whatsapp: v.whatsapp,
              roleNote: v.nota || '',
              createdAt: formatRelativeDate(v.created_at),
            });
          });
          next.workdays = prev.workdays.map((wk) => ({
            ...wk,
            volunteers: grouped[wk.id] || [],
          }));
        }

        if (!pastRes.error && Array.isArray(pastRes.data)) {
          next.pastoralSignups = pastRes.data.map((p) => ({
            id: p.id,
            groupName: p.grupo_pastoral,
            name: p.nombre,
            age: p.edad || '',
            whatsapp: p.whatsapp,
            note: p.nota || '',
            createdAt: formatRelativeDate(p.created_at),
          }));
        }

        return next;
      });
    } catch (err) {
      console.error('Error cargando bandeja privada de Supabase:', err);
    } finally {
      setSyncingAdmin(false);
    }
  }, []);

  // Suscripción de sesión Supabase + carga inicial
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    fetchPublicSupabaseData();

    supabase.auth.getSession().then(({ data }) => {
      const user = data?.session?.user || null;
      setAuthUser(user);
      setAuthLoading(false);
      if (user) {
        fetchAdminSupabaseData();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user || null;
      setAuthUser(user);
      if (user) {
        fetchPublicSupabaseData();
        fetchAdminSupabaseData();
      }
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, [fetchPublicSupabaseData, fetchAdminSupabaseData]);

  // Autenticación real con correo y contraseña (solo Secretaría / Encargado / Párroco)
  const signInWithEmail = async (email, password) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: 'Supabase no configurado en este entorno.' } };
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (!error && data?.user) {
      setAuthUser(data.user);
      notify('Sesión parroquial iniciada correctamente.');
      await fetchPublicSupabaseData();
      await fetchAdminSupabaseData();
    }
    return { data, error };
  };

  const signOutParish = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setAuthUser(null);
    notify('Sesión cerrada de forma segura.', 'info');
  };

  // Helper conteo público para Tarjetas de Sacramentos y Jornadas
  const getWaitlistCount = (sacramentName) => {
    if (isSupabaseConfigured && supabaseConnected && !authUser && publicWaitlistCounts) {
      return publicWaitlistCounts[sacramentName] || 0;
    }
    return state.waitlist.filter((w) => w.sacrament === sacramentName).length;
  };

  const getWorkdayVolunteerTotal = (workday) => {
    const base = workday.seedBaseCount || 0;
    if (isSupabaseConfigured && supabaseConnected && !authUser) {
      return base + (publicWorkdayCounts[workday.id] || 0);
    }
    return base + (workday.volunteers?.length || 0);
  };

  // ---------------------------------------------------------------------------
  // 1. ESTADO EN VIVO, HORARIOS Y TIEMPO LITÚRGICO (ESCRITURA AUTENTICADA)
  // ---------------------------------------------------------------------------
  const updateLiveStatus = async (patch) => {
    const nextLive = { ...state.liveStatus, ...patch };
    setState((prev) => ({ ...prev, liveStatus: nextLive }));

    if (isSupabaseConfigured && supabase && authUser) {
      const { error } = await supabase.from('estado_parroquia').upsert({
        id: 1,
        templo_abierto: nextLive.templeOpen,
        santisimo_expuesto: nextLive.santisimoOpen,
        despacho_abierto: nextLive.officeOpen,
        aviso_activo: nextLive.urgentNoticeActive,
        aviso_portada: nextLive.urgentNoticeText,
        horario_despacho_corto: nextLive.officeHoursShort,
      });
      if (error) {
        notify(`Error al guardar en Supabase: ${error.message}`, 'info');
      }
    }
  };

  const updateSchedules = async (patch, extraMeta = {}) => {
    const nextSched = { ...state.schedules, ...patch };
    const shortOffice = nextSched.office.replace(/^[^,]+,\s*/, '');
    const nextHero = extraMeta.heroImage || state.parishInfo.heroImage;
    const nextSeason = extraMeta.season || state.liturgy.season;
    const nextVerse = extraMeta.verse || state.liturgy.verse;

    setState((prev) => ({
      ...prev,
      schedules: nextSched,
      liveStatus: { ...prev.liveStatus, officeHoursShort: shortOffice },
      parishInfo: { ...prev.parishInfo, heroImage: nextHero },
      liturgy: { ...prev.liturgy, season: nextSeason, verse: nextVerse },
    }));

    if (isSupabaseConfigured && supabase && authUser) {
      const { error } = await supabase.from('estado_parroquia').upsert({
        id: 1,
        templo_abierto: state.liveStatus.templeOpen,
        santisimo_expuesto: state.liveStatus.santisimoOpen,
        despacho_abierto: state.liveStatus.officeOpen,
        aviso_activo: state.liveStatus.urgentNoticeActive,
        aviso_portada: state.liveStatus.urgentNoticeText,
        horario_despacho: nextSched.office,
        horario_despacho_corto: shortOffice,
        misas_dominicales: nextSched.sundayMasses,
        misas_diarias: nextSched.dailyMasses,
        confesiones: nextSched.confessions,
        adoracion: nextSched.adoration,
        imagen_portada: nextHero,
        tiempo_liturgico: nextSeason,
        frase_liturgica: nextVerse,
      });
      if (error) {
        notify(`No se pudo guardar en Supabase: ${error.message}`, 'info');
        return;
      }
    }
    notify('Horarios e identidad litúrgica actualizados en toda la web.');
  };

  const updateParishInfo = (patch) => {
    setState((prev) => ({
      ...prev,
      parishInfo: { ...prev.parishInfo, ...patch },
    }));
  };

  // ---------------------------------------------------------------------------
  // 2. CALENDARIO Y EVENTOS (CRUD AUTENTICADO)
  // ---------------------------------------------------------------------------
  const addEvent = async (eventData) => {
    const highlightYouth = eventData.category === 'Jóvenes y Misión';
    if (isSupabaseConfigured && supabase && authUser) {
      const { fecha, hora } = splitDateLabel(eventData.dateLabel);
      const { data, error } = await supabase
        .from('eventos')
        .insert({
          titulo: eventData.title,
          fecha,
          hora,
          lugar: eventData.location,
          categoria: eventData.category,
          descripcion: eventData.description,
          destacar_jovenes: highlightYouth,
        })
        .select()
        .single();

      if (error) {
        notify(`Error al publicar evento: ${error.message}`, 'info');
        return;
      }

      const mapped = {
        id: data.id,
        title: data.titulo,
        category: data.categoria,
        dateLabel: data.hora ? `${data.fecha} · ${data.hora}` : data.fecha,
        location: data.lugar,
        description: data.descripcion,
        highlightYouth: Boolean(data.destacar_jovenes),
      };
      setState((prev) => ({ ...prev, events: [mapped, ...prev.events] }));
      notify('Actividad publicada en Supabase y visible en Portada.');
      return;
    }

    const newEvent = {
      id: `ev-${Date.now()}`,
      highlightYouth,
      ...eventData,
    };
    setState((prev) => ({ ...prev, events: [newEvent, ...prev.events] }));
    notify('Actividad publicada en el Calendario y Portada.');
  };

  const deleteEvent = async (id) => {
    setState((prev) => ({ ...prev, events: prev.events.filter((ev) => ev.id !== id) }));
    if (isSupabaseConfigured && supabase && authUser) {
      const { error } = await supabase.from('eventos').delete().eq('id', id);
      if (error) {
        notify(`Error al eliminar en Supabase: ${error.message}`, 'info');
        fetchPublicSupabaseData();
        return;
      }
    }
    notify('Actividad retirada del calendario.', 'info');
  };

  // ---------------------------------------------------------------------------
  // 3. JORNADAS / CONVOCATORIAS Y VOLUNTARIOS
  // ---------------------------------------------------------------------------
  const addWorkday = async (workdayData) => {
    const goal = Number(workdayData.goalVolunteers) || 20;
    if (isSupabaseConfigured && supabase && authUser) {
      const { data, error } = await supabase
        .from('jornadas')
        .insert({
          titulo: workdayData.title,
          etiqueta: workdayData.tag,
          fecha_hora: workdayData.dateLabel,
          lugar: workdayData.location,
          descripcion: workdayData.description,
          meta_voluntarios: goal,
          base_inscritos: 0,
          activa: true,
        })
        .select()
        .single();

      if (error) {
        notify(`Error al crear jornada: ${error.message}`, 'info');
        return;
      }

      const mapped = {
        id: data.id,
        title: data.titulo,
        tag: data.etiqueta,
        dateLabel: data.fecha_hora,
        location: data.lugar,
        description: data.descripcion,
        goalVolunteers: data.meta_voluntarios,
        seedBaseCount: 0,
        active: true,
        volunteers: [],
      };
      setState((prev) => ({ ...prev, workdays: [mapped, ...prev.workdays] }));
      notify('Convocatoria guardada en Supabase y publicada en Portada.');
      return;
    }

    const newWorkday = {
      id: `wk-${Date.now()}`,
      active: true,
      volunteers: [],
      seedBaseCount: 0,
      goalVolunteers: goal,
      ...workdayData,
    };
    setState((prev) => ({ ...prev, workdays: [newWorkday, ...prev.workdays] }));
    notify('Nueva jornada / convocatoria publicada.');
  };

  const toggleWorkdayActive = async (id) => {
    const current = state.workdays.find((w) => w.id === id);
    if (!current) return;
    const nextActive = !current.active;

    setState((prev) => ({
      ...prev,
      workdays: prev.workdays.map((w) => (w.id === id ? { ...w, active: nextActive } : w)),
    }));

    if (isSupabaseConfigured && supabase && authUser) {
      await supabase.from('jornadas').update({ activa: nextActive }).eq('id', id);
    }
  };

  const deleteWorkday = async (id) => {
    setState((prev) => ({ ...prev, workdays: prev.workdays.filter((w) => w.id !== id) }));
    if (isSupabaseConfigured && supabase && authUser) {
      await supabase.from('jornadas').delete().eq('id', id);
    }
    notify('Convocatoria eliminada.', 'info');
  };

  // Inserción pública anónima permitida por RLS (sin .select())
  const registerVolunteer = async (workdayId, volunteerData) => {
    if (isSupabaseConfigured && supabase && supabaseConnected) {
      const { error } = await supabase.from('inscripciones_jornadas').insert({
        jornada_id: workdayId,
        nombre: volunteerData.name,
        etapa_edad: volunteerData.ageGroup,
        whatsapp: volunteerData.whatsapp,
        nota: volunteerData.roleNote || '',
      });
      if (error) {
        notify(`No se pudo registrar tu inscripción: ${error.message}`, 'info');
        return;
      }
      setPublicWorkdayCounts((prev) => ({
        ...prev,
        [workdayId]: (prev[workdayId] || 0) + 1,
      }));
    }

    const entry = {
      id: `v-${Date.now()}`,
      createdAt: 'Ahora mismo',
      ...volunteerData,
    };
    setState((prev) => ({
      ...prev,
      workdays: prev.workdays.map((w) =>
        w.id === workdayId ? { ...w, volunteers: [entry, ...w.volunteers] } : w
      ),
    }));
    notify('¡Gracias por sumarte! Tu inscripción quedó registrada en la parroquia.');
  };

  // ---------------------------------------------------------------------------
  // 4. INTERÉS EN PASTORALES (INSERCIÓN PÚBLICA)
  // ---------------------------------------------------------------------------
  const registerPastoralInterest = async (signupData) => {
    if (isSupabaseConfigured && supabase && supabaseConnected) {
      const { error } = await supabase.from('inscripciones_pastorales').insert({
        grupo_pastoral: signupData.groupName,
        nombre: signupData.name,
        edad: signupData.age || '',
        whatsapp: signupData.whatsapp,
        nota: signupData.note || '',
      });
      if (error) {
        notify(`No se pudo enviar tu registro: ${error.message}`, 'info');
        return;
      }
    }

    const entry = { id: `ps-${Date.now()}`, createdAt: 'Ahora mismo', ...signupData };
    setState((prev) => ({ ...prev, pastoralSignups: [entry, ...prev.pastoralSignups] }));
    notify(`¡Bienvenido(a)! Registramos tu interés en ${signupData.groupName}.`);
  };

  // ---------------------------------------------------------------------------
  // 5. SOLICITUD DE PARTIDAS (INSERCIÓN PÚBLICA / GESTIÓN AUTENTICADA)
  // ---------------------------------------------------------------------------
  const submitCertificateRequest = async (reqData) => {
    if (isSupabaseConfigured && supabase && supabaseConnected) {
      const { error } = await supabase.from('solicitudes_tramites').insert({
        tipo_acta: reqData.certificateType,
        nombre_titular: reqData.holderName,
        nombre_solicitante: reqData.applicantName,
        fecha_aprox: reqData.approxYear,
        padres_o_conyuge: reqData.parentsOrSpouse || '',
        correo: reqData.email,
        whatsapp: reqData.whatsapp,
        observaciones: reqData.purpose || '',
        estado: 'Pendiente',
      });
      if (error) {
        notify(`Error al enviar la solicitud: ${error.message}`, 'info');
        return false;
      }
    }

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
    notify('Solicitud de partida enviada al despacho parroquial.');
    return true;
  };

  const updateCertificateStatus = async (id, status) => {
    setState((prev) => ({
      ...prev,
      certificateRequests: prev.certificateRequests.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
    if (isSupabaseConfigured && supabase && authUser) {
      await supabase.from('solicitudes_tramites').update({ estado: status }).eq('id', id);
    }
  };

  // ---------------------------------------------------------------------------
  // 6. CITAS PASTORALES ("CONVERSAR CON EL PADRE")
  // ---------------------------------------------------------------------------
  const submitPriestAppointment = async (apptData) => {
    if (isSupabaseConfigured && supabase && supabaseConnected) {
      const { error } = await supabase.from('citas_pastorales').insert({
        motivo: apptData.topic,
        nombre: apptData.name,
        whatsapp: apptData.whatsapp,
        correo: apptData.email || '',
        horario_preferido: apptData.preferredSlot,
        mensaje: apptData.message || '',
        estado: 'Pendiente',
      });
      if (error) {
        notify(`Error al enviar solicitud de cita: ${error.message}`, 'info');
        return;
      }
    }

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

  const updateAppointmentStatus = async (id, status) => {
    setState((prev) => ({
      ...prev,
      priestAppointments: prev.priestAppointments.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
    if (isSupabaseConfigured && supabase && authUser) {
      await supabase.from('citas_pastorales').update({ estado: status }).eq('id', id);
    }
  };

  // ---------------------------------------------------------------------------
  // 7. BUZÓN PARROQUIAL (CONSULTAS E INTENCIONES DE ORACIÓN)
  // ---------------------------------------------------------------------------
  const submitMailboxMessage = async (msgData) => {
    if (isSupabaseConfigured && supabase && supabaseConnected) {
      const contactoResumen = [msgData.whatsapp, msgData.email].filter(Boolean).join(' · ');
      const { error } = await supabase.from('consultas_buzon').insert({
        tipo: msgData.type,
        nombre: msgData.name,
        contacto: contactoResumen,
        correo: msgData.email || '',
        whatsapp: msgData.whatsapp || '',
        mensaje: msgData.message,
        estado: 'Pendiente',
      });
      if (error) {
        notify(`Error al enviar al buzón: ${error.message}`, 'info');
        return false;
      }
    }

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
    return true;
  };

  const updateMailboxStatus = async (id, status) => {
    setState((prev) => ({
      ...prev,
      mailboxMessages: prev.mailboxMessages.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
    if (isSupabaseConfigured && supabase && authUser) {
      await supabase.from('consultas_buzon').update({ estado: status }).eq('id', id);
    }
  };

  // ---------------------------------------------------------------------------
  // 8. LISTA "AVÍSAME" POR SACRAMENTO
  // ---------------------------------------------------------------------------
  const addToWaitlist = async (waitlistData) => {
    if (isSupabaseConfigured && supabase && supabaseConnected) {
      const { error } = await supabase.from('lista_avisame').insert({
        sacramento: waitlistData.sacrament,
        nombre: waitlistData.name,
        correo: waitlistData.email,
        whatsapp: waitlistData.whatsapp,
      });
      if (error) {
        notify(`Error al registrar aviso: ${error.message}`, 'info');
        return;
      }
      setPublicWaitlistCounts((prev) => ({
        ...(prev || {}),
        [waitlistData.sacrament]: ((prev && prev[waitlistData.sacrament]) || 0) + 1,
      }));
    }

    const today = new Date().toLocaleDateString('es-PE');
    const entry = { id: `wl-${Date.now()}`, createdAt: today, ...waitlistData };
    setState((prev) => ({ ...prev, waitlist: [entry, ...prev.waitlist] }));
    notify(`Te avisaremos apenas abran las inscripciones de ${waitlistData.sacrament}.`);
  };

  // 9. Restaurar datos de demostración locales
  const resetDemoData = () => {
    setState(INITIAL_PARISH_STATE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PARISH_STATE));
    notify('Datos locales de demostración restaurados.', 'info');
  };

  return (
    <ParishContext.Provider
      value={{
        state,
        isSupabaseConfigured,
        supabaseConnected,
        authUser,
        authLoading,
        syncingAdmin,
        signInWithEmail,
        signOutParish,
        refreshAdminData: () => {
          fetchPublicSupabaseData();
          fetchAdminSupabaseData();
        },
        getWaitlistCount,
        getWorkdayVolunteerTotal,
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
