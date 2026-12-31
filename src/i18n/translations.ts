import { skills } from "../data/site";

export type Locale = "es" | "en";

export const locales: Locale[] = ["es", "en"];

export const translations = {
  es: {
    meta: {
      title: "Jhovani Moreno — Software Engineer",
      description: "Portafolio de Jhovani Moreno, Software Engineer y Full Stack Developer.",
      skipLink: "Saltar al contenido",
    },
    nav: {
      ariaLabel: "Navegación principal",
      homeAria: "Inicio",
      languageAria: "Idioma del portafolio",
      languageLabel: "Idioma",
      switchToEsAria: "Ver portafolio en español",
      switchToEnAria: "Ver portafolio en inglés",
      menu: "Menú",
      cta: "Hablemos",
      items: [
        ["inicio", "Inicio"],
        ["sobre-mi", "Sobre mí"],
        ["stack", "Stack"],
        ["proyectos", "Proyectos"],
        ["certificados", "Formación"],
        ["experiencia", "Experiencia"],
        ["contacto", "Contacto"],
      ] as [string, string][],
    },
    hero: {
      role: "Software Engineer · Full Stack Developer",
      headlineAria: "Transformo ideas en experiencias digitales.",
      line1: "Transformo ideas",
      line2Prefix: "en ",
      line2Em: "experiencias",
      line3: "digitales.",
      lead: "Desarrollo productos digitales sólidos, desde interfaces frontend hasta servicios backend, APIs y arquitectura cloud.",
      ctaProjects: "Ver proyectos",
      ctaContact: "Contacto",
      portraitAlt: "Retrato de Jhovani Moreno",
      builtWith: "Construyo con",
      socialAria: "Redes sociales",
      email: "Correo",
      scrollAria: "Bajar",
    },
    about: {
      label: "01 · Sobre mí",
      title: "Software con criterio técnico y foco en el usuario.",
      lead: "Desarrollo interfaces frontend, servicios backend y APIs para plataformas SaaS, con infraestructura en la nube y automatización de procesos.",
      body: "En Trulab pasé de automatizar gastos de viaje a diseñar plataformas de inversión. En TXEN integré pagos y mensajería de WhatsApp en aplicaciones empresariales. Estudio Ingeniería Informática en la Universidad Autónoma de Occidente.",
      stats: [
        { count: 3, suffix: "+", label: "Años construyendo" },
        { count: 6, suffix: "", label: "Proyectos destacados" },
        { count: skills.reduce((sum, group) => sum + group.items.length, 0), suffix: "", label: "Tecnologías" },
      ],
      principles: [
        { num: "01", label: "Frontend" },
        { num: "02", label: "Backend y APIs" },
        { num: "03", label: "Cloud y arquitectura" },
        { num: "04", label: "Automatización" },
      ],
    },
    stack: {
      label: "02 · Stack",
      title: "Tecnologías y herramientas",
      filterAria: "Filtrar tecnologías",
      filterAll: "Todo",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        cloud: "Cloud & DevOps",
        ai: "Desarrollo con IA",
        tools: "Diseño y herramientas",
        databases: "Bases de datos",
      },
    },
    projects: {
      label: "03 · Proyectos",
      titleLine1: "Trabajo para empresas",
      titleLine2: "y proyectos propios.",
      groups: { empresa: "Proyectos empresariales", personal: "Proyectos personales" },
      view: "Ver proyecto completo",
      back: "Volver a proyectos",
      tech: "Tecnologías",
      enlarge: "Ampliar captura",
      filterAria: "Filtrar proyectos",
      filters: [
        ["all", "Todos"],
        ["empresa", "Empresa"],
        ["personal", "Personales"],
      ] as [string, string][],
      badges: {
        empresa: "Empresa",
        personal: "Personal",
      },
      achievementsLabel: "Logros y características",
      challengeLabel: "El reto",
      architectureLabel: "Cómo está construido",
      decisionsLabel: "Decisiones técnicas clave",
      diagramLabel: "Arquitectura del sistema",
      tourLabel: "Recorrido interactivo",
      publicBooking: "Probar reserva pública",
      demo: "Demo",
      code: "Código",
    },
    certificates: {
      label: "04 · Formación",
      title: "Formación académica",
      education: [
        {
          period: "Oct 2023 – Dic 2027 (previsto)",
          title: "Ingeniería Informática",
          icon: "uao",
          status: "En curso",
          school: "Universidad Autónoma de Occidente"
        },
        {
          period: "Feb 2019 – Dic 2020",
          title: "Auxiliar en sistemas informáticos",
          icon: "polisuperior",
          status: "Finalizado",
          school: "Institución Polisuperior"
        }
      ],
      credentials: "Certificaciones",
      view: "Ver credencial",
      original: "Abrir certificado original",
      copy: "Copiar ID",
      copied: "ID copiado",
      manual: "Selecciona y copia el ID manualmente.",
      close: "Cerrar",
      id: "ID de credencial",
    },
    experience: {
      label: "05 · Experiencia",
      title: "Experiencia profesional",
      items: [
        {
          period: "Nov 2025 – Nov 2026",
          title: "Desarrollador Full Stack · TXEN",
          description: "Desarrollé plataformas SaaS para gestionar facturación, cartera y pagos de varias empresas. Integré pasarelas de pago y chatbots de WhatsApp con IA. Trabajé con Next.js, Node.js, FastAPI y PostgreSQL, y participé en despliegues con AWS y SST v3."
        },
        {
          period: "Dic 2023 – Nov 2025",
          title: "Desarrollador Frontend · Trulab",
          description: "Diseñé y desarrollé ELEVARA para que empresas y fondos siguieran sus procesos de inversión. También construí una plataforma de ruedas de negocio con notificaciones de Firebase e integré WhatsApp para que los vendedores de Tredi editaran su catálogo."
        },
        {
          period: "Sep 2022 – Dic 2023",
          title: "Auxiliar de TIC · Trulab",
          description: "Automaticé las solicitudes de gastos de viaje con Google Apps Script y creé una aplicación en AppSheet para registrar soportes y controlar reintegros. También administré una plataforma de capacitación en WordPress."
        },
        {
          period: "Ago 2021 – Sep 2022",
          title: "Auxiliar administrativo · Trulab"
        },
        {
          period: "Sep 2020 – Mar 2021",
          title: "Auxiliar de nóminas · Proservis"
        }
      ]
    },
    contact: {
      question: "¿Tienes un proyecto o una vacante en mente?",
      invitation: "Hablemos.",
      lead: "Cuéntame qué quieres construir o qué perfil buscas para tu equipo.",
      write: "Escríbeme",
      bio: "Desarrollador Full Stack. Creo plataformas SaaS e integro pagos y mensajería con React, Node.js y AWS.",
      navigation: "Navegación",
      contact: "Contacto",
      backToTop: "Volver arriba",
    },
  },
  en: {
    meta: {
      title: "Jhovani Moreno — Software Engineer",
      description: "Portfolio of Jhovani Moreno, Software Engineer and Full Stack Developer.",
      skipLink: "Skip to content",
    },
    nav: {
      ariaLabel: "Primary navigation",
      homeAria: "Home",
      languageAria: "Portfolio language",
      languageLabel: "Language",
      switchToEsAria: "View portfolio in Spanish",
      switchToEnAria: "View portfolio in English",
      menu: "Menu",
      cta: "Let's talk",
      items: [
        ["inicio", "Home"],
        ["sobre-mi", "About"],
        ["stack", "Stack"],
        ["proyectos", "Projects"],
        ["certificados", "Education"],
        ["experiencia", "Experience"],
        ["contacto", "Contact"],
      ] as [string, string][],
    },
    hero: {
      role: "Software Engineer · Full Stack Developer",
      headlineAria: "Turning ideas into digital experiences.",
      line1: "Turning ideas",
      line2Prefix: "into ",
      line2Em: "digital",
      line3: "experiences.",
      lead: "I build reliable digital products, from frontend interfaces to backend services, APIs, and cloud architecture.",
      ctaProjects: "View projects",
      ctaContact: "Contact",
      portraitAlt: "Portrait of Jhovani Moreno",
      builtWith: "Built with",
      socialAria: "Social links",
      email: "Email",
      scrollAria: "Scroll down",
    },
    about: {
      label: "01 · About",
      title: "Software built with technical rigor and user focus.",
      lead: "I build frontend interfaces, backend services, and APIs for SaaS platforms, backed by cloud infrastructure and process automation.",
      body: "At Trulab, I went from automating travel expenses to designing investment platforms. At TXEN, I integrated payments and WhatsApp messaging into business applications. I study Computer Engineering at Universidad Autónoma de Occidente.",
      stats: [
        { count: 3, suffix: "+", label: "Years building" },
        { count: 6, suffix: "", label: "Featured projects" },
        { count: skills.reduce((sum, group) => sum + group.items.length, 0), suffix: "", label: "Technologies" },
      ],
      principles: [
        { num: "01", label: "Frontend" },
        { num: "02", label: "Backend & APIs" },
        { num: "03", label: "Cloud & architecture" },
        { num: "04", label: "Automation" },
      ],
    },
    stack: {
      label: "02 · Stack",
      title: "Technologies & tools",
      filterAria: "Filter technologies",
      filterAll: "All",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        cloud: "Cloud & DevOps",
        ai: "AI development tools",
        tools: "Design & tools",
        databases: "Databases",
      },
    },
    projects: {
      label: "03 · Projects",
      titleLine1: "Company work",
      titleLine2: "& personal projects.",
      groups: { empresa: "Company projects", personal: "Personal projects" },
      view: "View full project",
      back: "Back to projects",
      tech: "Technologies",
      enlarge: "Enlarge screenshot",
      filterAria: "Filter projects",
      filters: [
        ["all", "All"],
        ["empresa", "Company"],
        ["personal", "Personal"],
      ] as [string, string][],
      badges: {
        empresa: "Company",
        personal: "Personal",
      },
      achievementsLabel: "Key achievements",
      challengeLabel: "The challenge",
      architectureLabel: "How it's built",
      decisionsLabel: "Key technical decisions",
      diagramLabel: "System architecture",
      tourLabel: "Interactive walkthrough",
      publicBooking: "Try public booking",
      demo: "Demo",
      code: "Code",
    },
    certificates: {
      label: "04 · Education",
      title: "Education",
      education: [
        {
          period: "Oct 2023 – Expected Dec 2027",
          title: "Computer Engineering",
          icon: "uao",
          status: "In progress",
          school: "Universidad Autónoma de Occidente"
        },
        {
          period: "Feb 2019 – Dec 2020",
          title: "Computer Systems Assistant",
          icon: "polisuperior",
          status: "Completed",
          school: "Institución Polisuperior"
        }
      ],
      credentials: "Certifications",
      view: "View credential",
      original: "Open original certificate",
      copy: "Copy ID",
      copied: "ID copied",
      manual: "Select and copy the ID manually.",
      close: "Close",
      id: "Credential ID",
    },
    experience: {
      label: "05 · Experience",
      title: "Professional experience",
      items: [
        {
          period: "Nov 2025 – Nov 2026",
          title: "Full Stack Developer · TXEN",
          description: "I built multi-tenant SaaS platforms for billing, receivables and payments. I integrated payment gateways and AI chatbots for WhatsApp, worked with Next.js, Node.js, FastAPI and PostgreSQL, and helped deploy services using AWS and SST v3."
        },
        {
          period: "Dec 2023 – Nov 2025",
          title: "Frontend Developer · Trulab",
          description: "I designed and built ELEVARA to help companies and funds track investments. I also built a business matchmaking platform with Firebase notifications and integrated WhatsApp so Tredi sellers could update their catalogs."
        },
        {
          period: "Sep 2022 – Dec 2023",
          title: "IT Assistant · Trulab",
          description: "I automated travel expense requests with Google Apps Script and built an AppSheet app to track receipts and reimbursements. I also managed a WordPress training platform."
        },
        {
          period: "Aug 2021 – Sep 2022",
          title: "Administrative Assistant · Trulab"
        },
        {
          period: "Sep 2020 – Mar 2021",
          title: "Payroll Assistant · Proservis"
        }
      ]
    },
    contact: {
      question: "Have a project or a role in mind?",
      invitation: "Let’s talk.",
      lead: "Tell me what you want to build or who you’re looking for to join your team.",
      write: "Email me",
      bio: "Full Stack Developer. I build SaaS platforms and integrate payments and messaging using React, Node.js and AWS.",
      navigation: "Navigation",
      contact: "Contact",
      backToTop: "Back to top",
    },
  },
} as const;

export function getTranslations(locale: Locale) {
  return translations[locale];
}
