import { TUTOR_START, GLOSSARY_COMMON, troubleshootingEntry } from '../labShared'
import {
  PROMPT_TICKETING_DISCOVERY,
  PROMPT_TICKETING_BRD,
  PROMPT_TICKETING_UI_SCREENS,
  PROMPT_TICKETING_UI_FLOWS,
  PROMPT_TICKETING_ARCH_DIAGRAM,
  PROMPT_TICKETING_ARCH_CONTRACT,
  FIX_TICKETING_BRD_SECTIONS,
  FIX_TICKETING_UI_SCREENS,
  FIX_TICKETING_ARCH_ROUTES,
} from './promptTicketing'

const labBase = (extra) => ({
  track: 'ticketing',
  type: 'prompt-lab',
  beforeYouStart: TUTOR_START,
  glossary: GLOSSARY_COMMON,
  ...extra,
})

export const stageSdlcLabs = {
  'fde-sdlc-business-requirement/lab-1-discovery-questions': labBase({
    title: 'Lab 8a: Discovery questions',
    prerequisites: ['Software engineering foundations'],
    labContext:
      'Ask 10 simple questions before you write any requirements. Paste the prompt into your AI chat. Save the answer as discovery-questions.md. Do not write the BRD in this lab.',
    whatYouLearn: [
      'What a discovery question is (you are learning the problem, not building yet).',
      'How to group questions: business, people, technology, risks.',
    ],
    prompts: [
      { step: 1, label: 'Discovery', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_DISCOVERY },
    ],
    acceptanceCriteria: ['10 numbered questions', 'Each ends with ?'],
    troubleshooting: [],
  }),

  'fde-sdlc-business-requirement/lab-1-brd-mvp': labBase({
    title: 'Lab 8b: BRD MVP (login, list, create)',
    prerequisites: ['Lab 8a'],
    labContext:
      'Write BRD.md: a one-page list of what the app must do. Only sign-in, ticket list, and create ticket. Copy the AI answer into a file named BRD.md.',
    whatYouLearn: [
      'A BRD is a requirements page anyone can check later.',
      'FR-01, FR-02, FR-03 are three testable sentences.',
      'A user story starts with "As a …, I want …, so that …".',
    ],
    prompts: [
      { step: 1, label: 'BRD v0.1', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_BRD },
    ],
    acceptanceCriteria: ['FR-01..FR-03', '4+ user stories'],
    troubleshooting: [
      troubleshootingEntry('Missing section', 'Wrong headings.', 'Skipped H2.', FIX_TICKETING_BRD_SECTIONS),
    ],
  }),

  'fde-sdlc-ui-ux-solution/lab-2-ui-screens': labBase({
    title: 'Lab 9a: UI screens (MVP)',
    prerequisites: ['Lab 8b'],
    labContext:
      'Describe three screens in words and save them as UI-brief.md: Sign-in, Ticket list, Create ticket. You are not drawing pictures.',
    whatYouLearn: [
      'A screen description names the fields and the button.',
      'This lab stops at the three screens. Empty and error messages are the next lab.',
    ],
    prompts: [
      { step: 1, label: 'Three screens', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_UI_SCREENS },
    ],
    acceptanceCriteria: ['File UI-brief.md exists', 'Three screens each name a button'],
    troubleshooting: [
      troubleshootingEntry(
        'A screen is missing',
        'The brief skipped sign-in, list, or create.',
        'The answer was too short.',
        FIX_TICKETING_UI_SCREENS,
      ),
    ],
  }),

  'fde-sdlc-ui-ux-solution/lab-2-flows-states': labBase({
    title: 'Lab 9b: Flows and empty/error states',
    prerequisites: ['Lab 9a'],
    labContext:
      'Add to the same UI-brief.md: the steps a person follows, what they see when there are no tickets, and what they see if they forget the title.',
    whatYouLearn: [
      'A user flow is a numbered path through the screens.',
      'Empty state and error state are sentences the user can read on the page.',
    ],
    prompts: [
      { step: 1, label: 'Flow and states', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_UI_FLOWS },
    ],
    acceptanceCriteria: ['Numbered user flow', 'Empty-state sentence', 'Error sentence for a blank title'],
    troubleshooting: [],
  }),

  'fde-sdlc-architecture-solution/lab-3-context-adr': labBase({
    title: 'Lab 10a: Context diagram and ADR',
    prerequisites: ['Lab 9b'],
    labContext:
      'Write architecture.md with a word diagram (web pages, API, database) and ADR-001: we build the pages first. No code in this lab.',
    whatYouLearn: [
      'A context diagram names the big pieces and who talks to whom.',
      'An ADR is one decision: what you chose, why, and what that means later.',
    ],
    prompts: [
      { step: 1, label: 'Diagram and ADR-001', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_ARCH_DIAGRAM },
    ],
    acceptanceCriteria: ['Three boxes named', 'ADR-001 has Decision, Why, and Consequence'],
    troubleshooting: [],
  }),

  'fde-sdlc-architecture-solution/lab-3-api-contract': labBase({
    title: 'Lab 10b: API contract (GET/POST tickets)',
    prerequisites: ['Lab 10a'],
    labContext:
      'Add example JSON to architecture.md for /health, list tickets, and create ticket. Later labs must copy these field names: id, title, description, status.',
    whatYouLearn: [
      'A route is an address such as /tickets.',
      'JSON is the text format inside curly braces.',
      '201 means the server created something new.',
    ],
    prompts: [
      { step: 1, label: 'Three routes with examples', whereToRun: 'AI tool', prompt: PROMPT_TICKETING_ARCH_CONTRACT },
    ],
    acceptanceCriteria: ['GET /health example', 'GET /tickets example', 'POST /tickets request and response'],
    troubleshooting: [
      troubleshootingEntry(
        'No JSON to copy',
        'The contract lists names but no example text.',
        'Examples were skipped.',
        FIX_TICKETING_ARCH_ROUTES,
      ),
    ],
  }),
}