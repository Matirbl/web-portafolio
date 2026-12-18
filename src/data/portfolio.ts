import type {
  Project,
  ExperienceItem,
  EducationItem,
  SkillGroup,
  SocialLink,
} from '@/types/portfolio';

export const PROFILE = {
  name: 'Matías Gustavo Pucheta San Martín',
  shortName: 'Matías Pucheta',
  role: 'Analista de Sistemas | Backend Java | ERP, Integraciones y Automatización',
  subtitle: 'Backend Java · Etendo ERP · Integraciones REST/SOAP · Automatización con Python e IA',
  degreeStatus: 'Analista Programador Universitario (UNCo) · Lic. en Sistemas (En curso)',
  secondaryDegree: 'Técnico Electrónico (Automatización) — C.E.T. N.º 9',
  location: 'Cipolletti, Río Negro, Argentina',
  mobility: 'Movilidad propia · Licencias B2 y A1.3 · Disponibilidad para viajar',
  language: 'Inglés intermedio-alto (B2)',
  email: 'mati.rbl@gmail.com',
  phone: '2995858087',
  phoneFormatted: '+54 9 299 585-8087',
  linkedinUrl: 'https://www.linkedin.com/in/mgpucheta/',
  githubUrl: 'https://github.com/Matirbl',
  cvUrl: '/cv-matias-pucheta.pdf',
  summary:
    'Analista Programador Universitario (UNCo) y estudiante avanzado de Licenciatura en Sistemas. Experiencia en desarrollo backend Java, sistemas ERP, PostgreSQL, integración de servicios web y soporte técnico-funcional. Combino conocimiento de procesos de negocio y logística con desarrollo de aplicaciones y automatización de tareas operativas.',
};

export const PROJECTS: Project[] = [
  {
    id: 'terrazas',
    index: '01',
    title: 'Terrazas — Autopedidos QR (2026)',
    category: 'web',
    categoryLabel: 'PWA · Gastronomía & Pagos',
    architecture: 'PWA en Railway · PostgreSQL · Mercado Pago',
    description:
      'PWA desplegada en Railway para autopedidos por código QR en mesa. Incluye carta digital, seguimiento en vivo para comensales, monitor táctil de barra, panel administrativo e integración de Mercado Pago mediante webhooks.',
    highlights: [
      'Carta digital por QR en mesa con validación de stock y cálculo seguro de importes en servidor.',
      'Integración con Mercado Pago Checkout Pro y webhooks para acreditar pagos antes de enviar la comanda a barra.',
      'Monitor de barra en vivo con alerta sonora, panel de administración de carta/precios y generador de códigos QR.',
    ],
    technicalMetrics: [
      { label: 'Tipo', value: 'PWA Gastronomía' },
      { label: 'Pagos', value: 'Mercado Pago' },
      { label: 'Despliegue', value: 'Railway + Postgres' },
    ],
    stack: ['Next.js', 'PostgreSQL', 'Mercado Pago API', 'Webhooks', 'Railway'],
    image: '/projects/terrazas.jpg',
    imageAlt: 'Captura de pantalla de Terrazas del Río — Autopedidos QR',
    liveUrl: 'https://terrazas-web-production.up.railway.app/',
    featured: true,
  },
  {
    id: 'coach-routine',
    index: '02',
    title: 'Coach Routine — Gestión de Gimnasios (2026)',
    category: 'web',
    categoryLabel: 'PWA · Gestión & Fitness',
    architecture: 'PWA en Firebase · Acceso por Roles',
    description:
      'Aplicación web progresiva (PWA) desplegada en Firebase orientada a la gestión de gimnasios y entrenadores, con acceso diferenciado por roles, planificación semanal de rutinas y banco de ejercicios.',
    highlights: [
      'Acceso por roles (entrenador / alumno) para gestionar planes y consultas de forma ordenada.',
      'Planificación semanal de rutinas con series, repeticiones y seguimiento claro desde el celular.',
      'Banco de ejercicios reutilizable para agilizar el armado de programas de entrenamiento.',
    ],
    technicalMetrics: [
      { label: 'Tipo', value: 'PWA Fitness' },
      { label: 'Acceso', value: 'Roles & Planes' },
      { label: 'Despliegue', value: 'Firebase' },
    ],
    stack: ['JavaScript', 'Firebase', 'PWA', 'Gestión por Roles'],
    image: '/projects/coach-routine.jpg',
    imageAlt: 'Captura de pantalla de Coach Routine — Gestión de Gimnasios',
    liveUrl: 'https://coach-routine-gym.web.app/',
    featured: true,
  },
  {
    id: 'blink-servers-odoo-report',
    index: '03',
    title: 'Reporte de Servidores y Odoo Helpdesk | Blink',
    category: 'automation',
    categoryLabel: 'Automatización · Python & IA',
    architecture: 'Python · Odoo Helpdesk · Backups PostgreSQL',
    description:
      'Automatización desarrollada con Python e Inteligencia Artificial para consolidar diariamente el estado de backups, el espacio disponible en servidores y los tickets de Odoo Helpdesk por cliente.',
    highlights: [
      'Recolección automatizada del estado de backups PostgreSQL y almacenamiento en servidores Linux.',
      'Consolidación de tickets abiertos y métricas de Odoo Helpdesk agrupadas por cliente.',
      'Generación de resúmenes operativos claros para reducir el tiempo de control manual diario.',
    ],
    technicalMetrics: [
      { label: 'Motor', value: 'Python + IA' },
      { label: 'Integración', value: 'Odoo Helpdesk' },
      { label: 'Foco', value: 'Backups & Discos' },
    ],
    stack: ['Python', 'IA', 'Odoo Helpdesk', 'PostgreSQL', 'Linux', 'S3'],
  },
  {
    id: 'telegram-voice-assistant',
    index: '04',
    title: 'Asistente de Voz en Telegram (2026)',
    category: 'automation',
    categoryLabel: 'Automatización · IA & Productividad',
    architecture: 'Telegram Bot · Gemini CLI · Claude',
    description:
      'Flujo automatizado para registrar, estructurar y organizar tareas directamente a partir de notas de voz enviadas por Telegram, integrando Gemini CLI y Claude.',
    highlights: [
      'Transcripción e interpretación automática de notas de voz en lenguaje natural.',
      'Extracción de tareas accionables sin fricción desde el celular en segundos.',
      'Integración práctica de herramientas de IA (Gemini CLI y Claude) en flujos cotidianos.',
    ],
    technicalMetrics: [
      { label: 'Canal', value: 'Telegram (Voz)' },
      { label: 'IA', value: 'Gemini CLI & Claude' },
      { label: 'Objetivo', value: 'Registro de Tareas' },
    ],
    stack: ['Telegram', 'Gemini CLI', 'Claude', 'Python', 'Automatización'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'blink-dev',
    role: 'Desarrollador Etendo ERP',
    company: 'Blink',
    period: '2024 — Actualidad',
    current: true,
    location: 'Argentina',
    category: 'Backend Java & ERP',
    description: [
      'Desarrollo y mantenimiento de módulos backend en Java, lógica de negocio y consultas SQL sobre PostgreSQL.',
      'Integración de servicios web REST/SOAP y elaboración de reportes corporativos con JasperReports.',
      'Automatización de tareas operativas y monitoreo de backups y almacenamiento de servidores.',
    ],
    technologies: ['Java', 'Etendo ERP', 'PostgreSQL', 'REST / SOAP', 'JasperReports', 'Python'],
  },
  {
    id: 'blink-support',
    role: 'Soporte Funcional Etendo ERP',
    company: 'Blink',
    period: '2023',
    location: 'Argentina',
    category: 'Análisis Funcional & Soporte',
    description: [
      'Relevamiento de requerimientos, soporte técnico-funcional a usuarios y resolución de incidencias en coordinación con desarrollo.',
    ],
    technologies: ['Etendo ERP', 'Análisis Funcional', 'SQL', 'Odoo Helpdesk'],
  },
  {
    id: 'kleppe-logistics',
    role: 'Logística y Catalogación (SAP Business One)',
    company: 'Kleppe S.A.',
    period: '2018 — 2022',
    location: 'Cipolletti, Río Negro',
    category: 'Operaciones & ERP',
    description: [
      'Gestión logística, liquidación de viajes de flota, catalogación industrial, control de stock y carga de datos.',
    ],
    technologies: ['SAP Business One', 'Gestión Logística', 'Control de Stock', 'Catalogación'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'unco-licenciatura',
    degree: 'Licenciatura en Sistemas de Información',
    institution: 'Universidad Nacional del Comahue (UNCo)',
    period: 'En curso',
    status: 'Estudiante Avanzado',
    badge: 'Grado Universitario',
    description:
      'Formación universitaria avanzada en ingeniería de software, bases de datos, diseño de sistemas y gestión de proyectos informáticos.',
  },
  {
    id: 'unco-apu',
    degree: 'Analista Programador Universitario (APU)',
    institution: 'Universidad Nacional del Comahue (UNCo)',
    period: '2026',
    status: 'Graduado',
    badge: 'Graduado UNCo',
    description:
      'Formación en análisis, diseño y desarrollo de sistemas de información, programación y bases de datos relacionales.',
  },
  {
    id: 'cet9-electronico',
    degree: 'Técnico Electrónico (Automatización)',
    institution: 'C.E.T. N.º 9',
    period: '2014',
    status: 'Graduado',
    badge: 'Automatización',
    description:
      'Base técnica en electrónica, lógica digital y automatización orientada a la resolución práctica de problemas.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    domain: 'Desarrollo e Integración',
    tag: 'Core Técnico',
    summary: 'Desarrollo backend, modelado de datos relacionales, integración de APIs y reportería corporativa.',
    skills: [
      { name: 'Java & SQL / PostgreSQL', level: 'Backend Core' },
      { name: 'Python & JavaScript', level: 'Desarrollo / Scripts' },
      { name: 'Servicios Web REST / SOAP', level: 'Integración' },
      { name: 'JasperReports', level: 'Reportes ERP' },
      { name: 'Git & UML', level: 'Uso habitual' },
    ],
  },
  {
    index: '02',
    domain: 'ERP y Operaciones',
    tag: 'Experiencia Productiva',
    summary: 'Desarrollo sobre plataformas ERP, soporte técnico-funcional y comprensión real de procesos de negocio.',
    skills: [
      { name: 'Etendo ERP', level: 'Desarrollo' },
      { name: 'SAP Business One', level: 'Operaciones' },
      { name: 'Odoo Helpdesk', level: 'Gestión / Integración' },
      { name: 'Análisis Funcional', level: 'Requerimientos' },
      { name: 'Soporte de Aplicaciones', level: 'Incidencias' },
    ],
  },
  {
    index: '03',
    domain: 'Herramientas, Cloud e IA',
    tag: 'Despliegue & Automatización',
    summary: 'Infraestructura Linux, despliegues web modernos, pasarelas de pago y herramientas de IA aplicada.',
    skills: [
      { name: 'Linux, Tomcat & Gradle', level: 'Entorno Java' },
      { name: 'Backups PostgreSQL & S3', level: 'Infraestructura' },
      { name: 'Firebase & Railway', level: 'Despliegue Web' },
      { name: 'Mercado Pago API', level: 'Integración' },
      { name: 'Claude & Gemini CLI', level: 'Automatización IA' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mgpucheta/',
    handle: 'linkedin.com/in/mgpucheta',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Matirbl',
    handle: 'github.com/Matirbl',
    icon: 'github',
  },
  {
    label: 'Email Directo',
    href: 'mailto:mati.rbl@gmail.com',
    handle: 'mati.rbl@gmail.com',
    icon: 'mail',
  },
  {
    label: 'WhatsApp / Teléfono',
    href: 'https://wa.me/5492995858087',
    handle: '+54 9 299 585-8087',
    icon: 'phone',
  },
];
