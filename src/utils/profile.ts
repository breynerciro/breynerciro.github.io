// Habilidades y títulos: los usan las secciones del inicio y la hoja de vida (/cv/).
import type { Locale } from '../i18n/locales';

export function skillGroups(locale: Locale) {
  const l10n = {
    es: { ai: ['Agentes de IA con LLM', 'Model Context Protocol (MCP)', 'Claude (API de Anthropic, Vertex AI)', 'Gemini', 'Salidas estructuradas con Zod', 'Extracción de datos de documentos'], langs: ['Español (nativo)', 'Inglés (B1)', 'Portugués (B1)'], micro: 'Microservicios', arch: ['Arquitectura de software', 'Arquitectura multitenant', 'Pruebas automatizadas'] },
    en: { ai: ['LLM-based AI agents', 'Model Context Protocol (MCP)', 'Claude (Anthropic API, Vertex AI)', 'Gemini', 'Structured outputs with Zod', 'Document data extraction'], langs: ['Spanish (native)', 'English (B1)', 'Portuguese (B1)'], micro: 'Microservices', arch: ['Software architecture', 'Multi-tenant architecture', 'Automated testing'] },
    pt: { ai: ['Agentes de IA com LLM', 'Model Context Protocol (MCP)', 'Claude (API da Anthropic, Vertex AI)', 'Gemini', 'Saídas estruturadas com Zod', 'Extração de dados de documentos'], langs: ['Espanhol (nativo)', 'Inglês (B1)', 'Português (B1)'], micro: 'Microsserviços', arch: ['Arquitetura de software', 'Arquitetura multitenant', 'Testes automatizados'] },
  }[locale];

  // Una tecnología por elemento y siglas con su nombre completo: así las encuentran los ATS.
  return [
    { titleKey: 'skills.frontend', layer: 'ui', skills: ['Vue 3', 'Pinia', 'React', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'PWA', 'Astro', 'Svelte'] },
    { titleKey: 'skills.backend', layer: 'api', skills: ['Node.js', 'Express', 'Python', 'FastAPI', 'Django', 'Go', 'REST API', 'OpenAPI', l10n.micro, 'Webhooks', 'Server-Sent Events (SSE)', 'Socket.IO', 'BullMQ', 'Supabase Edge Functions (Deno)'] },
    { titleKey: 'skills.ai', layer: 'ai', skills: [...l10n.ai, 'Ollama', 'Whisper'] },
    { titleKey: 'skills.databases', layer: 'data', skills: ['SQL', 'PostgreSQL (Row-Level Security)', 'Supabase', 'Firestore', 'BigQuery', 'MySQL', 'SQLite', 'MongoDB', 'Redis'] },
    { titleKey: 'skills.devops', layer: 'cloud', skills: ['Google Cloud Platform (GCP)', 'Cloud Run', 'Cloud Tasks', 'Firebase', 'Amazon Web Services (AWS)', 'Cloudflare Workers', 'Docker', 'Docker Compose', 'CI/CD', 'GitHub Actions', 'Linux', 'Nginx', 'Caddy', 'Cloudflare Tunnel', 'Tailscale', 'restic', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Sentry'] },
    { titleKey: 'skills.methods', skills: [...l10n.arch, 'Vitest', 'Jest', 'pytest', 'Playwright', 'Cypress', 'k6', 'JMeter', 'Git', 'GitFlow', 'Scrum', 'Code reviews'] },
    { titleKey: 'skills.languages', skills: l10n.langs },
  ];
}

export const degrees = {
  es: [
    ['Ingeniería de Sistemas y Computación', 'Universidad Nacional de Colombia', '2026'],
    ['Técnico Laboral en Sistemas Informáticos', 'POLINTEC', '2016'],
  ],
  en: [
    ['B.Eng. in Systems and Computing Engineering', 'Universidad Nacional de Colombia', '2026'],
    ['Technical Diploma in Computer Systems', 'POLINTEC', '2016'],
  ],
  pt: [
    ['Engenharia de Sistemas e Computação', 'Universidad Nacional de Colombia', '2026'],
    ['Técnico em Sistemas de Informática', 'POLINTEC', '2016'],
  ],
} satisfies Record<Locale, string[][]>;
