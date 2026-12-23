import { CVContent } from '@/types';

export const cvEn: CVContent = {
  labels: {
    projects: "Personal projects",
    skills: "Skills",
    experience: "Professional experience",
    education: "Education",
    certifications: "Certifications",
    demo: "Demo",
    details: "Details",
    code: "Code",
  },
  summary: [
    "I build AI solutions that read documents, understand what they say and act on it: extraction with vision models, text and voice agents, and the evaluation that shows whether they are reliable.",
    "Behind that are 27+ years of enterprise software, with .NET, SQL Server and document management for industry and healthcare.",
  ],
  projects: [
    {
      slug: "clinical-intake-verifier",
      name: "Clinical Intake Verifier",
      subtitle: "AI-assisted intake of clinical lab requests, with human review",
      period: "Sept – Dec 2026",
      bullets: [
        "A vision model reads the form, the lab’s records (simulated) check every field, and a technician approves. When the model and the records disagree, a person decides.",
        "Measured on 200 synthetic requests: no document linked to the wrong patient, and 99.8% field precision with Gemini Flash (99.5% with a local model). Continuous integration fails if any measure drops below its floor.",
      ],
      tech: "Next.js, TypeScript, Gemini Flash, local Qwen (LM Studio), SQLite, Python, Docker, GitHub Actions",
    },
    {
      slug: "vet-front-desk-agent",
      name: "Vet Front Desk Agent",
      subtitle: "AI phone front desk for veterinary clinics",
      period: "Oct 2026",
      bullets: [
        "Answers the call by voice, works out who is calling from an old database, and books, moves or cancels appointments. Identification is done in code: until it confirms the person, the model cannot see their data.",
        "No false identifications in 174,567 simulated calls to the resolver. Model chosen among ten from four providers, using LLM-simulated callers; it costs $0.01 per call.",
      ],
      tech: "Python, tool calling, Gemini, Claude and OpenAI, LiveKit, ElevenLabs, WebRTC, SIP, pytest, Docker",
    },
    {
      slug: "docscan-studio",
      name: "DocScan Studio",
      subtitle: "Batch document capture for Linux and Windows",
      period: "Since March 2026",
      bullets: [
        "Scanning, image processing, barcodes, OCR and export, through a pipeline set up by hand or by talking to an AI. It reimplements in Python a .NET product that is in production in hospitals. 1,226 automated tests.",
      ],
      tech: "Python, PySide6, OpenCV, RapidOCR, EasyOCR, Tesseract, SQLAlchemy, Anthropic and OpenAI SDKs",
    },
    {
      slug: "batch-reactor-reprocess-classifier",
      name: "Batch Reactor Reprocess Classifier",
      subtitle: "Predicting industrial reprocessing",
      period: "Master’s thesis 2023 · demo 2026",
      bullets: [
        "Predicts, before a batch is run, which orders will end out of spec, using real anonymised data from 490 orders: 86% test accuracy and 13 business recommendations.",
      ],
      tech: "Python, XGBoost, scikit-learn, pandas, Streamlit, Docker",
    },
  ],
  skills: [
    {
      category: "LLM systems",
      items: "agents and tool calling, document extraction with vision models, prompt engineering, MCP; OpenAI, Anthropic and Gemini APIs; local models with LM Studio; n8n",
    },
    {
      category: "Evaluation",
      items: "synthetic sets with known answers, LLM-simulated users, LLM as judge, minimum scores enforced in CI",
    },
    {
      category: "Voice",
      items: "LiveKit Agents, ElevenLabs Agents, WebRTC, SIP",
    },
    {
      category: "Documents",
      items: "OCR/ICR, barcodes, Azure Form Recognizer, OpenCV, PyMuPDF",
    },
    {
      category: "Development",
      items: "Python, FastAPI, .NET (C#, VB.NET, WPF, WinForms, Minimal API), TypeScript, React, Next.js",
    },
    {
      category: "Machine learning and data",
      items: "scikit-learn, XGBoost, pandas, SQL Server, SQLite",
    },
    {
      category: "Deployment",
      items: "Docker, GitHub Actions",
    },
    {
      category: "Languages",
      items: "native Spanish and Catalan, professional English",
    },
  ],
  experience: [
    {
      company: "Tecnomedia Sistemas",
      role: "AI & Software Engineer",
      period: "Nov 2002 – Present",
      sections: [
        {
          title: "AI agents and generative AI",
          bullets: [
            "AI agents and LLM-based automations for real use cases (documents, healthcare scheduling and CRM integrations), with n8n and the OpenAI SDK.",
            "Development with coding agents (Claude Code, Gemini CLI, Antigravity) on company projects.",
          ],
        },
        {
          title: "Documents and data",
          bullets: [
            "Modernisation to .NET 10 of a document capture product in production in hospitals.",
            "Led the development of document management applications in .NET (C#, WPF, WinForms) and SQL Server.",
            "Designed digitisation, indexing, OCR/ICR and barcode workflows for industry and healthcare.",
            "Content-based text classification (NLP) for knowledge management.",
          ],
        },
        {
          title: "Integration and automation",
          bullets: [
            "REST APIs and enterprise system integration with Minimal API and FastAPI, and RPA automations in C# and Python.",
          ],
        },
      ],
    },
    {
      company: "NexTReT",
      role: "Analyst Programmer",
      period: "Dec 2000 – Nov 2002",
      sections: [
        {
          bullets: [
            "Enterprise applications in VB6, ASP and SQL Server for insurance and consultancy; HR and payroll with PowerBuilder.",
          ],
        },
      ],
    },
    {
      company: "Datasix Sistemas",
      role: "Consultant",
      period: "Oct 1999 – Dec 2000",
      sections: [
        {
          bullets: [
            "Business Intelligence: data warehouses, data marts, multidimensional analysis and user training.",
          ],
        },
      ],
    },
  ],
};
