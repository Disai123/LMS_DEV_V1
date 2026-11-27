/** Capstone: MCP full-stack trip planner — numbered requirements from architecture diagram. */

function capstoneTask({ key, title, deliverable, steps, acceptanceCriteria }) {
  return [
    key,
    {
      track: 'capstone',
      type: 'assignment-task',
      taskOnly: true,
      title,
      deliverable,
      steps,
      acceptanceCriteria,
    },
  ]
}

const entries = [
  capstoneTask({
    key: 'capstone-trip-planner/assignment-phase-frontend',
    title: 'Phase 1: React + Vite frontend',
    deliverable: 'Working UI screens wired for navigation',
    steps: [
      'Create a Vite + React app with routes: landing (`/`), map view (`/map`).',
      'Landing: one text field for **source city**; on submit, store source in app state (Context or equivalent) and navigate to `/map`.',
      'Map view: embed **React-Leaflet** map; show destination area after user picks a place (marker or search result).',
      'Search panel: text input that will call `agentApi.searchPlaces()` later; show result list with lat/lon.',
      'Side panel: render agent **Markdown** response (use a markdown component); show loading and error states.',
      'Actions strip: **Flights** and **Hotels** buttons that trigger the agent with clear user intent strings.',
    ],
    acceptanceCriteria: [
      'Source city persists after leaving landing page',
      'Map renders and accepts at least one marker',
      'Side panel shows placeholder or live markdown',
      'Flights/Hotels buttons send a distinct message to the invoke flow',
    ],
  }),
  capstoneTask({
    key: 'capstone-trip-planner/assignment-phase-api-client',
    title: 'Phase 2: API client (`src/lib/api.js`)',
    deliverable: 'api.js with invoke and search helpers',
    steps: [
      'Add `agentApi.invoke(payload)` → `POST /api/agent/invoke` with JSON body (message, source, destination, current_place as needed).',
      'Add `agentApi.searchPlaces(query)` → `POST /api/search` with JSON body `{ query }`.',
      'Wire **marker click** on the map to call `invoke` with the place name as `current_place`.',
      'Wire **search panel** submit to call `searchPlaces` and plot or list results.',
      'Handle HTTP errors: show user-visible message in the side panel, not a silent failure.',
    ],
    acceptanceCriteria: [
      'Both methods use the same API base URL (env-driven)',
      'Network failures surface in the UI',
      'Marker click and search each trigger the correct endpoint',
    ],
  }),
  capstoneTask({
    key: 'capstone-trip-planner/assignment-phase-backend-agent',
    title: 'Phase 3: FastAPI + LangGraph agent',
    deliverable: 'Backend on port 8000 with agent graph',
    steps: [
      'Create FastAPI `main.py` with CORS for the Vite dev origin.',
      'Implement `POST /api/agent/invoke` — build initial **TripState** (`messages`, `source`, `dest`, `current_place`) and run the compiled graph.',
      'Implement `POST /api/search` — call search implementation (may delegate to MCP or shared helper).',
      'Define **TripState** typed state for LangGraph.',
      'Add **agent_node**: LLM with bound tools; decides next step.',
      'Add conditional edge: if tool calls needed → **tool_node** (`ToolNode.ainvoke`); else → **END**.',
      'Loop **tool_node** → **agent_node** until the model finishes.',
      'Return final assistant message (and optional structured widgets) as JSON for the frontend.',
    ],
    acceptanceCriteria: [
      '`POST /api/agent/invoke` returns 200 with a message field for a simple prompt',
      'Graph runs without error when no tools are required',
      'At least one tool call path executes when weather or place info is requested',
    ],
  }),
  capstoneTask({
    key: 'capstone-trip-planner/assignment-phase-mcp-tools',
    title: 'Phase 4: MCP server (FastMCP, stdio)',
    deliverable: 'MCP tools callable from the agent',
    steps: [
      'Create `mcp_server.py` using **FastMCP** with **stdio** transport.',
      'Implement tool **search_places** — query **Nominatim** (OSM); return normalized place list.',
      'Implement tool **get_weather** — geocode place, call **Open-Meteo**; return current/forecast summary.',
      'Implement tool **get_flight_status** — resolve IATA from cities where possible; call **AviationStack** (API key in env).',
      'Implement tool **search_hotels** — filter **travel_sample.csv** (or equivalent) by destination city; return top matches.',
      'In the agent, load MCP tools via **stdio_client**, `load_mcp_tools`, and `bind_tools` on the LLM.',
      'Document required env vars in `.env.example` (no secrets in Git).',
    ],
    acceptanceCriteria: [
      'All four tools registered on the MCP server',
      'Agent can invoke at least search_places and get_weather in one session',
      'External API failures return structured error text, not a crash',
    ],
  }),
  capstoneTask({
    key: 'capstone-trip-planner/assignment-phase-integration',
    title: 'Phase 5: End-to-end flows',
    deliverable: 'Recorded demo paths (notes or short video)',
    steps: [
      'Flow A: Enter source on landing → open map → search destination → select place → see side-panel AI text.',
      'Flow B: Click map marker → invoke agent → markdown includes weather or place context when tools run.',
      'Flow C: Tap **Flights** → agent uses flight tool or explains limits; show results in UI.',
      'Flow D: Tap **Hotels** → hotel list from CSV tool; at least three rows for a test city.',
      'Verify empty search, bad city name, and missing API key each show a clear message.',
      'Add README section **How to run** (frontend, backend, MCP, env).',
    ],
    acceptanceCriteria: [
      'Flows A and B work on localhost',
      'At least one of Flow C or D shows real tool output',
      'README steps reproduce setup on a clean machine',
    ],
  }),
  capstoneTask({
    key: 'capstone-trip-planner/assignment-submission',
    title: 'Submission: MCP trip planner',
    deliverable: 'Repository link + submission package',
    steps: [
      'Push the full project to a **Git** repo (GitHub/GitLab); share the link with reviewers.',
      'Include **README**: problem, stack, architecture (link or embed diagram), setup, env vars.',
      'Include **`.env.example`** listing every secret (LLM, AviationStack, etc.).',
      'Attach **architecture screenshot** or reference `/fde/trip_planner_multi_agent_architecture.svg` and note your mapping to folders.',
      'Provide **5-minute demo script**: source city, search, marker click, flights or hotels, one failure case.',
      'List **known gaps** (3 bullets) and **next sprint** (3 bullets).',
    ],
    acceptanceCriteria: [
      'Reviewer can clone, configure env, and run frontend + backend',
      'Submission checklist items are findable in the repo root or SUBMISSION.md',
      'Demo script matches what the app actually does',
    ],
  }),
]

export const CAPSTONE_TRIP_ASSIGNMENTS = Object.fromEntries(entries)