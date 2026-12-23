import { AppContent } from './types';

// Projects
import { docscanStudio } from './data/projects/docscan-studio';
import { batchReactorReprocessClassifier } from './data/projects/batch-reactor-reprocess-classifier';
import { vetFrontDeskAgent } from './data/projects/vet-front-desk-agent';
import { clinicalIntakeVerifier } from './data/projects/clinical-intake-verifier';

// Articles
import { aboutMe } from './data/articles/about-me';
import { claudioPersonalAssistant } from './data/articles/claudio-personal-assistant';
import { predictingBatchReactorReprocessing } from './data/articles/predicting-batch-reactor-reprocessing';
import { verifyWithoutAnLlm } from './data/articles/verify-without-an-llm';

const enContent: AppContent = {
  ui: {
    locale: "en-GB",
    home: "Home",
    projects: "Projects",
    blog: "Blog",
    contact: "Contact me",
    downloadCv: "Download CV",
    viewProjects: "View projects",
    heroTitlePrefix: "Building AI solutions that ",
    heroTitleHighlight: "read, understand &\u00a0act",
    heroTitleSuffix: "",
    experienceTitle: "About me",
    coreTechTitle: "Core technologies",
    journeyTitle: "Professional journey",
    educationTitle: "Education",
    certificationsTitle: "Certifications",
    featuredProjectsTitle: "Selected projects",
    featuredProjectsSubtitle: "A selection of work demonstrating capabilities in generative AI, data science, and software architecture.",
    projectsPageTitle: "Projects",
    latestPostsTitle: "Latest articles",
    viewAllPosts: "View all articles",
    openSourceTitle: "Open source",
    codeBadge: "Code",
    nextProject: "Next project",
    nextPost: "Next article",
    relatedPost: "Read the article about this project",
    relatedProject: "See the project",
    ariaGithubProfile: "GitHub profile",
    ariaFooterNav: "Footer navigation",
    blogTitle: "Technical notes",
    blogSubtitle: "Thoughts on AI, automation, and software engineering.",
    backToBlog: "Back to blog",
    backToProjects: "Back to projects",
    readArticle: "Read article",
    available: "Available for new projects",
    copyright: "All rights reserved.",
    footerTagline: "From the scanned page to the finished task: OCR, LLMs and AI agents working as a single system.",
    skillsSubtitle: "Technologies and tools I use to bring ideas to life",
    activityTitle: "Currently building",
    activitySubtitle: "Recent public commits across my open source repositories. Updated automatically every 6 hours.",
    activityCommitSingular: "commit",
    activityCommitPlural: "commits",
    activityViewCommit: "View commit",
    allTags: "All",
    noProjectsFound: "No projects found with tag",
    noPostsFound: "No articles found with tag",
    clearFilter: "Clear filter",
    contactTitle: "Let's talk",
    contactSubtitle: "Open to conversations about AI Agents, LLM systems, and software architecture — whether it's a role, a collaboration, or an interesting problem you'd like to explore.",
    contactEmailTitle: "Email",
    contactEmailDesc: "Best channel for detailed proposals, roles, or project briefs. I reply within a couple of working days.",
    contactEmailCta: "Send an email",
    contactEmailSubject: "Portfolio contact",
    contactLinkedinTitle: "LinkedIn",
    contactLinkedinDesc: "Quick intros, recruiter messages, or just to connect. My primary social network for professional conversations.",
    contactLinkedinCta: "Open LinkedIn",
    contactGithubTitle: "GitHub",
    contactGithubDesc: "Browse my public projects and recent activity. The portfolio itself lives here too.",
    contactGithubCta: "Open GitHub",
    contactXTitle: "X",
    contactXDesc: "Where I post technical notes and share what I'm working on in machine learning and on Kaggle. For professional inquiries, email or LinkedIn work best.",
    contactXCta: "Open X",
    notFoundTitle: "Page not found",
    notFoundDescription: "The page you're looking for doesn't exist or has been moved.",
    notFoundCta: "Back to home",
    skipToContent: "Skip to content",
    emailCopiedLabel: "Copied!",
    ariaLangToggle: "Switch language to Spanish",
    ariaThemeToDark: "Switch to dark mode",
    ariaThemeToLight: "Switch to light mode",
    ariaOpenMenu: "Open menu",
    ariaCloseMenu: "Close menu",
    ariaMainNav: "Main navigation",
    ariaMobileNav: "Mobile navigation",
    ariaCopyEmail: "Copy email",
    ariaLinkedinProfile: "LinkedIn profile",
    ariaXProfile: "X profile",
    contactEmailCopy: "Copy",
    metaDescription: "AI & Software Engineer with 27+ years of experience. I build AI solutions that read documents, understand what they say and act on it.",
    githubLanguagesTitle: "Top languages",
    githubGraphAlt: "GitHub contribution graph for the last year",
    githubGraphAltRecent: "GitHub contribution graph for the last few months",
    githubLess: "Less",
    githubMore: "More",
    errorTitle: "Something went wrong",
    errorDescription: "This page couldn't load. The site may have been updated while you had it open.",
    errorReload: "Reload page",
    caseStudy: {
      statusLabel: "Status",
      statusProduction: "In production",
      statusPrototype: "Prototype",
      statusArchived: "Archived",
      statusInDevelopment: "In development",
      roleLabel: "Role",
      timelineLabel: "Timeline",
      problemTitle: "Problem",
      solutionTitle: "Solution",
      metricsTitle: "Key figures",
      architectureTitle: "Architecture",
      techStackTitle: "Tech stack",
      lessonsLearnedTitle: "Lessons learned",
      liveDemo: "Live demo",
      viewCode: "View code",
      playVideo: "Play video",
      watchOnYouTube: "Watch on YouTube"
    }
  },
  profile: {
    name: "Nicolás Barceló Lozano",
    title: "AI & Software Engineer",
    location: "Barcelona, Spain",
    email: "nicolas.barcelo.lozano@gmail.com",
    linkedin: "https://www.linkedin.com/in/ferreret/",
    github: "https://github.com/ferreret",
    x: "https://x.com/nickpage100",
    summary: "I build AI solutions that read documents, understand what they say and act on it: extraction with vision models, text and voice agents, and the evaluation that shows whether they are reliable. Behind that are 27+ years of enterprise software, with .NET, SQL Server and document management for industry and healthcare.",
    education: [
      {
        degree: "Master’s in AI, Data Science & ML and Big Data",
        institution: "IEBS Business School",
        period: "Nov 2022 – Sept 2023"
      },
      {
        degree: "Bachelor’s Degree in Physics",
        institution: "Universitat de Barcelona",
        period: "Jun 1999"
      }
    ],
    certifications: [
      "TensorFlow Developer Certificate (2024)",
      "AZ-900 Azure Fundamentals",
      "AI-900 Azure AI Fundamentals",
      "PCEP-30-02 – Certified Entry-Level Python Programmer",
      "PCAP-31-03 – Certified Associate in Python"
    ]
  },
  experience: [
    {
      company: "Tecnomedia Sistemas",
      role: "AI & Software Engineer",
      period: "Nov 2002 – Present",
      location: "Barcelona, Spain",
      highlights: [
        "AI agents and LLM-based automations for real use cases (documents, healthcare scheduling and CRM integrations), with n8n and the OpenAI SDK.",
        "Development with coding agents (Claude Code, Gemini CLI, Antigravity) on company projects.",
        "Modernisation to .NET 10 of a document capture product in production in hospitals.",
        "Led the development of document management applications in .NET (C#, WPF, WinForms) and SQL Server.",
        "Designed digitisation, indexing, OCR/ICR and barcode workflows for industry and healthcare.",
        "Content-based text classification (NLP) for knowledge management.",
        "REST APIs and enterprise system integration with Minimal API and FastAPI, and RPA automations in C# and Python."
      ]
    },
    {
      company: "NexTReT",
      role: "Analyst Programmer",
      period: "Dec 2000 - Nov 2002",
      location: "Barcelona, Spain",
      highlights: [
        "Developed enterprise applications in VB6, SQL Server, ASP (VBScript) for insurance and consultancy clients.",
        "Built HR and payroll management solutions with PowerBuilder."
      ]
    },
    {
      company: "Datasix Sistemas",
      role: "Consultant",
      period: "Oct 1999 - Dec 2000",
      location: "Barcelona, Spain",
      highlights: [
        "Designed and implemented Business Intelligence solutions (VBA, SQL Server, multidimensional analysis).",
        "Developed Data Warehouses and Data Marts and trained users in BI tools."
      ]
    }
  ],
  skillCategories: [
    {
      category: "AI & Machine Learning",
      skills: ["AI Agents", "Tool Calling", "Vision Models", "Prompt Engineering", "LLM Evaluation", "MCP", "OpenAI SDK", "Anthropic SDK", "Gemini API", "Local LLMs", "Claude Code", "LiveKit Agents", "ElevenLabs Agents", "n8n", "scikit-learn", "XGBoost", "pandas"]
    },
    {
      category: "Software Development",
      skills: ["Python", "FastAPI", ".NET (C#, VB.NET)", "WPF", "WinForms", "TypeScript", "React", "Next.js"]
    },
    {
      category: "Documents & Data",
      skills: ["OCR/ICR", "Barcodes", "Azure Form Recognizer", "OpenCV", "PyMuPDF", "SQL Server", "SQLite"]
    },
    {
      category: "Deployment & Automation",
      skills: ["Docker", "GitHub Actions", "REST APIs", "RPA"]
    }
  ],
  heroStats: [
    { value: "27+", label: "Years in tech" },
    { value: "24+", label: "Years at Tecnomedia" },
    { value: "2023", label: "Master in AI — IEBS" }
  ],
  // Newest first: the home page shows the first three as selected projects.
  projects: [
    clinicalIntakeVerifier.en,
    docscanStudio.en,
    vetFrontDeskAgent.en,
    batchReactorReprocessClassifier.en
  ],
  blog: [
    verifyWithoutAnLlm.en,
    predictingBatchReactorReprocessing.en,
    claudioPersonalAssistant.en,
    aboutMe.en
  ]
};

const esContent: AppContent = {
  ui: {
    locale: "es-ES",
    home: "Inicio",
    projects: "Proyectos",
    blog: "Blog",
    contact: "Contáctame",
    downloadCv: "Descargar CV",
    viewProjects: "Ver proyectos",
    heroTitlePrefix: "Creo soluciones con IA que ",
    heroTitleHighlight: "leen, entienden y\u00a0actúan",
    heroTitleSuffix: "",
    experienceTitle: "Sobre mí",
    coreTechTitle: "Tecnologías principales",
    journeyTitle: "Trayectoria profesional",
    educationTitle: "Formación",
    certificationsTitle: "Certificaciones",
    featuredProjectsTitle: "Proyectos seleccionados",
    featuredProjectsSubtitle: "Una selección de trabajos que demuestran capacidades en IA generativa, ciencia de datos y arquitectura de software.",
    projectsPageTitle: "Proyectos",
    latestPostsTitle: "Últimos artículos",
    viewAllPosts: "Ver todos los artículos",
    openSourceTitle: "Código abierto",
    codeBadge: "Código",
    nextProject: "Siguiente proyecto",
    nextPost: "Siguiente artículo",
    relatedPost: "Lee el artículo sobre este proyecto",
    relatedProject: "Ver el proyecto",
    ariaGithubProfile: "Perfil de GitHub",
    ariaFooterNav: "Navegación del pie de página",
    blogTitle: "Notas técnicas",
    blogSubtitle: "Reflexiones sobre IA, automatización e ingeniería de software.",
    backToBlog: "Volver al blog",
    backToProjects: "Volver a proyectos",
    readArticle: "Leer artículo",
    available: "Disponible para nuevos proyectos",
    copyright: "Todos los derechos reservados.",
    footerTagline: "Del papel escaneado a la tarea terminada: OCR, LLMs y agentes de IA trabajando como un único sistema.",
    skillsSubtitle: "Tecnologías y herramientas que utilizo para dar vida a las ideas",
    activityTitle: "Construyendo ahora",
    activitySubtitle: "Últimos commits públicos en mis repositorios open source. Se actualiza automáticamente cada 6 horas.",
    activityCommitSingular: "commit",
    activityCommitPlural: "commits",
    activityViewCommit: "Ver commit",
    allTags: "Todos",
    noProjectsFound: "No se encontraron proyectos con la etiqueta",
    noPostsFound: "No se encontraron artículos con la etiqueta",
    clearFilter: "Limpiar filtro",
    contactTitle: "Hablemos",
    contactSubtitle: "Abierto a conversaciones sobre Agentes de IA, sistemas con LLM y arquitectura de software, ya sea una oferta, una colaboración o un problema interesante que quieras explorar.",
    contactEmailTitle: "Email",
    contactEmailDesc: "El mejor canal para propuestas detalladas, ofertas o briefs de proyecto. Respondo en un par de días laborables.",
    contactEmailCta: "Enviar un email",
    contactEmailSubject: "Contacto desde el portfolio",
    contactLinkedinTitle: "LinkedIn",
    contactLinkedinDesc: "Presentaciones rápidas, mensajes de recruiters o simplemente conectar. Mi red social principal para conversaciones profesionales.",
    contactLinkedinCta: "Abrir LinkedIn",
    contactGithubTitle: "GitHub",
    contactGithubDesc: "Explora mis proyectos públicos y actividad reciente. El propio portfolio vive aquí también.",
    contactGithubCta: "Abrir GitHub",
    contactXTitle: "X",
    contactXDesc: "Donde publico notas técnicas y comparto lo que voy haciendo en machine learning y en Kaggle. Para consultas profesionales, mejor por email o LinkedIn.",
    contactXCta: "Abrir X",
    notFoundTitle: "Página no encontrada",
    notFoundDescription: "La página que buscas no existe o ha sido movida.",
    notFoundCta: "Volver al inicio",
    skipToContent: "Saltar al contenido",
    emailCopiedLabel: "¡Copiado!",
    ariaLangToggle: "Cambiar idioma a inglés",
    ariaThemeToDark: "Cambiar a modo oscuro",
    ariaThemeToLight: "Cambiar a modo claro",
    ariaOpenMenu: "Abrir menú",
    ariaCloseMenu: "Cerrar menú",
    ariaMainNav: "Navegación principal",
    ariaMobileNav: "Navegación móvil",
    ariaCopyEmail: "Copiar email",
    ariaLinkedinProfile: "Perfil de LinkedIn",
    ariaXProfile: "Perfil de X",
    contactEmailCopy: "Copiar",
    metaDescription: "AI & Software Engineer con más de 27 años de experiencia. Creo soluciones con IA que leen documentos, entienden lo que dicen y actúan.",
    githubLanguagesTitle: "Lenguajes principales",
    githubGraphAlt: "Gráfico de contribuciones en GitHub del último año",
    githubGraphAltRecent: "Gráfico de contribuciones en GitHub de los últimos meses",
    githubLess: "Menos",
    githubMore: "Más",
    errorTitle: "Algo ha fallado",
    errorDescription: "No se ha podido cargar esta página. Puede que la web se haya actualizado mientras la tenías abierta.",
    errorReload: "Recargar la página",
    caseStudy: {
      statusLabel: "Estado",
      statusProduction: "En producción",
      statusPrototype: "Prototipo",
      statusArchived: "Archivado",
      statusInDevelopment: "En desarrollo",
      roleLabel: "Rol",
      timelineLabel: "Periodo",
      problemTitle: "Problema",
      solutionTitle: "Solución",
      metricsTitle: "En cifras",
      architectureTitle: "Arquitectura",
      techStackTitle: "Stack técnico",
      lessonsLearnedTitle: "Lecciones aprendidas",
      liveDemo: "Demo en vivo",
      viewCode: "Ver código",
      playVideo: "Reproducir vídeo",
      watchOnYouTube: "Ver en YouTube"
    }
  },
  profile: {
    name: "Nicolás Barceló Lozano",
    title: "AI & Software Engineer",
    location: "Barcelona, España",
    email: "nicolas.barcelo.lozano@gmail.com",
    linkedin: "https://www.linkedin.com/in/ferreret/",
    github: "https://github.com/ferreret",
    x: "https://x.com/nickpage100",
    summary: "Creo soluciones con IA que leen documentos, entienden lo que dicen y actúan: extracción con modelos de visión, agentes por texto y por voz, y la evaluación para saber si son fiables. Detrás hay más de 27 años de software empresarial, con .NET, SQL Server y gestión documental para industria y sanidad.",
    education: [
      {
        degree: "Máster en IA, Data Science & ML y Big Data",
        institution: "IEBS Business School",
        period: "Nov 2022 – Sept 2023"
      },
      {
        degree: "Licenciatura en Física",
        institution: "Universitat de Barcelona",
        period: "Jun 1999"
      }
    ],
    certifications: [
      "TensorFlow Developer Certificate (2024)",
      "AZ-900 Azure Fundamentals",
      "AI-900 Azure AI Fundamentals",
      "PCEP-30-02 – Certified Entry-Level Python Programmer",
      "PCAP-31-03 – Certified Associate in Python"
    ]
  },
  experience: [
    {
      company: "Tecnomedia Sistemas",
      role: "AI & Software Engineer",
      period: "Nov 2002 – Actualidad",
      location: "Barcelona, España",
      highlights: [
        "Agentes de IA y automatizaciones con modelos de lenguaje para casos reales (documentos, agenda sanitaria e integraciones con CRM), con n8n y el SDK de OpenAI.",
        "Desarrollo con agentes de programación (Claude Code, Gemini CLI, Antigravity) en los proyectos de la empresa.",
        "Modernización a .NET 10 de un producto de captura documental en producción en hospitales.",
        "Liderazgo en el desarrollo de aplicaciones de gestión documental en .NET (C#, WPF, WinForms) y SQL Server.",
        "Diseño de flujos de digitalización, indexación, OCR/ICR y lectura de códigos de barras en industria y sanidad.",
        "Clasificación de textos por su contenido (NLP) para gestión del conocimiento.",
        "APIs REST e integración de sistemas empresariales con Minimal API y FastAPI, y automatizaciones RPA con C# y Python."
      ]
    },
    {
      company: "NexTReT",
      role: "Analista programador",
      period: "Dic 2000 - Nov 2002",
      location: "Barcelona, España",
      highlights: [
        "Desarrollo de aplicaciones empresariales en VB6, SQL Server, ASP (VBScript) para clientes de seguros y consultoría.",
        "Construcción de soluciones de gestión de RRHH y nóminas con PowerBuilder."
      ]
    },
    {
      company: "Datasix Sistemas",
      role: "Consultor",
      period: "Oct 1999 - Dic 2000",
      location: "Barcelona, España",
      highlights: [
        "Diseño e implementación de soluciones de Business Intelligence (VBA, SQL Server, análisis multidimensional).",
        "Desarrollo de Data Warehouses y Data Marts y formación de usuarios en herramientas de BI."
      ]
    }
  ],
  skillCategories: [
    {
      category: "IA y Machine Learning",
      skills: ["Agentes de IA", "Tool Calling", "Modelos de visión", "Prompt Engineering", "Evaluación de LLM", "MCP", "OpenAI SDK", "Anthropic SDK", "Gemini API", "LLM en local", "Claude Code", "LiveKit Agents", "ElevenLabs Agents", "n8n", "scikit-learn", "XGBoost", "pandas"]
    },
    {
      category: "Desarrollo de Software",
      skills: ["Python", "FastAPI", ".NET (C#, VB.NET)", "WPF", "WinForms", "TypeScript", "React", "Next.js"]
    },
    {
      category: "Documentos y Datos",
      skills: ["OCR/ICR", "Códigos de barras", "Azure Form Recognizer", "OpenCV", "PyMuPDF", "SQL Server", "SQLite"]
    },
    {
      category: "Despliegue y Automatización",
      skills: ["Docker", "GitHub Actions", "REST APIs", "RPA"]
    }
  ],
  heroStats: [
    { value: "27+", label: "Años en tecnología" },
    { value: "24+", label: "Años en Tecnomedia" },
    { value: "2023", label: "Máster en IA — IEBS" }
  ],
  // Newest first: the home page shows the first three as selected projects.
  projects: [
    clinicalIntakeVerifier.es,
    docscanStudio.es,
    vetFrontDeskAgent.es,
    batchReactorReprocessClassifier.es
  ],
  blog: [
    verifyWithoutAnLlm.es,
    predictingBatchReactorReprocessing.es,
    claudioPersonalAssistant.es,
    aboutMe.es
  ]
};

export const content = {
  en: enContent,
  es: esContent
};
