# CampusTrace - Development Roadmap

## Development Philosophy

Build CampusTrace incrementally.

Every phase should result in a working, testable improvement.

Follow:

Plan → Design → Implement → Understand → Test → Commit

## Phase 0: Project Foundation

- Inspect existing repository. (Complete)
- Understand current technology stack and design exports. (Complete)
- Finalize architecture and design system documentation. (Complete)
- Confirm development environment and establish Git workflow. (Complete)
- Confirm pending backend/deployment selections (AI provider, email delivery provider, reminder scheduling implementation, hosting platform, and final PDF/QR libraries) before respective phases.

Completion criteria:

- Repository structure understood.
- Development environment verified.
- Initial architecture, database design, and design system agreed upon.

## Phase 1: Application Foundation

- Set up React, TypeScript, Vite, Tailwind CSS, shadcn/ui foundations, React Router, Lucide React, and Zod. (In progress)
- Implement canonical Academic Editorial design system and reusable UI primitives. (In progress)
- Create responsive application layout shell and MVP route structure (with Auth and Profile UI shells). (In progress)
- Build out individual MVP screens incrementally after foundation review.
- Set up Supabase project and configure authentication (after frontend foundation approval).

Completion criteria:

- Application runs locally.
- User can register and log in.
- Basic responsive interface works.

## Phase 2: User Profile and Database

- Create profile functionality.
- Design and implement core database tables (`profiles`, `inbox_items`, `source_materials`, `opportunity_drafts`, `opportunities` with nullable unique `draft_id`, and supporting tracking tables) using PostgreSQL `CHECK` constraints for constrained status/type values.
- Configure Row Level Security across all user-owned tables, including `opportunity_drafts`.
- Test user data isolation.
- Build profile editing interface.

Completion criteria:

- User profile can be created and updated.
- Opportunity draft and confirmed opportunity tables are established.
- Database access is protected.

## Phase 3: Universal Inbox

Start with the simplest inputs:

- Pasted text.
- Public URLs.

Then implement:

- Image uploads.
- Browser-side PDF processing (with compatible server-side AI/document processing where necessary).
- Browser-side QR code recognition (with server-side URL validation before fetching decoded URLs).

Completion criteria:

- User can submit source material.
- Original material is preserved.
- Processing states are visible.

## Phase 4: AI Opportunity Extraction

- Create server-side AI provider abstraction.
- Define extraction schema.
- Implement text extraction and compatible server-side document/image processing.
- Implement AI analysis.
- Validate AI output.
- Save validated extractions to `opportunity_drafts` with immutable `original_extraction` and field-level evidence.
- Build review and editing interface supporting evidence inspection, separate `user_edits` correction handling, draft rejection, and idempotent approval into confirmed `opportunities`.

Completion criteria:

- AI can produce structured opportunity drafts.
- User can inspect evidence and correct extracted details without overwriting original AI output.
- Confirmed opportunities use final user-approved values and retain the draft audit record.
- Unsupported details are not silently accepted.

## Phase 5: Eligibility and Relevance

- Implement structured eligibility criteria representation (preserving original wording, normalized interpretation, supporting evidence, extraction basis, and verification state).
- Implement deterministic eligibility checks for explicit profile rules and AI-assisted evaluation for ambiguous requirements (never assuming unlisted nationalities, degrees, or branches are allowed or prohibited, and keeping unknown requirements uncertain).
- Implement relevance analysis.
- Display explanations and uncertainty.
- Preserve analysis history.

Completion criteria:

- Users can understand whether an opportunity may fit them.

## Phase 6: Opportunity Management

- Build opportunity dashboard.
- Implement search and filtering.
- Add categories and priorities.
- Implement application statuses.
- Add personal notes.
- Build status history.

Completion criteria:

- Users can manage opportunities throughout their lifecycle.

## Phase 7: Application Tasks and Reminders

- Create task management.
- Add task due dates.
- Build reminder scheduling.
- Implement email notifications first as the initial reliable reminder channel.
- Evaluate and add web push support after email reminders are reliable.
- Test time-zone handling.
- Prevent duplicate notifications.

Completion criteria:

- Users can track application tasks and receive reliable reminders.

## Phase 8: PWA and Hardening

- Improve mobile experience.
- Configure online-first PWA installation (manifest, icons, responsive polish; excluding offline sync).
- Test upload limits.
- Test security policies.
- Improve error handling.
- Add automated tests.
- Review accessibility.
- Optimize performance.

Completion criteria:

- A stable, secure, usable online-first MVP is available across devices.

## Future Phases

- Full offline submission queues and offline data synchronization.
- Browser extension.
- Email integration.
- Calendar synchronization.
- Automated discovery from supported official sources.
- Weekly opportunity digest.
- Advanced recommendations.
- More AI-powered application assistance.

## Rule

Do not start a future phase before the current phase has met its completion criteria.