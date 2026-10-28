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
  role: 'Analista Programador Universitario & Especialista Backend / ERP',
  subtitle: 'Desarrollador Etendo ERP (Java) · Arquitecturas SaaS Multi-Tenant · Automatización con IA',
  degreeStatus: 'Graduado APU (UNCo) · Licenciatura en Sistemas de Información (Avanzado)',
  secondaryDegree: 'Técnico Electrónico (Orientación en Automatización)',
  location: 'Cipolletti, Río Negro, Argentina',
  mobility: 'Movilidad propia · Disponibilidad para viajar y trabajo remoto',
  language: 'Inglés — Nivel Intermedio-Alto',
  email: 'mati.rbl@gmail.com',
  phone: '2995858087',
  phoneFormatted: '+54 9 299 585-8087',
  summary:
    'Analista Programador Universitario graduado de la Universidad Nacional del Comahue y estudiante avanzado de la Licenciatura en Sistemas de Información. Especializado en el desarrollo de módulos corporativos en Etendo ERP (Java), arquitecturas SaaS Multi-Tenant escalables (NestJS, Fastify, PostgreSQL) e integración de inteligencia artificial para la automatización de procesos críticos.',
};

export const PROJECTS: Project[] = [
  {
    id: 'etendo-erp-custom-modules',
    index: '01',
    title: 'Ecosistema de Módulos Corporativos Etendo ERP & Automatización IA',
    category: 'erp',
    categoryLabel: 'Enterprise ERP · Java & IA',
    architecture: 'Arquitectura Modular Etendo · Web Services · Jasper Reports',
    description:
      'Desarrollo de módulos personalizados en Java sobre arquitectura Etendo ERP para gestión empresarial crítica, integrando servicios web transaccionales y pipelines de automatización inteligente.',
    highlights: [
      'Desarrollo de lógica de negocio a medida en Java y extensión del diccionario de datos en Etendo ERP.',
      'Innovación operativa: Automatización de reportes gerenciales diarios mediante scripts integrados con IA.',
      'Diseño e implementación de Web Services (REST/SOAP) y reportería avanzada con Jasper Reports.',
    ],
    technicalMetrics: [
      { label: 'Motor Core', value: 'Java + Etendo ERP' },
      { label: 'Reportería', value: 'Jasper Reports + IA' },
      { label: 'Integración', value: 'Web Services API' },
    ],
    stack: ['Java', 'Etendo ERP', 'PostgreSQL', 'Jasper Reports', 'Scripts IA', 'Web Services'],
    featured: true,
  },
  {
    id: 'saas-multitenant-core',
    index: '02',
    title: 'Plataforma SaaS Multi-Tenant & Motor Transaccional ACID',
    category: 'saas',
    categoryLabel: 'Arquitectura SaaS · Backend',
    architecture: 'Monolito Modular · Row-Level Security (RLS) · Drizzle ORM',
    description:
      'Infraestructura backend moderna para plataformas SaaS B2B con aislamiento estricto por organización, control de concurrencia transaccional en PostgreSQL y tipado extremo.',
    highlights: [
      'Aislamiento seguro de datos multi-inquilino mediante políticas RLS nativas en PostgreSQL y contexto por request.',
      'Optimización de consultas transaccionales complejas y migraciones deterministas con Drizzle ORM.',
      'Arquitectura modular limpia en NestJS preparada para escalar horizontalmente en contenedores Docker.',
    ],
    technicalMetrics: [
      { label: 'Aislamiento', value: 'PostgreSQL RLS' },
      { label: 'Arquitectura', value: 'Monolito Modular' },
      { label: 'ORM / Datos', value: 'Drizzle + ACID' },
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Docker', 'Node.js'],
    featured: true,
  },
  {
    id: 'ai-reporting-automation',
    index: '03',
    title: 'Motor de Automatización de Reportes & Procesamiento de Datos con IA',
    category: 'automation',
    categoryLabel: 'Automatización & IA Aplicada',
    architecture: 'Event-Driven Pipelines · Fastify · AI Scripting',
    description:
      'Sistema automatizado para extracción, consolidación y análisis de métricas operativas diarias, reduciendo tiempos manuales de generación de informes y mejorando la toma de decisiones.',
    highlights: [
      'Orquestación automática de consultas sobre bases de datos productivas y generación de resúmenes ejecutivos con IA.',
      'API de alta velocidad construida con Fastify para despacho de alertas y sincronización entre sistemas.',
    ],
    technicalMetrics: [
      { label: 'Ejecución', value: 'Cero Intervención Manual' },
      { label: 'Runtime', value: 'Fastify / Node.js' },
      { label: 'Salida', value: 'Reportes Dinámicos' },
    ],
    stack: ['Fastify', 'TypeScript', 'Scripts de IA', 'PostgreSQL', 'Jasper Reports', 'Docker'],
  },
  {
    id: 'industrial-catalog-logistics',
    index: '04',
    title: 'Trazabilidad Logística & Catalogación Industrial ERP',
    category: 'erp',
    categoryLabel: 'Sistemas ERP · Logística',
    architecture: 'SAP Business One (SAP B1) · Data Standardization',
    description:
      'Estructuración técnica de maestros de artículos industriales, control de stock de alta rotación y liquidación operativa de flotas de transporte.',
    highlights: [
      'Normalización y catalogación técnica de inventario industrial mediante SAP Business One (SAP B1).',
      'Gestión integral de liquidación de viajes, control de stock y trazabilidad de movimiento de flota.',
    ],
    technicalMetrics: [
      { label: 'Plataforma', value: 'SAP Business One' },
      { label: 'Dominio', value: 'Supply Chain & Stock' },
      { label: 'Precisión', value: 'Datos Normalizados' },
    ],
    stack: ['SAP B1', 'SQL', 'Gestión de Stock', 'Procesos Logísticos', 'Análisis de Datos'],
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
    category: 'Ingeniería de Software & ERP',
    description: [
      'Desarrollo de módulos personalizados en Java bajo la arquitectura de Etendo ERP adaptados a reglas de negocio complejas.',
      'Innovación: Diseño e implementación de automatización de reportes diarios integrando scripts de Inteligencia Artificial.',
      'Construcción de Web Services para interoperabilidad entre sistemas y diseño de reportes corporativos con Jasper Reports.',
    ],
    technologies: ['Java', 'Etendo ERP', 'Jasper Reports', 'Scripts de IA', 'Web Services', 'PostgreSQL'],
  },
  {
    id: 'blink-support',
    role: 'Soporte Funcional Etendo ERP',
    company: 'Blink',
    period: '2023',
    location: 'Argentina',
    category: 'Análisis Funcional & Sistemas',
    description: [
      'Asistencia técnica y funcional especializada en operaciones de Etendo ERP para usuarios finales.',
      'Relevamiento y análisis de requerimientos de negocio, diagnóstico en base de datos y resolución de incidencias operativas.',
    ],
    technologies: ['Etendo ERP', 'Análisis de Requerimientos', 'SQL', 'Soporte Nivel 2/3'],
  },
  {
    id: 'kleppe-logistics',
    role: 'Logística y Catalogación Industrial (SAP B1)',
    company: 'Kleppe S.A.',
    period: '2018 — 2022',
    location: 'Cipolletti, Río Negro',
    category: 'Operaciones & ERP SAP',
    description: [
      '2020: Gestión logística integral y liquidación de viajes de flota de camiones.',
      '2019: Catalogador técnico de artículos e insumos industriales mediante SAP Business One (SAP B1).',
      '2018: Control de stock, coordinación de movimiento de camiones y gestión de datos operativos.',
    ],
    technologies: ['SAP B1', 'Gestión de Inventario', 'Logística', 'Data Entry'],
  },
  {
    id: 'edersa-internship',
    role: 'Pasantía Técnica en Distribución Eléctrica',
    company: 'Edersa S.A.',
    period: '2014',
    location: 'Río Negro',
    category: 'Electrónica & Automatización',
    description: [
      'Medición técnica, diagnóstico y reparación de transformadores eléctricos de potencia.',
      'Mantenimiento preventivo e instrumental en equipos de distribución de energía.',
    ],
    technologies: ['Electrónica Industrial', 'Instrumental de Medición', 'Mantenimiento Preventivo'],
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
      'Formación superior en arquitectura de software, sistemas distribuidos, ingeniería de bases de datos, gestión de proyectos y algoritmos complejos.',
  },
  {
    id: 'unco-apu',
    degree: 'Analista Programador Universitario (APU)',
    institution: 'Universidad Nacional del Comahue (UNCo)',
    period: 'Graduado — 2026',
    status: 'Título Obtenido',
    badge: 'Graduado UNCo',
    description:
      'Especialización en análisis, diseño, programación y verificación de sistemas de información, estructuras de datos y diseño relacional.',
  },
  {
    id: 'cet9-electronico',
    degree: 'Técnico Electrónico (Orientación en Automatización)',
    institution: 'C.E.T N°9',
    period: 'Graduado — 2014',
    status: 'Título Técnico',
    badge: 'Automatización',
    description:
      'Base sólida en lógica digital, sistemas de control automático, instrumentación electrónica y resolución analítica de hardware/software.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    domain: 'Desarrollo ERP & Ecosistema Java',
    icon: 'erp',
    summary: 'Personalización profunda de ERPs corporativos, lógica de negocio transaccional y reportería empresarial.',
    skills: [
      { name: 'Java (Core & Enterprise)', level: 'Avanzado' },
      { name: 'Etendo ERP (Módulos & Core)', level: 'Especialista' },
      { name: 'Jasper Reports', level: 'Avanzado' },
      { name: 'Web Services (REST / SOAP)', level: 'Avanzado' },
      { name: 'SAP Business One (SAP B1)', level: 'Funcional / Técnico' },
    ],
  },
  {
    index: '02',
    domain: 'Arquitectura Backend & SaaS Moderno',
    icon: 'backend',
    summary: 'Diseño de plataformas Multi-Tenant de baja latencia, APIs tipadas y persistencia relacional optimizada.',
    skills: [
      { name: 'Node.js & TypeScript', level: 'Avanzado' },
      { name: 'NestJS & Fastify', level: 'Avanzado' },
      { name: 'PostgreSQL (ACID / RLS)', level: 'Avanzado' },
      { name: 'Drizzle ORM & SQL', level: 'Avanzado' },
      { name: 'Docker & Contenedores', level: 'Intermedio-Alto' },
    ],
  },
  {
    index: '03',
    domain: 'Automatización, IA & Ingeniería de Sistemas',
    icon: 'ai',
    summary: 'Integración de nuevas tecnologías para optimizar flujos operativos y eliminar tareas repetitivas.',
    skills: [
      { name: 'Automatización con Scripts IA', level: 'Especialista' },
      { name: 'Análisis de Requerimientos', level: 'Avanzado' },
      { name: 'Modelado de Bases de Datos', level: 'Avanzado' },
      { name: 'Git / Control de Versiones', level: 'Avanzado' },
      { name: 'Inglés Técnico y Conversacional', level: 'Intermedio-Alto' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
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
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/search/results/all/?keywords=Mat%C3%ADas%20Gustavo%20Pucheta%20San%20Mart%C3%ADn',
    handle: '/in/matias-pucheta',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/',
    handle: 'github.com/matias-pucheta',
    icon: 'github',
  },
];
