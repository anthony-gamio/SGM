export const INITIAL_PARISH_STATE = {
  parishInfo: {
    name: 'Parroquia San Gregorio Magno',
    locality: 'Mangomarca',
    diocese: 'Diócesis de Chosica · Vicaría III',
    district: 'San Juan de Lurigancho, Lima – Perú',
    priest: 'P. Víctor García',
    motto: 'Una comunidad que ora, acompaña y sirve en Mangomarca',
    quote:
      '«El verdadero pastor se acerca a cada persona allí donde está, con corazón sencillo y puertas abiertas.»',
    quoteAuthor: 'Inspirado en la espiritualidad pastoral de San Gregorio Magno',
    address:
      'Av. Las Lomas 1590 (Cdra. 15, esq. Jr. Mamacona), Urb. Mangomarca, San Juan de Lurigancho',
    phone: '(01) 379-0076',
    whatsappDisplay: '987 654 321 (Referencial)',
    whatsappClean: '51987654321',
    email: 'despacho.sgm.mangomarca@gmail.com',
    facebookUrl: 'https://facebook.com/parroquiasgm',
    facebookLabel: 'facebook.com/parroquiasgm',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Parroquia+San+Gregorio+Magno+Av+Las+Lomas+1590+Mangomarca+San+Juan+de+Lurigancho',
    heroImage: 'fachada-sgm.jpg',
    stainedGlassImage: 'vitral-sgm.jpg',
    logoImage: 'logo-sgm.jpg',
  },

  liturgy: {
    season: 'Tiempo de Adviento',
    liturgicalSubtitle: 'Vigilia, esperanza y preparación del corazón',
    verse: '«Preparad el camino del Señor, allanad sus senderos.» (Lc 3, 4)',
    gregoryNote:
      'San Gregorio Magno enseña que la Sagrada Escritura crece con quien la lee en oración: entrar al templo es abrir el corazón a la Palabra, a Cristo vivo en la Eucaristía y al amor concreto al hermano.',
    pillars: [
      {
        title: 'Palabra y Doctrina',
        latin: 'Verbum Dei',
        text: 'Arraigados en la fe de los Apóstoles, la Sagrada Escritura y el Magisterio vivo de la Iglesia Católica.',
      },
      {
        title: 'Eucaristía y Adoración',
        latin: 'Fons et Culmen',
        text: 'Fuente y cumbre de la vida cristiana: la Santa Misa y el encuentro silencioso con el Santísimo Sacramento.',
      },
      {
        title: 'Caridad y Misión',
        latin: 'Servus Servorum Dei',
        text: 'El espíritu pastoral de San Gregorio Magno hecho cercanía con los jóvenes, las familias y los más necesitados.',
      },
    ],
  },

  liveStatus: {
    templeOpen: true,
    santisimoOpen: true,
    officeOpen: true,
    officeHoursShort: '5:00 p. m. – 7:00 p. m.',
    urgentNoticeActive: true,
    urgentNoticeText:
      'Este sábado 9:00 a. m.: Jornada comunitaria de jardines del atrio y bienvenida de jóvenes. ¡Inscríbete y participa!',
  },

  schedules: {
    office: 'Lunes a viernes, 5:00 p. m. – 7:00 p. m.',
    sundayMasses: '8:00 a. m. · 9:30 a. m. · 12:00 m. · 7:00 p. m.',
    dailyMasses: 'Martes a sábado: 7:00 p. m. (Lunes: Celebración de la Palabra 7:00 p. m.)',
    confessions: 'Martes a viernes: 6:15 p. m. – 6:50 p. m. (antes de Misa) o agendando cita',
    adoration: 'Jueves Eucarístico: 5:45 p. m. – 7:00 p. m. · Capilla del Santísimo abierta a diario',
  },

  events: [
    {
      id: 'ev-1',
      title: 'Jueves Eucarístico y Hora Santa Comunitaria',
      category: 'Liturgia',
      dateLabel: 'Jueves 18 · 6:00 p. m.',
      location: 'Templo Principal',
      description:
        'Adoración al Santísimo Sacramento pedida especialmente por la paz de las familias y enfermos de Mangomarca.',
      highlightYouth: false,
    },
    {
      id: 'ev-2',
      title: 'Encuentro Abierto: Jóvenes en Misión y Música',
      category: 'Jóvenes y Misión',
      dateLabel: 'Sábado 20 · 6:00 p. m.',
      location: 'Salón Parroquial',
      description:
        'Espacio dinámico para jóvenes de 15 a 29 años: alabanza, compartir fraterno y preparación de misión barrial.',
      highlightYouth: true,
    },
    {
      id: 'ev-3',
      title: 'Jornada de Cuidado del Atrio y Jardines del Templo',
      category: 'Solidaridad',
      dateLabel: 'Sábado 20 · 9:00 a. m.',
      location: 'Atrio y Jardines Exteriores',
      description:
        'Trabajo comunitario entre jóvenes, padres e hijos para embellecer nuestra casa común. Incluye compartir fraterno.',
      highlightYouth: true,
    },
    {
      id: 'ev-4',
      title: 'Conversatorio: Escucha y Salud Emocional en la Familia',
      category: 'Acompañamiento Familiar',
      dateLabel: 'Domingo 21 · 10:45 a. m.',
      location: 'Auditorio Parroquial',
      description:
        'Herramientas prácticas de diálogo entre padres, adolescentes y abuelos, acompañado por el equipo familiar de Vicaría III.',
      highlightYouth: false,
    },
    {
      id: 'ev-5',
      title: 'Charla Informativa de Catequesis de Confirmación y Comunión',
      category: 'Catequesis',
      dateLabel: 'Martes 23 · 7:45 p. m.',
      location: 'Templo Principal',
      description:
        'Orientación sobre requisitos, etapas y acompañamiento para el próximo ciclo sacramental.',
      highlightYouth: true,
    },
    {
      id: 'ev-6',
      title: 'Campaña Solidaria: Canastas para Adultos Mayores',
      category: 'Solidaridad',
      dateLabel: 'Domingo 28 · Todo el día',
      location: 'Ingreso del Templo',
      description:
        'Recolección de víveres no perecibles y artículos de primera necesidad durante todas las Misas dominicales.',
      highlightYouth: false,
    },
  ],

  workdays: [
    {
      id: 'wk-1',
      title: 'Jornada Comunitaria: Jardines Exteriores y Barnizado de Bancas',
      tag: 'Jornada de Trabajo',
      dateLabel: 'Sábado 20 · 9:00 a. m. – 12:30 p. m.',
      location: 'Atrio y Jardines de Av. Las Lomas',
      description:
        'Convocatoria abierta del P. Víctor para arreglar las áreas verdes del frontis, limpiar luminarias y dar mantenimiento a las bancas. Puedes venir una hora o toda la mañana.',
      goalVolunteers: 25,
      active: true,
      volunteers: [
        {
          id: 'v-1',
          name: 'Diego Huamán Quispe',
          ageGroup: 'Joven (18–29)',
          whatsapp: '991234567',
          roleNote: 'Puedo llevar herramientas de jardín y apoyar toda la mañana',
          createdAt: 'Hace 2 días',
        },
        {
          id: 'v-2',
          name: 'Valeria Rojas Méndez',
          ageGroup: 'Joven (18–29)',
          whatsapp: '984112233',
          roleNote: 'Voy con 2 amigos de la universidad para ayudar a pintar',
          createdAt: 'Ayer',
        },
        {
          id: 'v-3',
          name: 'Carlos y Elena Mendoza',
          ageGroup: 'Familia / Adulto',
          whatsapp: '998776655',
          roleNote: 'Llevamos refrescos y apoyamos en limpieza',
          createdAt: 'Hoy',
        },
      ],
      seedBaseCount: 11,
    },
    {
      id: 'wk-2',
      title: 'Voluntariado Joven: Acogida Dominical, Redes y Misión Barrial',
      tag: 'Convocatoria Joven',
      dateLabel: 'Domingos · 5:45 p. m. (antes de Misa de 7 p. m.)',
      location: 'Patio Parroquial',
      description:
        'Buscamos jóvenes con ganas de servir en fotografía/redes parroquiales, música, bienvenida en las misas o visitas solidarias en Mangomarca.',
      goalVolunteers: 18,
      active: true,
      volunteers: [
        {
          id: 'v-4',
          name: 'Sebastián Paredes',
          ageGroup: 'Joven (15–17)',
          whatsapp: '977554433',
          roleNote: 'Toco guitarra acústica y cajón',
          createdAt: 'Ayer',
        },
        {
          id: 'v-5',
          name: 'Camila Torres Vega',
          ageGroup: 'Joven (18–29)',
          whatsapp: '965432189',
          roleNote: 'Estudio diseño gráfico, feliz de apoyar con afiches',
          createdAt: 'Hoy',
        },
      ],
      seedBaseCount: 7,
    },
  ],

  pastoralGroups: [
    {
      id: 'pg-juvenil',
      name: 'Pastoral Juvenil y Misionera',
      badge: 'Protagonismo Joven',
      audience: 'Jóvenes de 15 a 29 años',
      schedule: 'Sábados · 6:00 p. m.',
      description:
        'Amistad real, formación dinámica, música, retiros y misiones solidarias articuladas con las Obras Misionales Pontificias de nuestra Diócesis.',
      highlight: true,
    },
    {
      id: 'pg-coro',
      name: 'Coro y Ministerio de Música',
      badge: 'Jóvenes y Adultos',
      audience: 'Voces e instrumentistas (todas las edades)',
      schedule: 'Sábados · 4:30 p. m. y Domingos',
      description:
        'Animamos la liturgia dominical y las Horas Santas. Si cantas o tocas guitarra, teclado, violín o percusión, tu talento tiene lugar aquí.',
      highlight: true,
    },
    {
      id: 'pg-catequesis',
      name: 'Equipo de Catequistas',
      badge: 'Formación en la Fe',
      audience: 'Jóvenes universitarios, adultos y padres',
      schedule: 'Fines de semana según nivel',
      description:
        'Acompañamos con cercanía a niños, adolescentes y adultos que se preparan para recibir los sacramentos de iniciación cristiana.',
      highlight: false,
    },
    {
      id: 'pg-familiar',
      name: 'Pastoral Familiar y Escucha',
      badge: 'Hogar y Bienestar',
      audience: 'Parejas, padres, madres y adultos mayores',
      schedule: '2.º y 4.º domingo · 10:45 a. m.',
      description:
        'Espacio fraterno para fortalecer el matrimonio, la crianza de los hijos y el acompañamiento emocional de nuestras familias en SJL.',
      highlight: false,
    },
    {
      id: 'pg-social',
      name: 'Pastoral Social y Solidaridad',
      badge: 'Caridad Activa',
      audience: 'Vecinos con vocación de servicio',
      schedule: 'Miércoles · 5:30 p. m. y campañas',
      description:
        'Organizamos campañas de víveres, visitas a enfermos y apoyo directo a familias y adultos mayores vulnerables de Mangomarca.',
      highlight: false,
    },
    {
      id: 'pg-liturgia',
      name: 'Liturgia, Lectores y Acogida',
      badge: 'Servicio del Altar',
      audience: 'Jóvenes, adultos y familias',
      schedule: 'En cada celebración eucarística',
      description:
        'Recibimos con calidez a quienes llegan al templo y servimos en la proclamación de la Palabra y el cuidado digno de la Eucaristía.',
      highlight: false,
    },
  ],

  pastoralSignups: [
    {
      id: 'ps-1',
      groupName: 'Pastoral Juvenil y Misionera',
      name: 'Andrea Gutiérrez',
      age: '20 años',
      whatsapp: '987112244',
      note: 'Recién me mudé a Mangomarca y me encantaría integrarme al grupo juvenil.',
      createdAt: 'Ayer',
    },
    {
      id: 'ps-2',
      groupName: 'Coro y Ministerio de Música',
      name: 'Mateo Salazar',
      age: '23 años',
      whatsapp: '992334455',
      note: 'Canto y toco teclado, suelo ir a la Misa de 7:00 p. m.',
      createdAt: 'Hoy',
    },
  ],

  sacramentCampaigns: [
    {
      id: 'sac-bautismo',
      sacrament: 'Bautismo',
      tentativeDate: 'Inscripciones mensuales · Próximo grupo: 1.ª semana del mes',
      target: 'Niños menores de 7 años (charla previa para padres y padrinos)',
      requirementsHint: 'Partida de nacimiento, DNI de padres y padrinos.',
    },
    {
      id: 'sac-comunion',
      sacrament: 'Primera Comunión',
      tentativeDate: 'Próxima convocatoria: Marzo (cupos anuales)',
      target: 'Niños y niñas desde los 9 años junto a sus padres',
      requirementsHint: 'Copia de partida de Bautismo y DNI del menor.',
    },
    {
      id: 'sac-confirmacion',
      sacrament: 'Confirmación (Jóvenes y Adultos)',
      tentativeDate: 'Próxima convocatoria: Marzo / Abril',
      target: 'Jóvenes desde 14 años y grupo especial para adultos',
      requirementsHint: 'Partida de Bautismo, Primera Comunión y DNI.',
    },
    {
      id: 'sac-matrimonio',
      sacrament: 'Charlas Prematrimoniales y Matrimonio',
      tentativeDate: 'Ciclos bimestrales · Consultar fechas con 3 meses de anticipación',
      target: 'Novios y parejas convivientes que desean bendecir su hogar',
      requirementsHint: 'Partidas actualizadas de Bautismo y Confirmación de ambos.',
    },
  ],

  waitlist: [
    {
      id: 'wl-1',
      sacrament: 'Confirmación (Jóvenes y Adultos)',
      name: 'Lucía Fernández',
      email: 'lucia.fdez@gmail.com',
      whatsapp: '989445566',
      createdAt: '10/12/2026',
    },
    {
      id: 'wl-2',
      sacrament: 'Confirmación (Jóvenes y Adultos)',
      name: 'Rodrigo Cárdenas (16 años)',
      email: 'mcardenas.familia@gmail.com',
      whatsapp: '993221100',
      createdAt: '10/12/2026',
    },
    {
      id: 'wl-3',
      sacrament: 'Bautismo',
      name: 'Rosa María Huerta',
      email: 'rmhuerta88@hotmail.com',
      whatsapp: '981667788',
      createdAt: '11/12/2026',
    },
    {
      id: 'wl-4',
      sacrament: 'Primera Comunión',
      name: 'Jorge Luis Palomino',
      email: 'jpalomino.sjl@gmail.com',
      whatsapp: '976543210',
      createdAt: '11/12/2026',
    },
    {
      id: 'wl-5',
      sacrament: 'Charlas Prematrimoniales y Matrimonio',
      name: 'Claudia Ramos y Martín Soto',
      email: 'claudiaymartin@gmail.com',
      whatsapp: '994887766',
      createdAt: '11/12/2026',
    },
  ],

  certificateRequests: [
    {
      id: 'cr-1',
      certificateType: 'Partida de Bautismo',
      holderName: 'María Fernanda Quispe Alvarado',
      approxYear: '2004',
      parentsOrSpouse: 'Juan Quispe y Carmen Alvarado',
      applicantName: 'María Fernanda Quispe Alvarado',
      email: 'mf.quispe2004@gmail.com',
      whatsapp: '986554433',
      purpose: 'Trámite de expediente matrimonial en otra parroquia',
      status: 'Pendiente',
      createdAt: 'Hoy, 10:15 a. m.',
    },
    {
      id: 'cr-2',
      certificateType: 'Acta de Confirmación',
      holderName: 'Luis Alberto Vargas Soto',
      approxYear: '2018',
      parentsOrSpouse: 'Pedro Vargas y Rosa Soto',
      applicantName: 'Rosa Soto (Madre)',
      email: 'rosasoto.lima@gmail.com',
      whatsapp: '997112233',
      purpose: 'Constancia para ser padrino de Bautismo',
      status: 'Listo',
      createdAt: 'Ayer, 6:10 p. m.',
    },
  ],

  priestAppointments: [
    {
      id: 'pa-1',
      topic: 'Conversación pastoral / Escucha personal',
      name: 'Daniela Morales (24 años)',
      whatsapp: '982334411',
      email: 'daniela.m.sjl@gmail.com',
      preferredSlot: 'Entre semana después de las 7:30 p. m. (salgo de trabajar)',
      message:
        'Padre Víctor, por mi horario de trabajo nunca llego al despacho, pero me gustaría conversar 15 minutos con usted para orientación espiritual.',
      status: 'Pendiente',
      createdAt: 'Hoy, 11:20 a. m.',
    },
    {
      id: 'pa-2',
      topic: 'Bendición de hogar / Visita a enfermo',
      name: 'Sr. Teófilo Gamarra',
      whatsapp: '995667788',
      email: '',
      preferredSlot: 'Sábado por la mañana',
      message:
        'Quisiéramos pedir la comunión y bendición para mi madre anciana que vive a tres cuadras del templo en Jr. Mamacona.',
      status: 'En atención',
      createdAt: 'Ayer, 4:40 p. m.',
    },
  ],

  mailboxMessages: [
    {
      id: 'mb-1',
      type: 'Intención de Oración',
      name: 'Familia Chávez Huamán',
      email: 'fchavez@gmail.com',
      whatsapp: '988776655',
      message:
        'Pedimos oración en la Hora Santa del jueves por la pronta recuperación de salud de nuestro abuelo Don Gregorio Chávez.',
      status: 'Pendiente',
      createdAt: 'Hoy, 9:05 a. m.',
    },
    {
      id: 'mb-2',
      type: 'Consulta General',
      name: 'Paola Benites',
      email: 'pbenites@gmail.com',
      whatsapp: '975312468',
      message:
        'Buenas tardes, ¿podrían confirmarme si un joven de 19 años que aún no hizo Primera Comunión puede prepararse junto con Confirmación?',
      status: 'Listo',
      createdAt: 'Ayer, 5:30 p. m.',
    },
  ],

  worksProjects: [
    {
      id: 'wp-1',
      title: 'Mantenimiento de Luminarias Interiores, Techos y Jardines del Atrio',
      tag: 'Obra del Templo (Referencial)',
      progressPercent: 68,
      goalLabel: 'Etapa 2 de 3 en ejecución',
      summary:
        'Renovación de reflectores cálidos de bajo consumo en las 4 naves del templo, sellado preventivo de techos y recuperación de áreas verdes exteriores en Av. Las Lomas.',
      needsList: [
        'Pintura látex blanco exterior e impermeabilizante',
        'Plantones ornamentales y tierra preparada para jardineras',
        'Voluntarios para la jornada comunitaria de este sábado',
      ],
    },
    {
      id: 'wp-2',
      title: 'Fondo Solidario San Gregorio Magno – Adultos Mayores y Familias',
      tag: 'Solidaridad Permanente',
      progressPercent: 82,
      goalLabel: '32 familias acompañadas este mes',
      summary:
        'Apoyo mensual con víveres básicos, medicinas urgentes y acompañamiento fraterno a vecinos vulnerables de las zonas altas y urbanización Mangomarca.',
      needsList: [
        'Arroz, menestras, aceite, avena y conservas',
        'Pañales para adulto mayor y botiquín básico',
        'Jóvenes y familias para armado y entrega de canastas',
      ],
    },
  ],

  donationChannels: {
    yapeNumber: '987 654 321',
    plinNumber: '987 654 321',
    accountHolder: 'Parroquia San Gregorio Magno (Datos referenciales por confirmar)',
    bankName: 'Banco de Crédito del Perú (BCP) – Soles',
    accountNumber: '191-00000000-0-00',
    cciNumber: '002-191-000000000000-00',
  },
};
