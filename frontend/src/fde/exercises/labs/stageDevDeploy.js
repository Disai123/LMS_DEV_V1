import { GLOSSARY_COMMON, GLOSSARY_DOCKER, TUTOR_START, troubleshootingEntry } from '../labShared'
import {
  PROMPT_TICKETING_FE_LOGIN,
  PROMPT_TICKETING_FE,
  PROMPT_TICKETING_BE,
  PROMPT_TICKETING_BE_CORS,
  PROMPT_TICKETING_DEPLOY_LOCAL,
  PROMPT_TICKETING_DEPLOY_RENDER,
  PROMPT_TICKETING_DEPLOY_PROD,
  FIX_TICKETING_FE_CORS,
  FIX_TICKETING_BE_422,
} from './promptTicketing'

const labBase = (extra) => ({
  track: 'ticketing',
  type: 'prompt-lab',
  beforeYouStart: TUTOR_START,
  glossary: GLOSSARY_COMMON,
  ...extra,
})

export const stageDevDeployLabs = {
  'development-frontend/lab-5-react-shell': labBase({
    title: 'Lab 11a: Website sign-in (no server yet)',
    prerequisites: ['Lab 10b'],
    labContext:
      'Create the website and a sign-in page only. Any email and password that are not blank count as signed in. Follow HOW-TO-RUN.md with your tutor: npm install, then npm run dev.',
    whatYouLearn: [
      'npm install downloads the tools. npm run dev opens the site in your browser.',
      'There is no server yet. Sign-in is only remembered in the page.',
    ],
    prompts: [
      { step: 1, label: 'Sign-in page and how to run it', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_FE_LOGIN },
    ],
    acceptanceCriteria: [
      'HOW-TO-RUN.md lists npm install and npm run dev',
      'Sign-in with a non-empty email and password shows the placeholder page',
    ],
    troubleshooting: [],
  }),

  'development-frontend/lab-5-mock-list-create': labBase({
    title: 'Lab 11b: Ticket list and create (fake data)',
    prerequisites: ['Lab 11a'],
    labContext:
      'After sign-in, show a ticket list that starts with one fake ticket (Printer jam). The Create button adds a row on the page. Data is not saved on a server yet â€” that is the next stage.',
    whatYouLearn: [
      'Fake data means the tickets live in the browser until you refresh (they may disappear â€” that is expected until Lab 12).',
      'Field names must be title, description, and status, matching architecture.md.',
    ],
    prompts: [
      { step: 1, label: 'List and create form', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_FE },
    ],
    acceptanceCriteria: [
      'Printer jam is visible after sign-in',
      'A new ticket appears on the list',
      'Blank title shows "Please enter a title"',
    ],
    troubleshooting: [
      troubleshootingEntry(
        'The list is blank or the page shows a red error',
        'The page tried to call a server that is not running, or the fake list was not added.',
        'Code calls localhost:8000 too early.',
        FIX_TICKETING_FE_CORS,
      ),
    ],
  }),

  'development-backend/lab-4-fastapi-core': labBase({
    title: 'Lab 12a: Server that stores tickets',
    prerequisites: ['Lab 11b'],
    labContext:
      'Build the Python server. Open http://localhost:8000/health in the browser and look for {"status":"ok"}. Then create a ticket with curl (your tutor will show the first command). The website is not connected yet.',
    whatYouLearn: [
      'The server answers addresses like /health and /tickets.',
      'SQLite is one file (tickets.db) that keeps the rows.',
      '201 means "created". 422 means "the JSON was wrong".',
    ],
    prompts: [
      { step: 1, label: 'Server, run steps, and curl', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_BE },
    ],
    acceptanceCriteria: [
      'HOW-TO-RUN-API.md has Windows and Mac steps',
      '/health shows ok in the browser',
      'A ticket created with curl shows up on GET /tickets',
    ],
    troubleshooting: [
      troubleshootingEntry(
        'Create returns 422',
        'The JSON field names do not match title and description.',
        'The body was empty or used the wrong names.',
        FIX_TICKETING_BE_422,
      ),
    ],
  }),

  'development-backend/lab-4-cors-and-smoke': labBase({
    title: 'Lab 12b: Connect the website to the server',
    prerequisites: ['Lab 12a'],
    labContext:
      'The site is on port 5173 and the server is on port 8000. Tell the server to allow the site (CORS), then load and create tickets from the page. After a refresh, the ticket should still be there.',
    whatYouLearn: [
      'CORS is the server saying "this website is allowed to call me".',
      'VITE_API_URL is the server address, stored in a .env file, not typed in many places.',
    ],
    prompts: [
      { step: 1, label: 'Allow the website and use the real list', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_BE_CORS },
    ],
    acceptanceCriteria: [
      'The list loads from the server',
      'A ticket you create is still there after refresh',
    ],
    troubleshooting: [],
  }),

  'deployment/lab-6-docker-compose': {
    track: 'ticketing',
    type: 'prompt-lab',
    title: 'Lab 13a: Run API and website with Docker',
    prerequisites: ['Lab 12b'],
    beforeYouStart: TUTOR_START,
    glossary: [...GLOSSARY_COMMON, ...GLOSSARY_DOCKER],
    labContext:
      'Docker Desktop must say it is running. Ask the AI for the files, then follow HOW-TO-DOCKER.md: docker compose up --build. Open the URL it gives you. Check /health.',
    whatYouLearn: [
      'Docker runs the app in a box so the steps are the same on another computer.',
      'compose up starts both the server and the website together.',
    ],
    prompts: [
      { step: 1, label: 'Docker files and how to start', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_DEPLOY_LOCAL },
    ],
    acceptanceCriteria: ['HOW-TO-DOCKER.md exists', 'docker compose up --build is written in that file', '/health returns ok'],
    troubleshooting: [
      troubleshootingEntry(
        'Docker will not start',
        'Docker Desktop is not running.',
        'The engine is stopped.',
        'Open Docker Desktop and wait until it says running. Then run: docker run hello-world. If that prints a hello message, try docker compose up --build again.',
      ),
    ],
  },

  'cloud-deployment/lab-6b-render-poc': {
    track: 'ticketing',
    type: 'prompt-lab',
    title: 'Lab 13b: Checklist to put the app online',
    prerequisites: ['Lab 13a'],
    beforeYouStart: TUTOR_START,
    glossary: GLOSSARY_COMMON,
    labContext:
      'Write deploy-checklist.md. This is a list of steps and setting names. Do not type real passwords into the file.',
    whatYouLearn: [
      'An environment variable is a setting kept outside the code.',
      'A smoke test is a short check: create one ticket and see it on the list.',
    ],
    prompts: [
      { step: 1, label: 'Deploy checklist', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_DEPLOY_RENDER },
    ],
    acceptanceCriteria: ['Six headings from the prompt are in the file', 'No real passwords', 'Smoke test is numbered'],
    troubleshooting: [],
  },

  'cloud-deployment/lab-7a-production-deployment': labBase({
    title: 'Lab 14: Safer checklist for a real pilot',
    prerequisites: ['Lab 13b'],
    labContext:
      'Write production-checklist.md. Secrets stay in the host dashboard. The browser may call the API from one exact website address. Write 3 steps to go back if a deploy breaks.',
    whatYouLearn: [
      'Rollback means returning to the last version that worked.',
      'A star (*) in CORS is too open for a pilot.',
    ],
    prompts: [
      { step: 1, label: 'Production checklist', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_DEPLOY_PROD },
    ],
    acceptanceCriteria: ['Three rollback steps', 'CORS is one exact address', 'Secret values are not in the file'],
    troubleshooting: [],
  }),

  'enterprise-ai-fde/lab-8a-observability-and-eval-evidence': {
    track: 'ticketing',
    type: 'prompt-lab',
    title: 'Lab 15: See what the FAQ helper did (Langfuse)',
    prerequisites: ['RAG integration assignment'],
    beforeYouStart: TUTOR_START,
    glossary: [
      ...GLOSSARY_COMMON,
      { term: 'Langfuse', meaning: 'A website that shows a timeline of what your AI call did.' },
      { term: 'Span', meaning: 'One named step on that timeline, such as "search documents".' },
    ],
    labContext:
      'After the FAQ helper exists, write a short plan (not the whole program) for recording three steps of POST /ask: search, write the answer, and total time. Never paste secret keys into the document.',
    whatYouLearn: [
      'A trace is the story of one question the user asked.',
      'You list setting names (LANGFUSE_PUBLIC_KEY) but not the secret values.',
    ],
    prompts: [
      {
        step: 1,
        label: 'Tracing plan in plain words',
        whereToRun: 'AI tool',
        prompt: `## The app
Staff can ask an FAQ helper. POST /ask is the address that returns an answer.

## What you are doing
Write tracing-plan.md for a beginner. Langfuse is a dashboard that shows a timeline. A span is one step on that timeline.

## Task
Include these headings:
- ## What we record (three spans: search_docs, write_answer, total_ms â€” explain each in one sentence)
- ## Settings (list the environment variable NAMES only, never values)
- ## How you know it worked (open the Langfuse site and find one question you asked)
- ## Flush (one sentence: send the timeline before the program exits)

## Output
- Four headings
- No secret values
- No paste of the whole application`,
      },
    ],
    acceptanceCriteria: ['Three span names explained', 'Setting names only', 'Flush is mentioned'],
    troubleshooting: [],
  },
}
