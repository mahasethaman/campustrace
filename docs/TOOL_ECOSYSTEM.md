# CampusTrace - Tool Ecosystem

## 1. Guiding Principles

- Prefer free tools and services.
- Prefer open standards and portable technologies.
- Avoid vendor lock-in where practical.
- Choose tools based on actual project needs.
- Do not install unnecessary tools.
- Review free-tier limits before relying on a service.

## 2. Development Environment

| Tool | Purpose |
|---|---|
| VS Code | Main code editor |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Desktop | Visual Git interface |
| Node.js LTS | JavaScript runtime |
| npm | Package management |

## 3. AI Development Tools

| Tool | Intended use |
|---|---|
| Google Antigravity | Primary agentic development environment |
| Claude | Architecture, reasoning, reviews and debugging |
| Gemini | Research, explanations and multimodal second opinions |
| OpenCode | Alternative coding agent |
| ChatGPT | Planning, engineering guidance and problem solving |

Use a hybrid ecosystem rather than depending on a single AI model.

## 4. Frontend

| Technology | Purpose |
|---|---|
| React | UI framework |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Styling |
| shadcn/ui | Reusable accessible UI primitives |
| React Router | Client-side navigation and route layout |
| Lucide React | Vector iconography |
| Zod | Runtime validation |

## 5. Backend and Database

| Technology | Purpose |
|---|---|
| Supabase | Backend platform |
| PostgreSQL | Relational database |
| Supabase Auth | Authentication |
| Supabase Storage | Private file storage |
| Supabase Edge Functions | Server-side processing |

## 6. AI Integration

Use a provider-independent service layer hosted server-side (credentials must never be exposed to the browser).

Potential providers (selection pending compatibility and free-tier verification):

- Gemini API
- Anthropic API
- OpenAI API
- OpenRouter

The chosen provider must be evaluated for:

- Free-tier availability.
- Usage limits.
- Model capabilities.
- Structured output support.
- Image support (and whether direct PDF input is natively supported, without assuming PDF support prior to verification).
- Data retention and privacy policies.
- Pricing after free allowances.

Never assume that free inference means unlimited usage or unrestricted commercial use.

## 7. File and QR Processing

MVP uses browser-side QR decoding and browser-compatible PDF processing, paired with compatible server-side AI/document processing where necessary.

Candidate browser-side libraries (subject to compatibility testing):

- **PDF.js** (browser-side PDF text extraction for text-based PDFs and client-side page rendering into images when visual/multimodal inspection is needed).
- **jsQR** (or another suitable browser-side QR decoder) for detecting and decoding QR codes from uploaded images and screenshots in the browser.

Runtime and architecture constraints:

- **PyMuPDF is not part of the standard Supabase Deno Edge Function runtime** and cannot be used directly inside Deno Edge Functions.
- **Do not introduce a separate Python backend into the MVP** just to run Python document libraries.
- Browser-decoded QR destination URLs and browser-extracted text are untrusted inputs and must still undergo server-side validation before fetching or persistence.
- Provider-native multimodal capabilities for image (and, only if verified, PDF) understanding remain subject to compatibility testing before final selection.

## 8. Hosting and Deployment

Potential services:

- Cloudflare Pages.
- Vercel.
- Supabase hosting-related services.

Choose based on deployment needs, supported features, free-tier restrictions, and project compatibility.

## 9. Testing and Quality

Potential tools:

- Vitest for unit tests.
- Playwright for end-to-end testing.
- Bruno or Postman for API testing.
- GitHub Actions for continuous integration.

## 10. Design

Potential tools:

- Figma for interface design.
- Google Stitch for UI exploration.
- Excalidraw for architecture diagrams.
- Penpot as an open-source design alternative.

## 11. Tool Selection Policy

Do not adopt every tool listed here.

Introduce a tool only when a specific requirement justifies it.

Before selecting a service, compare:

1. Cost.
2. Free-tier restrictions.
3. Technical capabilities.
4. Privacy.
5. Ease of integration.
6. Long-term portability.

## 12. Current Status

This is a shortlist of candidate tools.

Pending selections (do not assume finalized, select paid services, or claim free-tier availability until compatibility and current limits are verified):

- AI provider selection (and verification of any server-side document/PDF support).
- Email delivery provider (recommended to implement email reminders before adding web push notifications).
- Reminder scheduling implementation.
- Hosting platform.
- Final PDF and QR library selection (for example, `PDF.js` and `jsQR`) after compatibility testing.

All final choices must comply with the approved free-tier-first, no-separate-Python-backend MVP architecture.