Build a minimal Next.js application that demonstrates frontend ownership and a simple supporting backend API. The goal is to evaluate your ability to implement a React/Next.js UI, a lightweight Node.js API route, client-side filtering, basic multilingual behavior, and clean state management.

Requirements (complete within ~30 minutes):

  Create a minimal Next.js app that can run locally with npm run dev.

  Implement a Next.js page at /docs that:

    *   Fetches a list of documentation entries from a local API route (/api/docs).
    *   Renders a responsive list of document cards showing title, language, and a short excerpt.
    *   Provides a client-side search box to filter documents by title or body text using instant, case-insensitive filtering.
    *   Provides a language selector, for example "all" / "en" / "es", that filters the list by language.
    *   Shows the currently selected language or locale in the UI to demonstrate basic region/language awareness.
    *   Handles loading, empty, and error states clearly.
    *   Uses React hooks and keeps the UI accessible, readable, and responsive.

  Implement one API route in Next.js (pages/api or app/api depending on the Next.js version you choose):

    *   GET /api/docs

        *   Returns a JSON array of at least 6 sample documents, with a mix of English and Spanish entries.
        *   Each document should include: id, title, language, body.
        *   Handles unsupported HTTP methods appropriately.

Optional improvement if time allows:

  Add a "Summarize" button for each document.

    *   The summary can be generated client-side or through a local API route.
    *   It should return a simple deterministic summary, such as the first 2 sentences or the first 200 characters.
    *   No external paid AI services should be used.

Evaluation points (what this checks):

  Ability to create and organize a minimal Next.js project without a provided skeleton.
  React / Next.js page routing and client-side data fetching.
  State management with hooks, including search, language selection, loading, empty, and error states.
  Building a lightweight Node.js API route.
  Clean integration between frontend and backend.
  UI responsiveness, accessibility, and usability.
  Thoughtful error handling and clean, maintainable code.
  Understanding of multilingual or region-aware filtering.
  Senior-level prioritization, communication, and trade-off decisions under time constraints.

Deliverables (what to run in a live environment):

  A minimal Next.js project that can be started with npm run dev.
  The /docs page and /api/docs route working locally.
  No external paid services required.

Technologies relevant to the challenge:

  JavaScript (ES2020+) or TypeScript
  React
  Next.js
  Next.js API routes
  Node.js server-side code within Next.js
  Fetch API client-side
  Optional: simple CSS, CSS modules, Tailwind, or inline styles