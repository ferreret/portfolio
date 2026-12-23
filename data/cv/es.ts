import { CVContent } from '@/types';

export const cvEs: CVContent = {
  labels: {
    projects: "Proyectos propios",
    skills: "Habilidades",
    experience: "Experiencia profesional",
    education: "Educación",
    certifications: "Certificaciones",
    demo: "Demo",
    details: "Ficha",
    code: "Código",
  },
  summary: [
    "Creo soluciones con IA que leen documentos, entienden lo que dicen y actúan: extracción con modelos de visión, agentes por texto y por voz, y la evaluación para saber si son fiables.",
    "Detrás hay más de 27 años de software empresarial, con .NET, SQL Server y gestión documental para industria y sanidad.",
  ],
  projects: [
    {
      slug: "clinical-intake-verifier",
      name: "Clinical Intake Verifier",
      subtitle: "Entrada de peticiones clínicas con IA y revisión humana",
      period: "Sept – Dic 2026",
      bullets: [
        "Un modelo de visión lee el volante, los registros del laboratorio (simulados) contrastan cada campo y un técnico aprueba. Cuando el modelo y los registros discrepan, decide una persona.",
        "Medido con 200 peticiones sintéticas: ningún documento asignado al paciente equivocado y un 99,8 % de precisión por campo con Gemini Flash (99,5 % con un modelo local). La integración continua falla si alguna medida baja de su mínimo.",
      ],
      tech: "Next.js, TypeScript, Gemini Flash, Qwen en local (LM Studio), SQLite, Python, Docker, GitHub Actions",
    },
    {
      slug: "vet-front-desk-agent",
      name: "Vet Front Desk Agent",
      subtitle: "Centralita telefónica con IA para clínicas veterinarias",
      period: "Oct 2026",
      bullets: [
        "Atiende la llamada por voz, averigua quién llama en una base de datos antigua y reserva, cambia o anula citas. La identificación va en código: hasta que no confirma a la persona, el modelo no puede ver sus datos.",
        "Ninguna identificación falsa en 174.567 llamadas simuladas al resolutor. Modelo elegido entre diez de cuatro proveedores, con clientes simulados por un LLM; cuesta 0,01 $ por llamada.",
      ],
      tech: "Python, tool calling, Gemini, Claude y OpenAI, LiveKit, ElevenLabs, WebRTC, SIP, pytest, Docker",
    },
    {
      slug: "docscan-studio",
      name: "DocScan Studio",
      subtitle: "Captura masiva de documentos para Linux y Windows",
      period: "Desde marzo de 2026",
      bullets: [
        "Escaneo, tratamiento de imagen, códigos de barras, OCR y exportación, con un flujo que se configura a mano o conversando con una IA. Reimplementa en Python un producto .NET que está en producción en hospitales. 1.226 tests automáticos.",
      ],
      tech: "Python, PySide6, OpenCV, RapidOCR, EasyOCR, Tesseract, SQLAlchemy, SDK de Anthropic y de OpenAI",
    },
    {
      slug: "batch-reactor-reprocess-classifier",
      name: "Batch Reactor Reprocess Classifier",
      subtitle: "Predicción de reprocesados industriales",
      period: "TFM 2023 · demo 2026",
      bullets: [
        "Predice antes de fabricar qué órdenes saldrán fuera de especificación, con datos reales anonimizados de 490 órdenes: 86 % de acierto en test y 13 recomendaciones de negocio.",
      ],
      tech: "Python, XGBoost, scikit-learn, pandas, Streamlit, Docker",
    },
  ],
  skills: [
    {
      category: "IA con LLM",
      items: "agentes y tool calling, extracción de documentos con modelos de visión, prompt engineering, MCP; APIs de OpenAI, Anthropic y Gemini; modelos locales con LM Studio; n8n",
    },
    {
      category: "Evaluación",
      items: "conjuntos sintéticos con respuesta conocida, clientes simulados con LLM, LLM como juez, mínimos en integración continua",
    },
    {
      category: "Voz",
      items: "LiveKit Agents, ElevenLabs Agents, WebRTC, SIP",
    },
    {
      category: "Documentos",
      items: "OCR/ICR, códigos de barras, Azure Form Recognizer, OpenCV, PyMuPDF",
    },
    {
      category: "Desarrollo",
      items: "Python, FastAPI, .NET (C#, VB.NET, WPF, WinForms, Minimal API), TypeScript, React, Next.js",
    },
    {
      category: "Machine learning y datos",
      items: "scikit-learn, XGBoost, pandas, SQL Server, SQLite",
    },
    {
      category: "Despliegue",
      items: "Docker, GitHub Actions",
    },
    {
      category: "Idiomas",
      items: "español y catalán nativos, inglés profesional",
    },
  ],
  experience: [
    {
      company: "Tecnomedia Sistemas",
      role: "AI & Software Engineer",
      period: "Nov 2002 – Actualidad",
      sections: [
        {
          title: "Agentes de IA e IA generativa",
          bullets: [
            "Agentes de IA y automatizaciones con modelos de lenguaje para casos reales (documentos, agenda sanitaria e integraciones con CRM), con n8n y el SDK de OpenAI.",
            "Desarrollo con agentes de programación (Claude Code, Gemini CLI, Antigravity) en los proyectos de la empresa.",
          ],
        },
        {
          title: "Documentos y datos",
          bullets: [
            "Modernización a .NET 10 de un producto de captura documental en producción en hospitales.",
            "Liderazgo en el desarrollo de aplicaciones de gestión documental en .NET (C#, WPF, WinForms) y SQL Server.",
            "Diseño de flujos de digitalización, indexación, OCR/ICR y lectura de códigos de barras en industria y sanidad.",
            "Clasificación de textos por su contenido (NLP) para gestión del conocimiento.",
          ],
        },
        {
          title: "Integración y automatización",
          bullets: [
            "APIs REST e integración de sistemas empresariales con Minimal API y FastAPI, y automatizaciones RPA con C# y Python.",
          ],
        },
      ],
    },
    {
      company: "NexTReT",
      role: "Analista programador",
      period: "Dic 2000 – Nov 2002",
      sections: [
        {
          bullets: [
            "Aplicaciones empresariales en VB6, ASP y SQL Server para seguros y consultoría; RRHH y nóminas con PowerBuilder.",
          ],
        },
      ],
    },
    {
      company: "Datasix Sistemas",
      role: "Consultor",
      period: "Oct 1999 – Dic 2000",
      sections: [
        {
          bullets: [
            "Business Intelligence: data warehouses, data marts, análisis multidimensional y formación de usuarios.",
          ],
        },
      ],
    },
  ],
};
