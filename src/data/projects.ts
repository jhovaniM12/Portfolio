import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/translations";
import demoDashboard from "../images/projects/demo_dashboard.png";
import chatbotGestion360 from "../images/projects/chatbot_gestion360.png";
import pegasoImg from "../images/projects/Pegaso.png";
import sillonSalon from "../images/projects/sillon_salon.png";
import sillonAgenda from "../images/projects/sillon_agenda.png";
import sillonReserva from "../images/projects/sillon_reserva.png";
import sillonConsulta from "../images/projects/sillon_consulta.png";
import type { DemoSlide } from "../components/ProjectDemoTour.astro";

type LocalizedText = Record<Locale, string>;

export type Project = {
  slug: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  summary: LocalizedText;
  type: "empresa" | "personal";
  period: string;
  role?: LocalizedText;
  stack: string[];
  highlights?: Record<Locale, string[]>;
  primaryStack?: string[];
  links?: { demo?: string; publicBooking?: string; repo?: string };
  image?: ImageMetadata;
  gallery?: { image: ImageMetadata; caption: LocalizedText }[];
  demoSlides?: DemoSlide[];
  hasArchitectureDiagram?: boolean;
  story?: {
    challenge: LocalizedText;
    architecture: LocalizedText;
    decisions: Record<Locale, string[]>;
  };
  intro?: LocalizedText;
  /** Hue (0-360) for project accents. */
  hue: number;
};

export const projects: Project[] = [
  {
    slug: "gestion360pro",
    title: {
      es: "Gestion360Pro",
      en: "Gestion360Pro",
    },
    subtitle: {
      es: "SaaS de gestión de seguridad social",
      en: "Social Security Management SaaS",
    },
    summary: {
      es: "Gestion360Pro es una plataforma SaaS multiempresa creada para que operadoras y gestoras de seguridad social en Colombia administren de forma centralizada afiliaciones de trabajadores independientes y empresas (EPS, AFP, ARL y CCF), controlen su cartera mensual, recauden pagos en línea y generen los archivos planos PILA exigidos por la normativa. Su objetivo es eliminar el trabajo manual en hojas de cálculo, reducir errores de liquidación y dar trazabilidad financiera de principio a fin. Trabajé en el panel administrativo, la API y las reglas de negocio.",
      en: "Gestion360Pro is a multi-tenant SaaS platform built for social security administrators and agencies in Colombia to centrally manage worker and company enrollments (EPS, AFP, ARL, and CCF), track monthly receivables, collect online payments, and generate regulatory PILA flat files. Its goal is to eliminate manual spreadsheet workflows, cut settlement errors, and provide end-to-end financial traceability. I worked across the admin panel, API, and core business rules.",
    },
    type: "empresa",
    period: "2025 – 2026",
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Hono",
      "PostgreSQL",
      "Neon",
      "AWS Lambda",
      "Amazon SQS",
      "AWS S3",
      "API Gateway",
      "SST v3",
      "ePayco",
      "Tailwind CSS",
      "Material UI",
      "Vercel",
      "Git",
    ],
    story: {
      challenge: {
        es: "En Colombia, las agencias que administran seguridad social gestionan cientos de afiliados con reglas que cambian cada año (salario mínimo, tarifas de administración, modalidades de tiempo parcial y novedades de ingreso/retiro). Hacer esto manualmente provoca cobros desactualizados, pagos duplicados sin conciliar y errores en los archivos PILA. El objetivo del producto fue centralizar todo el ciclo operativo —desde el pre-registro hasta el recaudo y la liquidación— en una sola plataforma multiempresa confiable.",
        en: "In Colombia, agencies managing social security handle hundreds of members under rules that shift every year (minimum wage adjustments, admin fees, part-time modalities, and enrollment changes). Managing this manually leads to outdated billing, unreconciled duplicate payments, and PILA filing errors. The product's goal was to centralize the entire operational lifecycle—from pre-registration through payment collection and settlement—in one reliable multi-tenant platform.",
      },
      architecture: {
        es: "Arquitectura SaaS multi-tenant y serverless construida con Next.js, TypeScript y Hono sobre AWS Lambda, Amazon SQS y SST v3, con PostgreSQL (Neon) para aislamiento por empresa. Intervine de extremo a extremo en el panel administrativo, los endpoints de la API, la conciliación transaccional con ePayco y las reglas de liquidación PILA.",
        en: "Multi-tenant serverless SaaS architecture built with Next.js, TypeScript, and Hono on AWS Lambda, Amazon SQS, and SST v3, backed by PostgreSQL (Neon) with per-company isolation. I worked end-to-end across the admin dashboard, API endpoints, transactional ePayco reconciliation, and PILA settlement rules.",
      },
      decisions: {
        es: [
          "Pagos con ePayco: amplié el checkout de mensualidades para cobrar cinco tipos de pre-registro, por separado o en una misma orden. Implementé la conciliación en una sola transacción y distinguí entre una confirmación repetida y un segundo cobro que requiere revisión.",
          "Generación de cartera: automaticé la transición anual del salario mínimo y las tarifas de administración, separando el período cotizado del mes de pago para que diciembre conserve su base aunque se cobre en enero. Validé el flujo con 52 pruebas automatizadas y simulaciones en desarrollo.",
          "PILA de tiempo parcial: incorporé las semanas cotizadas y la exención de pensión desde el pre-registro hasta la liquidación, calculando bases distintas para pensión, caja y riesgos laborales según la modalidad y conservando las condiciones aplicadas a cada período.",
        ],
        en: [
          "ePayco payments: extended the monthly checkout to bill five pre-registration types individually or within a single order. Implemented single-transaction reconciliation that distinguishes idempotent repeat confirmations from duplicate charges requiring manual review.",
          "Receivables generation: automated the yearly minimum-wage and admin-fee transition by decoupling the contribution period from the payment month so December contributions retain their base even when paid in January—verified with 52 automated tests and dev simulations.",
          "Part-time PILA: added contributed weeks and pension exemption from pre-registration through settlement, computing separate bases for pension, family compensation fund (CCF), and occupational risks (ARL) per modality while preserving historical rules per period.",
        ],
      },
    },
    highlights: {
      es: [
        "Checkout y conciliación transaccional con ePayco para mensualidades y cinco tipos de pre-registro.",
        "Transición anual automatizada de salario mínimo y tarifas, validada con 52 pruebas automatizadas.",
        "Liquidación PILA de tiempo parcial con semanas cotizadas, exención de pensión y bases diferenciadas.",
        "Arquitectura SaaS multi-tenant con aislamiento de datos por empresa y permisos granulares.",
        "Gestión centralizada de EPS, AFP, ARL y CCF con generación de reportes en PDF y Excel.",
      ],
      en: [
        "Transactional ePayco checkout and reconciliation for monthly dues and five pre-registration types.",
        "Automated yearly minimum-wage and fee transition validated with 52 automated tests.",
        "Part-time PILA settlement with contributed weeks, pension exemptions, and differentiated bases.",
        "Multi-tenant SaaS architecture with strict per-company data isolation and granular permissions.",
        "Centralized EPS, AFP, ARL, and CCF management with PDF and Excel reporting.",
      ],
    },
    primaryStack: ["Next.js", "TypeScript", "PostgreSQL", "AWS Lambda"],
    image: demoDashboard,
    intro: {
      "es": "Las empresas gestionan afiliaciones, cartera y facturación en un solo lugar y generan los archivos PILA de cada liquidación.",
      "en": "Companies manage enrollments, receivables and billing in one place and generate PILA files for each settlement."
    },
    hue: 205,
  },
  {
    slug: "gestion360pro-whatsapp-chatbot",
    title: {
      es: "Gestion360Pro – WhatsApp Chatbot",
      en: "Gestion360Pro – WhatsApp Chatbot",
    },
    subtitle: {
      es: "Automatización conversacional y gestión de pagos",
      en: "Conversational Automation & Payment Management",
    },
    summary: {
      es: "Chatbot empresarial en WhatsApp desarrollado para que los afiliados y empresas de Gestion360Pro resuelvan por su cuenta las consultas más comunes sobre sus aportes de seguridad social —consultar saldo, revisar su último pago, generar enlaces de pago con ePayco y descargar planillas PILA— reduciendo la carga del equipo administrativo.",
      en: "Enterprise WhatsApp chatbot built so Gestion360Pro members and companies can self-serve their most common social security inquiries—checking balances, reviewing their latest payment, generating ePayco payment links, and downloading PILA slips—reducing load on the administrative team.",
    },
    type: "empresa",
    period: "2026",
    role: { es: "Backend & Cloud Developer", en: "Backend & Cloud Developer" },
    stack: [
      "Python",
      "FastAPI",
      "WhatsApp Cloud API",
      "AWS Fargate",
      "AWS Lambda",
      "Amazon SQS",
      "DynamoDB",
      "SST v3",
      "ePayco",
      "Meta Graph API",
      "Webhooks",
      "Git",
    ],
    story: {
      challenge: {
        es: "Mantener una conversación ágil en WhatsApp cuando varias consultas dependen de servicios externos (la API de Gestion360Pro, generación de enlaces de pago con ePayco y descarga de planillas PILA) sin bloquear el webhook ni perder el orden de los mensajes de cada usuario.",
        en: "Keeping WhatsApp conversations responsive when queries depend on external services (the Gestion360Pro API, ePayco payment link generation, and PILA document downloads) without blocking webhooks or losing per-conversation message order.",
      },
      architecture: {
        es: "Implementé el flujo conversacional con Python y FastAPI en AWS Fargate junto con procesamiento asíncrono en AWS Lambda, Amazon SQS FIFO, DynamoDB y SST. Los pasos inmediatos (como mostrar el menú) se atienden de forma directa, mientras que las consultas contra Gestion360Pro se encolan en SQS FIFO conservando el orden estricto por conversación.",
        en: "I built the conversational flow with Python and FastAPI on AWS Fargate paired with asynchronous processing on AWS Lambda, Amazon SQS FIFO, DynamoDB, and SST. Lightweight steps (like rendering menus) respond immediately, while queries hitting Gestion360Pro are queued through SQS FIFO to preserve strict per-conversation ordering.",
      },
      decisions: {
        es: [
          "Autoservicio completo en WhatsApp: consulta de deuda, revisión del último pago, generación de enlaces de pago con ePayco y descarga de planillas PILA (incluyendo consulta por colaborador para empresas).",
          "Ruta híbrida síncrona/asíncrona: respuestas rápidas directas para navegación de menú y procesamiento en segundo plano con SQS FIFO + Lambda cuando se consultan servicios externos.",
          "Resiliencia operativa: reintentos automáticos ante fallos temporales y derivación a una cola de revisión (Dead Letter Queue) al agotar los intentos, sin perder mensajes.",
          "Seguridad en integraciones: validación de firmas de webhooks de Meta/WhatsApp y autenticación OTP para proteger los datos de cada afiliado.",
        ],
        en: [
          "Full WhatsApp self-service: balance lookup, latest payment check, ePayco payment link generation, and PILA slip downloads (including per-employee lookup for companies).",
          "Hybrid sync/async routing: immediate direct responses for menu navigation and background processing via SQS FIFO + Lambda for external API calls.",
          "Operational resilience: automatic retries on transient failures with escalation to a Dead Letter Queue (DLQ) for review once retries are exhausted.",
          "Integration security: Meta/WhatsApp webhook signature verification and OTP authentication to protect member data.",
        ],
      },
    },
    highlights: {
      es: [
        "Consulta de saldo, último pago, enlace de pago con ePayco y descarga de planilla PILA desde WhatsApp.",
        "Consulta de planillas por colaborador habilitada para cuentas empresariales.",
        "Procesamiento ordenado por conversación con Amazon SQS FIFO y AWS Lambda.",
        "Reintentos automáticos y cola de revisión (DLQ) ante fallos de servicios externos.",
        "Validación de firmas de webhooks y autenticación OTP.",
      ],
      en: [
        "Balance check, latest payment lookup, ePayco payment links, and PILA downloads directly in WhatsApp.",
        "Per-employee PILA slip lookup enabled for company accounts.",
        "Per-conversation ordered processing with Amazon SQS FIFO and AWS Lambda.",
        "Automatic retries and Dead Letter Queue (DLQ) fallback on external service failures.",
        "Webhook signature verification and OTP authentication.",
      ],
    },
    primaryStack: ["Python", "FastAPI", "WhatsApp Cloud API", "AWS Lambda"],
    image: chatbotGestion360,
    intro: {
      "es": "Los afiliados consultan su saldo y reciben un enlace de pago en WhatsApp. El bot confirma la transacción automáticamente.",
      "en": "Members check their balance and receive a payment link in WhatsApp. The bot confirms the transaction automatically."
    },
    hue: 164,
  },
  {
    slug: "pegaso",
    title: {
      es: "Pegaso",
      en: "Pegaso",
    },
    subtitle: {
      es: "Sistema digital de juzgamiento y gestión de competencias equinas",
      en: "Digital Equine Judging & Competition Management System",
    },
    summary: {
      es: "Plataforma web progresiva (PWA) diseñada para digitalizar y automatizar la gestión de ferias equinas, desde el registro de ejemplares y la evaluación veterinaria hasta el juzgamiento, la consolidación de puntuaciones y la publicación de resultados oficiales. Incorpora funcionalidades offline para facilitar la operación en escenarios con conectividad limitada.",
      en: "Progressive Web App (PWA) designed to digitize and automate equine competition management, from horse registration and veterinary evaluation to judging, score consolidation, and publishing official results. Includes offline-first capabilities to operate seamlessly in low-connectivity venues.",
    },
    type: "empresa",
    period: "2026 · PWA",
    role: { es: "Full Stack Developer / Software Engineer", en: "Full Stack Developer / Software Engineer" },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Node.js",
      "Hono",
      "PostgreSQL",
      "TypeORM",
      "Zod",
      "IndexedDB",
      "Service Workers",
      "Pusher Beams",
      "Vercel",
      "REST API",
      "Git",
    ],
    highlights: {
      es: [
        "Digitalización integral del proceso de juzgamiento equino.",
        "Arquitectura monorepo con separación del dominio, API y aplicación web.",
        "Implementación de una arquitectura offline-first para operaciones de juzgamiento.",
        "Sincronización de operaciones con mecanismos de idempotencia y resolución de conflictos.",
        "Motor de juzgamiento con reglas de mayorías, desempates, descalificaciones y puestos desiertos.",
        "Gestión de roles y permisos para jueces, veterinarios, directores técnicos y personal administrativo.",
        "Integración de notificaciones push.",
        "Trazabilidad de decisiones y resultados de las competencias.",
        "Sincronización de información con sistemas externos.",
      ],
      en: [
        "End-to-end digitization of the equine judging workflow.",
        "Monorepo architecture separating domain logic, API, and web application.",
        "Offline-first architecture for live judging operations.",
        "Operation synchronization with idempotency and conflict resolution.",
        "Judging engine supporting majority rules, tiebreakers, disqualifications, and vacant placements.",
        "Role and permission management for judges, veterinarians, technical directors, and administrative staff.",
        "Push notification integration.",
        "Full traceability of competition decisions and official results.",
        "Data synchronization with external systems.",
      ],
    },
    primaryStack: ["Next.js 16", "TypeScript", "IndexedDB", "Service Workers"],
    image: pegasoImg,
    intro: {
      "es": "Los jueces registran sus decisiones incluso sin conexión. Al recuperar la señal, la aplicación sincroniza las puntuaciones para consolidar los resultados.",
      "en": "Judges record decisions even when offline. Once connectivity returns, the app syncs scores to calculate final results."
    },
    hue: 183,
  },
  {
    slug: "sillon",
    title: {
      es: "Sillón",
      en: "Sillón",
    },
    subtitle: {
      es: "Plataforma de agenda y reservas online para salones y barberías",
      en: "Online Booking & Scheduling Platform for Salons and Barbershops",
    },
    summary: {
      es: "Plataforma web diseñada para digitalizar la operación diaria de barberías y salones: panel de agenda por profesional con métricas del día, gestión de catálogo de servicios, equipo y horarios, página pública de reservas en 3 pasos sin necesidad de crear cuenta, asistente de consultas con IA, recordatorios automatizados y suscripciones con Stripe.",
      en: "Web platform designed to digitize daily operations for barbershops and salons: per-stylist daily schedule dashboard with KPIs, service catalog, team and hours management, a 3-step accountless public booking flow, AI inquiry assistant, AI-generated appointment reminders, and Stripe subscriptions.",
    },
    type: "personal",
    period: "2026 · SaaS",
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Java 17",
      "Spring Boot 4",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Supabase",
      "Stripe",
      "Google Gemini",
      "Docker",
      "Swagger / OpenAPI",
      "JUnit",
      "Vercel",
      "Render",
    ],
    highlights: {
      es: [
        "Panel diario de agenda por estilista con KPIs, filtros rápidos por estado, buscador y detalle lateral (Sheet).",
        "Flujo público de reserva en 3 pasos sin registro de cuenta, con validación de disponibilidad en tiempo real.",
        "Gestión integral del salón: horarios, servicios, precios, equipo y control de acceso por rol (Dueño y Estilista).",
        "Asistente de consultas para clientes y generador de recordatorios personalizados con IA por créditos.",
        "Integración de pagos y suscripciones Pro mediante Stripe Checkout.",
        "Interfaz editorial responsiva con sidebar colapsable persistente, componentes shadcn/ui y micro-animaciones.",
      ],
      en: [
        "Per-stylist daily schedule board with KPIs, status filters, live search, and slide-over appointment detail drawer.",
        "Accountless 3-step public booking flow with real-time slot availability validation.",
        "Full salon administration: business hours, service catalog, pricing, staff accounts, and Owner/Stylist roles.",
        "AI-powered client inquiry assistant and credit-based appointment reminder drafts.",
        "Pro plan billing and subscription checkout powered by Stripe.",
        "Responsive editorial UI featuring a persistent collapsible sidebar, shadcn/ui components, and micro-animations.",
      ],
    },
    primaryStack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Stripe"],
    links: {
      demo: "https://sillon-web-alpha.vercel.app/agenda",
      publicBooking: "https://sillon-web-alpha.vercel.app/reservar/barber-las-americas",
    },
    image: sillonSalon,
    hasArchitectureDiagram: true,
    story: {
      challenge: {
        es: "En la mayoría de barberías y salones independientes, las citas aún se coordinan mediante mensajes sueltos de WhatsApp o cuadernos físicos. Esto genera cruces de horarios, citas olvidadas y pérdida de tiempo respondiendo siempre las mismas preguntas sobre precios y disponibilidad. El objetivo fue crear una plataforma rápida para el dueño y sin fricción para el cliente final.",
        en: "In most independent barbershops and salons, appointments are still coordinated through scattered WhatsApp messages or paper notebooks. This leads to double bookings, no-shows, and hours spent answering repetitive questions about prices and availability. The goal was to build a fast dashboard for owners and a zero-friction booking experience for clients.",
      },
      architecture: {
        es: "Frontend en Next.js 16 (App Router, React 19, TypeScript y shadcn/ui) desplegado en Vercel, conectado a una API REST en Java 17 y Spring Boot 4 empaquetada con Docker multietapa en Render sobre PostgreSQL (Supabase). Las acciones privadas usan Server Actions con cookies httpOnly y JWT (Spring Security + FiltroJwt), los flujos públicos operan con rewrites same-origin sin CORS, Stripe gestiona Plan Pro y créditos mediante webhooks firmados (HMAC), y Google Gemini impulsa el chatbot y los recordatorios con prompts JSON y guardrails en Java.",
        en: "Next.js 16 frontend (App Router, React 19, TypeScript, and shadcn/ui) deployed on Vercel, talking to a Java 17 & Spring Boot 4 REST API packaged with a multi-stage Dockerfile on Render over PostgreSQL (Supabase). Private mutations run through Server Actions with httpOnly JWT cookies (Spring Security + FiltroJwt), public booking uses same-origin rewrites without CORS, Stripe powers Pro billing and credits via HMAC-signed webhooks, and Google Gemini drives the chatbot and reminders with structured JSON prompts and Java guardrails.",
      },
      decisions: {
        es: [
          "Layout persistente en /agenda con sidebar colapsable en escritorio y Sheet en móvil para navegar entre vistas sin perder contexto ni estado.",
          "Uso de Cache Components y io() de Next.js 16 para combinar renderizado rápido con datos dinámicos por sesión y fecha.",
          "Validación estricta de URLs de Stripe Checkout en el servidor antes de redirigir, más manejo seguro de redirecciones internas con unstable_rethrow().",
          "Sistema de diseño editorial propio (verde pino, marfil y dorado champán) construido sobre componentes accesibles de shadcn/ui y Radix UI.",
        ],
        en: [
          "Persistent /agenda layout with a collapsible desktop sidebar and mobile Sheet drawer so navigating between views never drops state.",
          "Next.js 16 Cache Components and io() to balance fast rendering with per-session and date-scoped dynamic data.",
          "Strict server-side validation of Stripe Checkout URLs before redirecting, paired with clean internal redirect handling via unstable_rethrow().",
          "Custom editorial design system (deep pine, ivory, and champagne gold) built on accessible shadcn/ui and Radix UI primitives.",
        ],
      },
    },
    demoSlides: [
      {
        image: sillonSalon,
        url: "sillon-web-alpha.vercel.app/agenda/salon",
        label: { es: "Mi salón", en: "My salon" },
        caption: {
          es: "Perfil del negocio, horarios, plan activo, créditos de IA, servicios y equipo",
          en: "Business profile, hours, active plan, AI credits, service catalog, and staff",
        },
      },
      {
        image: sillonAgenda,
        url: "sillon-web-alpha.vercel.app/agenda",
        label: { es: "Agenda diaria", en: "Daily schedule" },
        caption: {
          es: "Franja de métricas del día, selector de fechas y navegación lateral colapsable",
          en: "Daily KPI strip, date navigation, and persistent collapsible sidebar",
        },
      },
      {
        image: sillonReserva,
        url: "sillon-web-alpha.vercel.app/reservar/barber-las-americas",
        label: { es: "Reserva pública", en: "Public booking" },
        caption: {
          es: "Reserva en 3 pasos sin crear cuenta con selección de servicio y profesional",
          en: "Accountless 3-step booking flow with service and stylist selection",
        },
      },
      {
        image: sillonConsulta,
        url: "sillon-web-alpha.vercel.app/reservar/barber-las-americas/consulta",
        label: { es: "Consulta con IA", en: "AI inquiry chat" },
        caption: {
          es: "Asistente para responder precios y horarios o derivar solicitudes al salón",
          en: "Assistant to answer pricing and schedule questions or escalate to staff",
        },
      },
    ],
    gallery: [
      {
        image: sillonAgenda,
        caption: {
          es: "Panel diario de agenda con KPIs, filtros y navegación lateral colapsable",
          en: "Daily schedule dashboard with KPIs, filters, and collapsible sidebar",
        },
      },
      {
        image: sillonReserva,
        caption: {
          es: "Flujo público de reserva en 3 pasos sin crear cuenta",
          en: "Accountless 3-step public booking experience",
        },
      },
    ],
    intro: {
      es: "Las barberías administran su agenda, equipo y servicios en un solo panel mientras sus clientes reservan en 3 pasos sin crear cuenta.",
      en: "Barbershops manage their daily schedule, staff, and services in one dashboard while clients book in 3 steps with no account required.",
    },
    hue: 158,
  },
];

export function projectUrl(project: Project, locale: Locale) {
  return (locale === "es" ? "/proyectos/" : "/en/projects/") + project.slug + "/";
}
