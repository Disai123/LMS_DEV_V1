/** Capstone: E-commerce Fullstack Agentic RAG — numbered build requirements. */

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
    key: 'capstone-fde/assignment-module-1-fullstack-commerce',
    title: 'Module 1: Full-stack commerce',
    deliverable: 'Storefront + API + PostgreSQL without AI',
    steps: [
      'Create monorepo or two folders: React (Vite) client and FastAPI backend.',
      'PostgreSQL: tables for products, cart lines, orders (minimum columns for list, price, qty).',
      'FastAPI: `GET /health`, product list and detail, cart CRUD, checkout creating an order.',
      'React: product list, product detail, cart, checkout, order history pages.',
      'Wire UI loading, empty, and error states for each screen.',
      'Run full shopper journey: browse → add to cart → checkout → see order in history.',
      'Document API routes and DB schema in README before adding any LLM code.',
    ],
    acceptanceCriteria: [
      'Orders persist after refresh',
      'Cart totals match backend calculation',
      'Journey works with AI features disabled',
    ],
  }),
  capstoneTask({
    key: 'capstone-fde/assignment-module-2-multi-agent-store-assistant',
    title: 'Module 2: Multi-agent store assistant',
    deliverable: 'LangGraph shop assistant on existing APIs',
    steps: [
      'Define shopper intents: product search, cart status, order lookup.',
      'Implement a baseline single-agent calling existing store HTTP tools or DB helpers.',
      'Split into orchestrator + Product Search, Cart, and Order specialists.',
      'LangGraph: conditional routing from orchestrator to one specialist per turn.',
      'Scope tools: cart agent may not drop tables; product agent read-only catalog.',
      'Add chat UI mode **Store actions** separate from future RAG mode.',
      'Test: unauthorized cart change blocked; nonsense question gets refusal not hallucinated order.',
    ],
    acceptanceCriteria: [
      'Three specialist paths demonstrable with example prompts',
      'Permissions documented per agent',
      'Store mode does not call RAG endpoints',
    ],
  }),
  capstoneTask({
    key: 'capstone-fde/assignment-module-3-agentic-rag-product-manuals',
    title: 'Module 3: Agentic RAG (product manuals)',
    deliverable: 'ChromaDB RAG mode with citations',
    steps: [
      'Curate approved product manuals or specs (PDF/Markdown); note product id metadata.',
      'Chunk, embed, and load into **ChromaDB** with metadata for product linkage.',
      'Build agentic loop: query rewrite → retrieve → sufficiency check → answer or retry once.',
      'Return answers with **source citations**; explicit “I don’t know” when retrieval is weak.',
      'Expose `POST` endpoint for manual Q&A; **no** cart mutation in this path.',
      'React: **Product manuals** chat mode; visually distinct from store assistant.',
      'Run 10-question eval set; record citation and refusal behavior.',
    ],
    acceptanceCriteria: [
      'At least one answer shows citation text from a chunk',
      'One ambiguous question triggers refusal',
      'RAG path cannot create orders or change cart',
    ],
  }),
  capstoneTask({
    key: 'capstone-fde/assignment-module-4-deployment-and-demo',
    title: 'Module 4: Deployment and demo',
    deliverable: 'Runnable demo + smoke tests',
    steps: [
      'Docker Compose or documented scripts for API, UI, DB (and Chroma if separate).',
      'Optional: deploy POC URL; secrets only in environment.',
      'Smoke tests: one catalog call, one store-agent question, one manual RAG question.',
      'Write 5-minute **demo script**: commerce, store agent, manual RAG, known gap.',
      'List production risks: cost, latency, data freshness.',
    ],
    acceptanceCriteria: [
      'Fresh clone + README reproduces local run',
      'Smoke checklist passes on your machine',
      'Demo script matches three modes',
    ],
  }),
  capstoneTask({
    key: 'capstone-fde/assignment-submission-ecommerce',
    title: 'Submission: E-commerce capstone',
    deliverable: 'Repository link + submission package',
    steps: [
      'Push project to Git; share reviewer link.',
      'README: architecture diagram, module boundaries, how to run all three modes.',
      '`.env.example` for DB, LLM, Chroma, any deploy keys.',
      'Include **SUBMISSION.md** with module checklist (1–4) and smoke test results.',
      'Attach demo video or written walkthrough with timestamps.',
      'State 3 known limits and 3 next improvements.',
    ],
    acceptanceCriteria: [
      'All four module acceptance criteria addressed in SUBMISSION.md',
      'Reviewer can run commerce flow without AI credentials if core app is verifiable',
      'Demo shows store agent and RAG as separate modes',
    ],
  }),
]

export const CAPSTONE_ECOMMERCE_ASSIGNMENTS = Object.fromEntries(entries)