# CampusTrace - Current AI Context

## Project Status

CampusTrace has completed Phase 0 (repository audit, Stitch design audit, Git setup, and architecture documentation) and is beginning Phase 1: frontend foundation implementation (design system, responsive application shell, route structure, and Auth/Profile UI shells).

Backend services (Supabase), database migrations, and AI processing are not yet connected.

## Product Summary

CampusTrace is an AI-powered platform that helps students capture, understand, evaluate, organize, and track opportunities.

Examples include:
- Internships
- Research programs
- Fellowships
- Scholarships
- Hackathons
- Competitions
- Campus ambassador programs
- Student leadership programs
- Workshops and conferences
- Volunteering opportunities

## Core Workflow

Discover → Capture → Analyze → Evaluate → Organize → Apply → Track → Complete

## Target Users

Initially, the platform is designed for university and college students.

## Project Owner's Development Preferences

- Learn software engineering while building the product.
- Prefer a hybrid AI ecosystem.
- Prioritize free tools and services.
- Avoid unnecessary paid subscriptions.
- Build incrementally and understand each implementation.
- Prefer practical engineering decisions over unnecessary complexity.

## Initial Technical Direction

- Frontend: React, TypeScript, Vite, React Router
- Styling & Icons: Tailwind CSS, shadcn/ui, Lucide React
- Validation: Zod
- Backend: Supabase
- Database: PostgreSQL
- Authentication: Supabase Auth
- File storage: Supabase Storage
- Server-side processing: Supabase Edge Functions
- AI: Model-independent provider abstraction
- Deployment: Evaluate Cloudflare Pages and other suitable free-tier options.

These are proposed choices, not immutable decisions. Verify the existing repository before adopting them.

## Important Product Decisions

1. Users can manually submit opportunities from almost any source.
2. AI analyzes uploaded material and extracts structured information.
3. AI must retain evidence for extracted information.
4. Users review and approve records before saving them.
5. Eligibility and relevance are separate evaluations.
6. Application tracking and deadline management are core features.
7. Missing information must never be fabricated.
8. The system should work across desktop and mobile devices.

## Approved Architectural Decisions

1. **Separate Opportunity Drafts Table:** Use a dedicated `opportunity_drafts` table for AI-generated, unapproved opportunity records before user confirmation, linked solely via a unique, nullable `opportunities.draft_id` foreign key (avoiding circular foreign keys and supporting future manual opportunities).
2. **Browser-Side PDF and QR Processing:** Use browser-side QR code decoding and browser-compatible PDF processing, paired with compatible server-side AI/document processing where necessary. Do not introduce a separate Python backend into the MVP.
3. **Immutable Extraction Evidence and Separate User Corrections:** Preserve original AI extraction outputs (including structured eligibility criteria) and source evidence immutably, store user corrections separately, and create confirmed opportunities using the final user-approved values via an atomic, idempotent transaction while retaining the draft as an audit record.
4. **Online-First PWA Scope:** Build the MVP as an installable, responsive, online-first Progressive Web App (PWA). Full offline submission queues and offline synchronization are excluded from the MVP.

Additional schema, design, and delivery refinements:

- Use PostgreSQL `CHECK` constraints for constrained database statuses, priorities, task sources, and reminder fields, keeping UI display labels separate from snake_case database values.
- Represent eligibility criteria structurally (preserving original wording, normalized interpretation, supporting evidence, extraction basis, and verification state) and never assume unlisted nationalities, degrees, or branches are allowed or prohibited.
- Implement reliable email reminders before adding web push notifications.
- Adopt the canonical **Academic Editorial** design system (`#F7F6F1` background, `#FFFFFF` surface, `#292F2B` primary text, `#426454` primary accent, `#DCE6DC` secondary accent, `#BD8065` warm accent, `#E7E5DC` borders; `Newsreader`, `Inter`, and `JetBrains Mono` typography; `lucide-react` icons).
- Keep MVP navigation focused on core MVP routes (`/`, `/inbox`, `/opportunities`, `/applications`, `/tasks`, `/profile`, `/settings`) and exclude non-MVP Stitch placeholder concepts (such as external registrar APIs, calendar sync feeds, or campus email relays).

## Pending Decisions

The following choices remain unresolved and require compatibility and free-tier verification before implementation (do not select paid services or claim free-tier availability without verification):

- AI provider selection (and verification of server-side PDF/document support).
- Email delivery provider.
- Reminder scheduling implementation (including trigger mechanism and reminder retry/idempotency columns).
- Hosting platform.
- Final PDF and QR library selection.

## Current Development Phase

Phase 1 (Application Foundation — Frontend Shell): Implementing the Vite + React + TypeScript + Tailwind + shadcn/ui foundation, design system tokens, responsive layout shell, route structure, and Auth/Profile UI shells without backend or AI wiring.

## Next Actions

1. Complete and verify the Phase 1 frontend foundation (build, TypeScript checks, lint, responsive layouts).
2. Review and approve the Phase 1 shell before building individual dashboard and feature screens.
3. Connect Supabase Auth and implement Phase 2 database schema + RLS after confirming pending backend details.

## Important Instruction

Update this file whenever a significant project decision or development milestone changes the current state of CampusTrace.