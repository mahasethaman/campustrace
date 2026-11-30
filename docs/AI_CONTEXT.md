# CampusTrace - Current AI Context

## Project Status

CampusTrace has completed its initial repository audit and is currently finalizing its architecture and database design documentation before implementation begins.

No application code, dependencies, or database migrations have been created yet.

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

- Frontend: React, TypeScript, Vite
- Styling: Tailwind CSS and shadcn/ui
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

Additional schema and delivery refinements:

- Use PostgreSQL `CHECK` constraints for constrained database statuses, priorities, task sources, and reminder fields, keeping UI display labels separate from snake_case database values.
- Represent eligibility criteria structurally (preserving original wording, normalized interpretation, supporting evidence, extraction basis, and verification state) and never assume unlisted nationalities, degrees, or branches are allowed or prohibited.
- Implement reliable email reminders before adding web push notifications.

## Pending Decisions

The following choices remain unresolved and require compatibility and free-tier verification before implementation (do not select paid services or claim free-tier availability without verification):

- AI provider selection (and verification of server-side PDF/document support).
- Email delivery provider.
- Reminder scheduling implementation (including trigger mechanism and reminder retry/idempotency columns).
- Hosting platform.
- Final PDF and QR library selection.

## Current Development Phase

Phase 0 (Project Foundation): Repository inspection is complete, and architecture/schema documentation is being finalized prior to Git initialization and application scaffolding.

## Next Actions

1. Finalize and review all updated architecture documentation.
2. Initialize Git and `.gitignore`.
3. Confirm pending choices (AI provider, email delivery provider, reminder scheduling implementation, hosting platform, and final PDF/QR libraries) against compatibility and free-tier verification.
4. Begin Phase 1 (Application Foundation) only after Phase 0 sign-off.

## Important Instruction

Update this file whenever a significant project decision or development milestone changes the current state of CampusTrace.