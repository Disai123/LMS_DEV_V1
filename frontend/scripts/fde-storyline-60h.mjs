/**
 * Storyline alignment: move prompt writing to Stage 1, local deploy vs cloud deploy,
 * six AI SDLC assignments, 60h totals. Does not rewrite lab prompt text.
 */
import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'fde', 'data', 'stages.json')
const data = JSON.parse(readFileSync(root, 'utf8'))
const by = Object.fromEntries(data.stages.map((s) => [s.slug, s]))

function take(list, slug) {
  const i = list.findIndex((x) => x.slug === slug)
  if (i < 0) return null
  return list.splice(i, 1)[0]
}

const se = by['software-engineering']
const gitRead = take(se.reads, 'git-docker-and-cloud')
se.readSections = se.readSections
  .map((sec) => ({ ...sec, slugs: sec.slugs.filter((s) => s !== 'git-docker-and-cloud') }))
  .filter((sec) => sec.slugs.length)
se.readSections.push({ heading: 'Prompt writing', slugs: ['prompt-engineering'] })

const ai = by['ai-engineering']
const promptRead = take(ai.reads, 'prompt-engineering')
ai.readSections.forEach((sec) => {
  sec.slugs = sec.slugs.filter((s) => s !== 'prompt-engineering' && s !== 'assignment-rag-agent-ticketing-integration')
})
if (promptRead) se.reads.push(promptRead)
se.practise.push({
  slug: 'lab-prompt-write-and-fix',
  type: 'lab',
  title: 'Lab: Write a prompt and fix it',
})

const dep = by.deployment
const cloudReads = ['render-poc-deployment', 'pilot-feedback-and-triage', 'wrap-up-and-assignment-brief', 'recap-poc-to-production']
  .map((slug) => take(dep.reads, slug))
  .filter(Boolean)
const cloudLabs = ['lab-6b-render-poc', 'lab-7a-production-deployment']
  .map((slug) => take(dep.practise, slug))
  .filter(Boolean)
if (gitRead) dep.reads.unshift(gitRead)
dep.name = 'Local deployment: Git and Docker'
dep.cardBlurb = 'Git and Docker on your machine. The ticketing app runs locally before any AI is added.'
dep.description = 'Commit the app and run it with Docker on your computer. Cloud hosting comes after AI, observability, and guardrails.'
dep.outcomes = [
  'Commit the ticketing app with Git',
  'Run the API and UI together with Docker on your machine',
  'Prove /health and create-ticket still work locally',
]
dep.readyWhen = 'The app runs on your machine with Docker. Nothing is on the public internet yet.'

ai.practise = ai.practise.filter((p) => p.slug !== 'assignment-rag-agent-ticketing-integration')
const aiAssignments = [
  ['assignment-ai-brd', 'Assignment: BRD for the FAQ assistant'],
  ['assignment-ai-ui', 'Assignment: Ask panel on the existing screens'],
  ['assignment-ai-architecture', 'Assignment: Architecture for POST /ask'],
  ['assignment-ai-frontend', 'Assignment: Add the ask panel to the UI'],
  ['assignment-ai-backend', 'Assignment: Add POST /ask to the API'],
  ['assignment-ai-local-deploy', 'Assignment: Local Docker still runs with /ask'],
]
for (const [slug, title] of aiAssignments) {
  ai.practise.push({ slug, type: 'assignment', title })
}
const mcp = ai.practiseSections?.find((s) => s.heading.includes('MCP'))
if (mcp) {
  mcp.heading = 'Add the assistant to your app'
  mcp.slugs = ['lab-mcp-server', ...aiAssignments.map(([slug]) => slug)]
}
ai.cardBlurb = 'Learn LLMs, RAG, and agents in labs, then add an FAQ assistant to the ticketing app you already built.'
ai.description = 'Concept labs stay independent. Assignments walk the same SDLC on the existing app: BRD, UI, architecture, frontend, backend, local Docker.'
ai.readyWhen = 'The local app still creates tickets, and POST /ask returns a cited answer.'

const obs = by['enterprise-ai-fde']
obs.cardBlurb = 'Add Langfuse traces and guardrails to the FAQ assistant on the app you already run locally.'
obs.description = 'Trace POST /ask and block the assistant from creating tickets or answering when it is not sure.'
const obsLab = obs.practise.find((p) => p.slug === 'lab-8a-observability-and-eval-evidence')
if (obsLab) obsLab.title = 'Lab: Trace POST /ask with Langfuse'
const obsAsg = obs.practise.find((p) => p.slug === 'handover-package-and-sponsor-readout')
if (obsAsg) obsAsg.title = 'Assignment: Guardrails on the FAQ assistant'

const cloud = {
  slug: 'cloud-deployment',
  name: 'Cloud deployment: Docker and Render',
  icon: 'cloud-upload',
  color: '#7a8cff',
  weeksLabel: 'Section 3',
  sectionLabel: 'Section 3',
  hours: 4,
  cardBlurb: 'Put the finished app online: Docker image plus Render, after AI and guardrails already work locally.',
  description: 'Deploy the same ticketing app, including /ask, with secrets kept on the host.',
  outcomes: [
    'Build a Docker image of the finished app',
    'Deploy it to Render',
    'Smoke-test sign-in, create ticket, and one question',
  ],
  readyWhen: 'A public URL serves the app. Sign-in, create ticket, and /ask all work.',
  reads: cloudReads,
  practise: cloudLabs,
}

const HOURS = {
  'software-engineering': 5,
  'fde-sdlc-business-requirement': 2,
  'fde-sdlc-ui-ux-solution': 2,
  'fde-sdlc-architecture-solution': 2,
  'development-frontend': 5,
  'development-backend': 6,
  deployment: 4,
  'ai-engineering': 16,
  'enterprise-ai-fde': 4,
  'cloud-deployment': 4,
  'capstone-fde': 10,
}

function scale(stage, hours) {
  stage.hours = hours
  for (const item of [...(stage.reads || []), ...(stage.practise || [])]) {
    delete item.minutes
  }
}

const order = [
  'software-engineering',
  'fde-sdlc-business-requirement',
  'fde-sdlc-ui-ux-solution',
  'fde-sdlc-architecture-solution',
  'development-frontend',
  'development-backend',
  'deployment',
  'ai-engineering',
  'enterprise-ai-fde',
  'cloud-deployment',
  'capstone-fde',
]
const stages = order.map((slug) => (slug === 'cloud-deployment' ? cloud : by[slug]))
for (const stage of stages) {
  if (stage.slug === 'software-engineering') {
    stage.sectionLabel = 'Section 1'
    stage.weeksLabel = 'Section 1'
    stage.cardBlurb = 'FDE, SDLC, Python, and how to write a prompt and fix it when the result is wrong.'
  } else if (['fde-sdlc-business-requirement', 'fde-sdlc-ui-ux-solution', 'fde-sdlc-architecture-solution', 'development-frontend', 'development-backend', 'deployment'].includes(stage.slug)) {
    stage.sectionLabel = 'Section 2'
    stage.weeksLabel = 'Section 2'
  } else if (stage.slug === 'capstone-fde') {
    stage.sectionLabel = 'Section 4'
    stage.weeksLabel = 'Section 4'
  } else {
    stage.sectionLabel = 'Section 3'
    stage.weeksLabel = 'Section 3'
  }
  scale(stage, HOURS[stage.slug])
}

data.stages = stages
data.hero.subtitle =
  'One ticketing app, in order: learn FDE, Python, and prompts; build the app through local Docker; add an FAQ assistant; add traces and guardrails; then deploy to Render. The capstone is a separate e-commerce app.'
data.chips = ['4 Sections', '11 Stages', '60 hours', 'One ticketing app', 'Module assignments']
data.phases = [
  { label: 'Section 1 · 5 h', detail: 'Stage 1: FDE, SDLC, Python, and prompt writing' },
  { label: 'Section 2 · 21 h', detail: 'Stages 2–7: Build the ticketing app through local Git and Docker' },
  { label: 'Section 3 · 24 h', detail: 'Stages 8–10: Add the FAQ assistant, guardrails, then Render' },
  { label: 'Section 4 · 10 h', detail: 'Stage 11: E-commerce capstone' },
]
const faq = Object.fromEntries(data.faq.map((f) => [f.question, f]))
faq['How long does this roadmap take?'].answer =
  '60 hours: Stage 1 foundations and prompts (5h), the ticketing app through local Docker (21h), AI plus guardrails plus Render (24h), and the e-commerce capstone (10h).'
faq['What does the roadmap cover?'].answer =
  'Eleven stages on one story. You learn FDE, Python, and prompts, build a ticketing app locally, add an FAQ assistant with the same SDLC steps, add traces and guardrails, deploy that app, then complete an e-commerce capstone.'
const split = faq['How are the 40 hours split?'] || faq['How are the 60 hours split?']
if (split) {
  split.question = 'How are the 60 hours split?'
  split.answer =
    'Stage 1 is 5h. BRD 2h, UI 2h, architecture 2h, frontend 5h, backend 6h, local Git and Docker 4h. AI engineering 16h, observability and guardrails 4h, Render 4h. Capstone 10h.'
}
const cap = faq['What is the capstone in Section 3?'] || faq['What is the capstone?']
if (cap) {
  cap.question = 'What is the capstone?'
  cap.answer =
    'The last 10 hours are a separate e-commerce application: full-stack shop, multi-agent assistant, product-manual RAG, and a demo. It is not the ticketing app.'
}

writeFileSync(root, `${JSON.stringify(data, null, 2)}\n`)
const total = data.stages.reduce((a, s) => a + s.hours, 0)
console.log('stages', data.stages.map((s) => `${s.slug} ${s.hours}h`).join('\n'))
console.log('total', total)
