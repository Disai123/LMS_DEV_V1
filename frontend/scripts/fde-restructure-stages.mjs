/**
 * Reorder FDE stages: SDLC (FE before BE), then AI, Langfuse, capstone.
 * Module assignments (2 per SDLC stage) + one AI integration assignment.
 */
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'fde', 'data', 'stages.json')
const data = JSON.parse(readFileSync(root, 'utf8'))

const ORDER = [
  'software-engineering',
  'fde-sdlc-business-requirement',
  'fde-sdlc-ui-ux-solution',
  'fde-sdlc-architecture-solution',
  'development-frontend',
  'development-backend',
  'deployment',
  'ai-engineering',
  'enterprise-ai-fde',
  'capstone-fde',
]

const bySlug = Object.fromEntries(data.stages.map((s) => [s.slug, s]))
const missing = ORDER.filter((s) => !bySlug[s])
if (missing.length) throw new Error(`Missing stages: ${missing.join(', ')}`)

data.hero = {
  ...data.hero,
  subtitle:
    'One customer support ticketing application through the full SDLC—tutored labs with clear prompts, then module assignments you extend in the same repo. AI engineering and RAG integration come after deployment; the capstone stays e-commerce.',
}
data.chips = [
  '4 Sections',
  '10 Stages',
  '40 hours',
  'One ticketing app',
  'Module assignments',
]

data.phases = [
  { label: 'Section 1 · 3 h', detail: 'Stage 1: Software engineering (Python, FastAPI, Git)' },
  {
    label: 'Section 2 · 15 h',
    detail: 'Stages 2–7: BRD, UI/UX, architecture, frontend, backend, deployment on one ticketing app',
  },
  {
    label: 'Section 3 · 13.5 h',
    detail: 'Stages 8–9: AI engineering (concept labs) + one RAG integration assignment, then Langfuse and handover',
  },
  { label: 'Section 4 · 10 h', detail: 'Stage 10: E-commerce Fullstack Agentic RAG capstone' },
]

const faqIdx = data.faq.findIndex((f) => f.question.includes('Todo'))
if (faqIdx >= 0) {
  data.faq[faqIdx] = {
    question: 'How do labs and assignments work?',
    answer:
      'From Stage 2 onward you build one ticketing app. Labs are narrow MVP slices with short AI prompts (with your tutor). Assignments are numbered task steps—no prompts—that extend the same repo using four feature modules (roles, lifecycle, cancel/delete, priority/category). Frontend is built before backend.',
  }
}

const howLong = data.faq.find((f) => f.question.includes('How long'))
if (howLong) {
  howLong.answer =
    '40 hours total: Section 1 (3h software engineering), Section 2 (15h SDLC on one ticketing app), Section 3 (13.5h AI engineering + Langfuse after deploy), Section 4 (10h e-commerce capstone).'
}

const split = data.faq.find((f) => f.question.includes('40 hours split'))
if (split) {
  split.answer =
    'Section 1: 3h. Section 2: BRD 1h, UI/UX 1h, architecture 1.5h, frontend 3h, backend 4h, deployment 3h. Section 3: AI 12h, Langfuse/handover 1.5h. Section 4: capstone 10h.'
}

const cover = data.faq.find((f) => f.question.includes('What does the roadmap cover'))
if (cover) {
  cover.answer =
    'Ten stages: software foundations, full SDLC on a retail IT ticketing system (frontend before backend), AI concepts plus one RAG integration on that app, observability and handover, then an e-commerce capstone.'
}

function setSection(slug, section) {
  const s = bySlug[slug]
  s.weeksLabel = section
  s.sectionLabel = section
}

setSection('software-engineering', 'Section 1')
;[
  'fde-sdlc-business-requirement',
  'fde-sdlc-ui-ux-solution',
  'fde-sdlc-architecture-solution',
  'development-frontend',
  'development-backend',
  'deployment',
].forEach((s) => setSection(s, 'Section 2'))
setSection('ai-engineering', 'Section 3')
setSection('enterprise-ai-fde', 'Section 3')
setSection('capstone-fde', 'Section 4')

bySlug['capstone-fde'].weeksLabel = 'Section 4'
bySlug['capstone-fde'].sectionLabel = 'Section 4'

// BRD practise
bySlug['fde-sdlc-business-requirement'].cardBlurb =
  'Discovery and BRD lab for ticketing MVP; module assignments extend roles and lifecycle.'
bySlug['fde-sdlc-business-requirement'].description =
  'Structured discovery and a one-page BRD for login, dashboard, and create ticket.'
bySlug['fde-sdlc-business-requirement'].practise = [
  { slug: 'lab-1-discovery-and-brd', type: 'lab', title: 'Lab 8: Discovery and BRD (ticketing MVP)', minutes: 12 },
  {
    slug: 'assignment-mod-roles-rbac',
    type: 'assignment',
    title: 'Assignment: Roles and RBAC in BRD',
    minutes: 4,
  },
  {
    slug: 'assignment-mod-lifecycle-status',
    type: 'assignment',
    title: 'Assignment: Lifecycle in BRD',
    minutes: 4,
  },
]

bySlug['fde-sdlc-ui-ux-solution'].practise = [
  { slug: 'lab-2-wireframe-ask-it', type: 'lab', title: 'Lab 9: UI brief (ticketing MVP)', minutes: 12 },
  { slug: 'assignment-mod-roles-rbac', type: 'assignment', title: 'Assignment: Role-specific UI', minutes: 4 },
  { slug: 'assignment-mod-cancel-soft-delete', type: 'assignment', title: 'Assignment: Cancel and delete flows', minutes: 4 },
]

bySlug['fde-sdlc-architecture-solution'].practise = [
  { slug: 'lab-3-diagram-tags-cost-and-adr', type: 'lab', title: 'Lab 10: Architecture and API contract', minutes: 18 },
  { slug: 'assignment-mod-lifecycle-status', type: 'assignment', title: 'Assignment: Status API contract', minutes: 6 },
  { slug: 'assignment-mod-priority-category', type: 'assignment', title: 'Assignment: Priority and category schema', minutes: 6 },
]

// Frontend before backend
bySlug['development-frontend'].cardBlurb =
  'Build ticketing React UI against mock API first; module assignments for priority and lifecycle.'
bySlug['development-frontend'].description =
  'Tutored lab: login, list, create against mock/stub. Assignments extend UI modules before backend implements APIs.'
bySlug['development-frontend'].practise = [
  { slug: 'lab-5-connect-rag-and-test', type: 'lab', title: 'Lab 11: Ticketing React UI (mock API)', minutes: 73 },
  { slug: 'assignment-mod-priority-category', type: 'assignment', title: 'Assignment: Priority and category UI', minutes: 27 },
  { slug: 'assignment-mod-lifecycle-status', type: 'assignment', title: 'Assignment: Status controls in UI', minutes: 26 },
]
bySlug['development-frontend'].reads = bySlug['development-frontend'].reads.filter(
  (r) => !['rag-integration', 'no-answer-and-permission-behaviour'].includes(r.slug),
)

bySlug['development-backend'].cardBlurb =
  'Implement FastAPI to match the UI contract; module assignments for RBAC and cancel/delete.'
bySlug['development-backend'].practise = [
  { slug: 'lab-4-application-skeleton', type: 'lab', title: 'Lab 12: Ticketing FastAPI (match UI)', minutes: 103 },
  { slug: 'assignment-mod-roles-rbac', type: 'assignment', title: 'Assignment: JWT and RBAC middleware', minutes: 45 },
  { slug: 'assignment-mod-cancel-soft-delete', type: 'assignment', title: 'Assignment: Cancel and soft-delete API', minutes: 44 },
]

bySlug['deployment'].practise = [
  { slug: 'lab-6-poc-hardening', type: 'lab', title: 'Lab 13: Ticketing deploy — Docker + Render POC', minutes: 40 },
  { slug: 'assignment-mod-roles-rbac', type: 'assignment', title: 'Assignment: Prod auth and CORS', minutes: 10 },
  { slug: 'lab-7a-production-deployment', type: 'lab', title: 'Lab 14: Ticketing production checklist', minutes: 14 },
  { slug: 'assignment-mod-lifecycle-status', type: 'assignment', title: 'Assignment: Status smoke in runbook', minutes: 9 },
]

// AI: labs only + one integration assignment
const ai = bySlug['ai-engineering']
ai.weeksLabel = 'Section 3'
ai.sectionLabel = 'Section 3'
const aiLabSlugs = new Set([
  'lab-compare-two-models',
  'lab-extraction-and-tool-calling',
  'lab-ingest-chunk-and-index',
  'lab-baseline-cited-rag',
  'lab-hybrid-search-reranker',
  'lab-diagnose-rag-failures',
  'lab-langgraph-human-approval',
  'lab-agentic-rag-mini-loop',
  'lab-red-team-guardrails',
  'lab-mcp-server',
])
ai.practise = ai.practise.filter((p) => aiLabSlugs.has(p.slug))
ai.practise.push({
  slug: 'assignment-rag-agent-ticketing-integration',
  type: 'assignment',
  title: 'Assignment: RAG FAQ on ticketing UI',
  minutes: 90,
})

bySlug['enterprise-ai-fde'].weeksLabel = 'Section 3'
bySlug['enterprise-ai-fde'].sectionLabel = 'Section 3'
bySlug['enterprise-ai-fde'].cardBlurb =
  'Langfuse traces on ticketing /ask; handover assignment with evidence and sponsor readout.'

data.stages = ORDER.map((slug) => bySlug[slug])

writeFileSync(root, `${JSON.stringify(data, null, 2)}\n`)
console.log('Updated', root)
console.log('Stage order:', ORDER.join(' → '))