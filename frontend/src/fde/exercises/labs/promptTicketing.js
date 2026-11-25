import { compactPrompt } from '../labShared'

/** One short line, then Task and Output. The lab page already explains the app. */
export function ticketingPrompt(stepIntro, task, output) {
  return compactPrompt({ context: stepIntro, task, output, stop: '' })
}

export const ticketingPromptBrd = ticketingPrompt
export const ticketingPromptUi = ticketingPrompt
export const ticketingPromptArch = ticketingPrompt
export const ticketingPromptFe = ticketingPrompt
export const ticketingPromptBe = ticketingPrompt
export const ticketingPromptDeploy = ticketingPrompt

export const INTRO_TICKETING_BRD =
  'Write a short requirements document for three features only: sign in, see a list of tickets, and create a ticket.'
export const INTRO_TICKETING_UI =
  'Describe the three screens in words so a designer or developer knows what to draw.'
export const INTRO_TICKETING_ARCH =
  'Write down how the screens will talk to a future server, before you write the server.'
export const INTRO_TICKETING_FE =
  'Build the web pages first, using fake ticket data, so you can click through the app.'
export const INTRO_TICKETING_BE =
  'Build the server that stores tickets so the web pages can load real data.'
export const INTRO_TICKETING_DEPLOY =
  'Package the app so it can run the same way on another computer, then list how you would put it online.'

const BRD_H2 =
  'Overview, Functional Requirements, Non-Functional Requirements, User Stories, Conclusion'

export const PROMPT_TICKETING_DISCOVERY = ticketingPromptBrd(
  'You are talking to a store manager and an IT lead. You only ask questions. You do not write the requirements document yet.',
  `Write **10 questions** a beginner could ask before building a **store IT helpdesk** (staff report a broken printer or password issue; IT sees a queue of those reports).

Rules for the AI:
1. Use simple English. No jargon without a short meaning in parentheses.
2. Split the 10 questions into four groups with these labels: Business (3), People who use it (3), Technology (2), Risks (2).
3. Every question must end with a question mark.
4. Do **not** write a BRD, user stories, or code.`,
  `Start like this (then continue until you have 10):

**Business**
1. How many stores will use this in the first month?

**People who use it**
4. Who is allowed to create a new ticket?

Output only the numbered questions.`,
)

export const PROMPT_TICKETING_BRD = ticketingPromptBrd(
  'Turn the idea into one short document. A BRD is a requirements page: what the app must do, written so anyone can check it later.',
  `Write one markdown document. The file name must be **BRD.md**.

Use these headings exactly (each heading is a line that starts with ## ):
${BRD_H2.split(', ').map((h) => `- ## ${h}`).join('\n')}

Only these three features (explain each in one sentence under Functional Requirements):
- **FR-01** Staff can sign in with email and password.
- **FR-02** After sign-in, staff see a list of their tickets (title and status).
- **FR-03** Staff can create a ticket with a title and a short description.

Also include:
- At least **4 user stories**. A user story looks like: "As a store staff member, I want to …, so that …."
- Under Non-Functional Requirements, two plain sentences (example: the page should load in a few seconds; passwords are not shown on screen).
- Do **not** add admin screens, delete, priorities, or an AI chatbot. Those come in later assignments.`,
  `The document must contain the words FR-01, FR-02, and FR-03.
Show the full BRD.md text in the chat so the student can copy it into a file.`,
)

export const FIX_TICKETING_BRD_SECTIONS = ticketingPromptBrd(
  'The document is missing a heading. A heading is a line that starts with ##.',
  `Rewrite **BRD.md** so these five headings all exist, in this order: ${BRD_H2}.
Keep the three features FR-01, FR-02, FR-03. Fill any heading that was empty with 2–4 simple sentences. Do not add new features.`,
  '- Paste the full document again\n- Every required ## heading appears once',
)

export const PROMPT_TICKETING_UI_SCREENS = ticketingPromptUi(
  'A wireframe here means words that describe each screen (not a drawing tool). You are only listing the three screens.',
  `Create **UI-brief.md** with only these headings:
- ## Overview (3 sentences: who uses the app and the three screens)
- ## Screens

Under ## Screens, use three sub-headings:
### 1. Sign-in screen
### 2. Ticket list (home after sign-in)
### 3. Create ticket screen

For each screen write:
- What the user sees (boxes, labels, buttons) in plain words
- The main button name (example: "Sign in", "Create ticket")
- Where they go after they click it

Do not describe empty lists or error messages yet. Do not describe admin or delete.`,
  `Example start for screen 1:
### 1. Sign-in screen
- Fields: Email, Password
- Button: Sign in
- After success: open the ticket list

Then do the same for screens 2 and 3.`,
)

export const PROMPT_TICKETING_UI_FLOWS = ticketingPromptUi(
  'Add how the user moves between screens, and what they see when something is empty or wrong.',
  `Open the same **UI-brief.md** and add these headings (do not delete Screens):
- ## User flow
- ## Empty state
- ## Error state
- ## Conclusion

## User flow: numbered steps from "open the site" → sign in → see list → click Create → save → see the new ticket on the list.

## Empty state: the list has zero tickets. Write the exact sentence on the page (example: "No tickets yet") and which button they should click.

## Error state: they click Create with an empty title. Write the error sentence (example: "Please enter a title").

Do not add new screens.`,
  '- User flow has at least 5 numbered steps\n- Empty state has one sentence the user would read\n- Error state has one sentence the user would read',
)

export const FIX_TICKETING_UI_SCREENS = ticketingPromptUi(
  'One of the three screens is missing.',
  `In **UI-brief.md**, under ## Screens, make sure all three exist: Sign-in, Ticket list, Create ticket. Each must name its main button. Paste only the ## Screens section.`,
  '- Three screens\n- Each has a button name',
)

export const PROMPT_TICKETING_ARCH_DIAGRAM = ticketingPromptArch(
  'Before any code, draw the system with words and record one decision. ADR means "we chose X because Y."',
  `Create **architecture.md** with only:
- ## Context diagram
- ## ADR-001

## Context diagram (use text boxes, not a picture file):
- **Web pages** (what the staff sees in the browser)
- **API** (a small program that will answer requests later — you will build the pages first)
- **Database** (where tickets will be saved later)

Show arrows in words, for example: Web pages → API → Database.

## ADR-001
- **Decision:** We build the web pages first using fake ticket data. We build the real API in the next stage.
- **Why:** Beginners can click the screens before the server exists.
- **Consequence:** The first version of the list is not saved if you refresh, until the API exists.

Do not list URLs yet.`,
  '- Three boxes named\n- ADR-001 has Decision, Why, and Consequence',
)

export const PROMPT_TICKETING_ARCH_CONTRACT = ticketingPromptArch(
  'A contract is a written example of the messages the web page will send and the answers it will get. Copy this shape exactly so later labs match.',
  `Add these headings to **architecture.md** (keep the diagram and ADR):
- ## API contract

Explain in one sentence: a **route** is an address like /tickets. **JSON** is text in { curly braces } that carries the data.

Document exactly these three routes. For each, show Method, Address, Example request (if any), Example response:

1. **GET /health** — no body. Response example: {"status": "ok"}
2. **GET /tickets** — list. Response example: {"tickets": [{"id": 1, "title": "Printer jam", "description": "Tray 2", "status": "open"}]}
3. **POST /tickets** — create. Request example: {"title": "Printer jam", "description": "Tray 2"}. Response example: the same ticket plus "id": 1 and "status": "open". Say the success code is **201**.

Use only the fields id, title, description, status. Status for a new ticket is always the word open.`,
  '- All three routes appear\n- Each has a JSON example the student can copy\n- POST success code is 201',
)

export const FIX_TICKETING_ARCH_ROUTES = ticketingPromptArch(
  'The examples are missing, so a beginner cannot copy them.',
  `Under ## API contract, add a fenced JSON example for GET /tickets and for POST /tickets (request and response). Use fields id, title, description, status only.`,
  '- Two JSON examples the student can paste',
)

export const PROMPT_TICKETING_FE_LOGIN = ticketingPromptFe(
  'You will create a small website. Vite + React means: a starter the AI generates, then you run it in the browser. There is no real server yet.',
  `Build a **Vite + React** project the student can run with:
1. npm install
2. npm run dev
3. Open the local URL the terminal prints (usually http://localhost:5173)

Pages to build now:
- **Sign-in page only** (email, password, button "Sign in")
- When they click Sign in, do **not** call a server. If both fields are non-empty, remember "logged in" in the page and show a second page that only says **"Ticket list comes in the next lab"** and a button **Sign out**.

Also create a file **HOW-TO-RUN.md** with the three commands above in numbered steps.

Do not build the ticket list or create form yet.`,
  '- HOW-TO-RUN.md with npm install and npm run dev\n- Sign-in works with any non-empty email and password\n- Second page is only a placeholder sentence',
)

export const PROMPT_TICKETING_FE = ticketingPromptFe(
  'Add the ticket list and the create form. Still no real server: keep tickets in a list inside the page (fake data).',
  `In the same React app, after sign-in show a **ticket list** and a **create ticket** form.

Start with this fake data already on the list (so the page is not empty):
- id 1, title "Printer jam", description "Tray 2 stuck", status "open"

Create form fields (same names as architecture.md):
- Title (required)
- Description

Button **Create ticket**:
- If title is empty, show the text **Please enter a title**
- If title is filled, add the ticket to the list on screen with status **open** (you may use the next number as id)

Show each row as: title, status.

Put the API address you will use later in a file **.env.example** with one line:
VITE_API_URL=http://localhost:8000
Do not call that URL yet. Add one sentence in HOW-TO-RUN.md: "List uses fake data until the backend lab."

Do not add delete, filters, or roles.`,
  '- Fake printer ticket is visible after sign-in\n- Creating a ticket adds a row without refreshing from a server\n- Empty title shows "Please enter a title"\n- .env.example exists',
)

export const FIX_TICKETING_FE_CORS = ticketingPromptFe(
  'The list is blank or the browser shows a red error. Paste the error under this prompt.',
  `The student pasted this error:
<paste the red message here>

Explain in 5 short steps what to change. Prefer fake data in the page if the server is not built yet. Do not rewrite the whole app.`,
  '- 5 numbered steps\n- Say which file to open',
)

export const PROMPT_TICKETING_BE = ticketingPromptBe(
  'A server is a program that answers the browser. FastAPI is the Python tool. SQLite is a single file that stores rows. You do not need to know them yet — the AI writes the files; you run the commands.',
  `Create a Python **FastAPI** app in **main.py** plus **requirements.txt** (fastapi, uvicorn, pydantic).

Store tickets in a **SQLite** file named **tickets.db**, table **tickets**, columns: id, title, description, status.

Routes (must match architecture.md):
1. GET /health → {"status": "ok"}
2. GET /tickets → {"tickets": [ ... ]}
3. POST /tickets with JSON {"title","description"} → status code **201** and the new ticket with status **open**
4. If title is missing, return status **422** and a short error message.

Also write **HOW-TO-RUN-API.md** for a beginner:
1. python -m venv .venv
2. How to activate the venv on Windows PowerShell and on Mac/Linux
3. pip install -r requirements.txt
4. uvicorn main:app --reload --port 8000
5. Open http://localhost:8000/health in the browser — you should see {"status":"ok"}

Include two **curl** examples (what curl is: a command that calls the server without a web page), one for Mac/Linux and one using curl.exe on Windows, for POST /tickets and GET /tickets.

Do not add login tokens, delete, or roles yet.`,
  '- HOW-TO-RUN-API.md has Windows and Mac activate steps\n- GET /health works in the browser\n- POST creates a row and GET shows it',
)

export const FIX_TICKETING_BE_422 = ticketingPromptBe(
  'Create ticket failed with code 422. That means the JSON did not match what the server expects.',
  `Show one JSON body that works:
{"title":"Printer jam","description":"Tray 2"}

Then show the smallest change in main.py if the field names do not match title and description. Explain in plain sentences.`,
  '- One JSON example\n- Which file to edit',
)

export const PROMPT_TICKETING_BE_CORS = ticketingPromptBe(
  'The website and the server are on different ports (5173 and 8000). The browser blocks that unless the server says it is allowed. That allow-list is called CORS.',
  `In **main.py**, allow the website origin **http://localhost:5173** using FastAPI CORSMiddleware.

Then tell the student, in numbered steps:
1. Set VITE_API_URL=http://localhost:8000 in a **.env** file next to the React app (copy from .env.example).
2. Restart npm run dev.
3. Change the ticket list to **load from GET /tickets** instead of only the fake list.
4. Change Create ticket to **POST /tickets**, then refresh the list.
5. If the list is empty, create one ticket in the form and confirm it appears.

Keep the "Please enter a title" check in the browser before calling the server.`,
  '- CORS allows http://localhost:5173\n- The page list comes from the API\n- A new ticket survives a browser refresh',
)

export const PROMPT_TICKETING_DEPLOY_LOCAL = ticketingPromptDeploy(
  'Docker runs your app inside a box so another laptop can start it the same way. You will ask the AI for the files, then you run one command.',
  `Create:
- **Dockerfile** for the API (Python)
- **Dockerfile** for the web app (build the React app, then serve the built files)
- **docker-compose.yml** with two services named **api** and **web**

The web app must call the API using the service name the compose file uses (explain this in one plain sentence in **HOW-TO-DOCKER.md**).

**HOW-TO-DOCKER.md** for a beginner:
1. Install Docker Desktop and wait until it says it is running.
2. Command: docker compose up --build
3. Which URL to open in the browser
4. Check command: curl http://localhost:8000/health  (and the Windows curl.exe version)
5. How to stop: Ctrl+C, then docker compose down

Do not put passwords or API keys in any file.`,
  '- HOW-TO-DOCKER.md has install, up, URL, health check, and stop\n- docker compose up --build is written exactly',
)

export const PROMPT_TICKETING_DEPLOY_RENDER = ticketingPromptDeploy(
  'Render is a website that can run your app on the internet. This lab is a checklist you fill in — you are not required to finish a live URL if your tutor says to stop at the checklist.',
  `Write **deploy-checklist.md** with these headings:
- ## What you are deploying
- ## Commands Render should run (build and start) — write them as a beginner would type them
- ## Environment variables (names only, never secret values). Include VITE_API_URL or the API public URL name your tutor uses.
- ## Health check: open /health and expect {"status":"ok"}
- ## Smoke test (prove it works): numbered steps to create one ticket and see it on the list
- ## What not to commit: .env, tickets.db, passwords

Use short bullets. Define "environment variable" in one sentence: a setting stored outside the code so secrets are not in the files you share.`,
  '- All six headings exist\n- No real passwords in the file\n- Smoke test is numbered',
)

export const PROMPT_TICKETING_DEPLOY_PROD = ticketingPromptDeploy(
  'A pilot means a few real people try the app. Tighten the checklist so a mistake is easier to undo.',
  `Write **production-checklist.md** (new file, do not delete the POC checklist) with:
- ## Secrets: say they live only in the host dashboard, not in git. Give the **names** only (example: not the password text).
- ## CORS: the browser may only call the API from **one exact website address** (write "put the real site URL here", not a star *).
- ## Health: /health must return ok before you tell users the site is ready.
- ## Rollback (3 numbered steps): how to go back to the previous deploy if the new one breaks. Explain "rollback" in one sentence: return to the last version that worked.

Plain English. No new product features.`,
  '- Three numbered rollback steps\n- CORS is one exact address, not *\n- Secrets are names only',
)
