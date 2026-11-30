# CampusTrace - System Architecture

## 1. Architecture Overview

CampusTrace will initially use a cloud-based, modular architecture.

The frontend handles user interaction, while Supabase provides authentication, database, storage, and server-side processing.

AI providers are accessed through a backend abstraction layer.

## 2. Proposed Architecture

```text
                      USER
                   Laptop / Phone
                         |
                         v
       React + TypeScript Online-First PWA
      (Browser-side QR & PDF pre-processing)
                         |
                         v
                   Supabase Auth
                         |
             -------------------------
             |                       |
             v                       v
       Supabase Storage         PostgreSQL
        Private Files       (inbox_items +
             |              source_materials)
             |                       |
             ------------+------------
                         |
                         v
               Supabase Edge Function
                 process-inbox-item
                         |
             -------------------------
             |                       |
             v                       v
      Safe URL Fetch         Compatible Server-Side
    (SSRF-validated, incl.    AI/Document Processing
     QR-decoded URLs)                |
             |                       |
             ------------+------------
                         |
                         v
                 AI Provider Layer
               (Server-side keys only)
                         |
                         v
               Structured JSON Output
                         |
                         v
           Schema Validation & Evidence Check
                         |
                         v
                 opportunity_drafts
        (Immutable original_extraction + user_edits)
                         |
                         v
              User Review & Corrections UI
                         |
                         v
           Idempotent Transactional Approval
                         |
                         v
              Confirmed opportunities
                         |
             -------------------------
             |                       |
             v                       v
      Eligibility Analysis    Relevance Analysis
             |                       |
             ------------+------------
                         |
                         v
                   Dashboard and
                 Application Tracking
                         |
                         v
                   Reminder System
```

## 3. Frontend

Proposed technologies:

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

Responsibilities:

- Authentication interface.
- User profile management.
- Universal inbox.
- File uploads.
- Opportunity review.
- Opportunity dashboard.
- Application tracking.
- Task management.
- Notification preferences.

The application will be built as a responsive, installable, online-first PWA. Full offline submission queues and offline data synchronization are explicitly out of scope for the MVP.

### Browser-Side vs. Trusted Server-Side Processing

CampusTrace intentionally separates client-side media preprocessing from trusted server-side processing:

- **Browser-side processing (untrusted client environment):**
  - QR code detection and decoding on uploaded images/screenshots.
  - Browser-compatible PDF text extraction and page rendering where applicable.
  - Benefits: avoids unsupported native/Python libraries inside standard Supabase Deno Edge Functions, gives users immediate visual feedback, and reduces server compute load.
  - Security boundary: all text, rendered images, and QR-decoded URLs produced in the browser are treated as **untrusted input** when received by the backend.
- **Trusted server-side processing (Supabase Edge Functions & PostgreSQL):**
  - Safe URL fetching and parsing (including strict server-side URL and SSRF validation on any browser-decoded QR URL before fetching).
  - Compatible server-side AI/document processing where necessary.
  - All AI provider API calls and private credentials (AI keys, service-role keys, email provider keys) remain strictly server-side.
  - Runtime schema validation, evidence verification, and database writes.

Do not introduce a separate Python backend service into the MVP.

## 4. Backend

Supabase will initially provide:

- Authentication.
- PostgreSQL database.
- Private file storage.
- Row Level Security.
- Realtime updates.
- Edge Functions.

## 5. AI Processing Layer

Create a model-independent AI service.

Conceptual interface:

analyzeOpportunity(sources) -> validated structured result

Responsibilities:

1. Receive source material.
2. Prepare content for the selected model.
3. Request structured extraction.
4. Validate the returned data.
5. Verify evidence where possible.
6. Store extraction results.
7. Report failures clearly.

Do not expose AI provider keys to the frontend.

## 6. Opportunity Processing Pipeline

1. User submits source material (text, URL, image/screenshot, or PDF).
2. Create an `inbox_items` record (`received`) and preserve raw inputs in `source_materials` (with private uploads stored in Supabase Storage).
3. Where applicable, the browser performs QR decoding and browser-compatible PDF text extraction/rendering, attaching the resulting material (such as a `qr_destination` or extracted text) as untrusted input.
4. Trigger the secure Supabase Edge Function (`process-inbox-item`) and update `inbox_items` to `processing`.
5. Validate all submitted or QR-decoded URLs server-side and fetch accessible public URLs safely (blocking private/loopback/metadata IP ranges and unsafe redirects).
6. Send prepared source content to the server-side AI provider abstraction (using compatible server-side AI/document processing where needed).
7. Validate the structured AI output against strict schemas and check field-level evidence and confidence.
8. Save the unapproved result in `opportunity_drafts` (`review_status = pending_review`, keeping `original_extraction` immutable) and mark the inbox item `needs_review` (or `failed` with a clear `error_message` on error so the user can retry).
9. Notify the frontend so the user can inspect evidence, add corrections in `user_edits`, or reject the draft.
10. On user approval, run an idempotent database transaction that verifies draft ownership and `pending_review` status, creates the confirmed record in `opportunities` (with `opportunities.draft_id` uniquely referencing the draft and merging `original_extraction` with `user_edits`), updates `opportunity_drafts.review_status` to `approved`, marks `inbox_items.status` as `completed`, and commits all changes atomically.

### Draft Preservation and Retry Safety

- **Audit trail preservation:** Approved and rejected records in `opportunity_drafts` are retained as permanent audit records rather than deleted.
- **Single-direction unique link:** Confirmed opportunities reference their originating draft via nullable, unique `opportunities.draft_id` (supporting future manual opportunities while preventing a draft from producing more than one opportunity). `opportunity_drafts` does not store a reverse foreign key to `opportunities`.
- **Idempotent approval and rollback on failure:** Approving a draft verifies user ownership and `pending_review` status inside an atomic transaction backed by the `UNIQUE` constraint on `opportunities.draft_id`. Retries cannot create duplicate confirmed opportunities. If any step fails, the transaction rolls back cleanly: no partial opportunity is created, the draft remains `pending_review`, and `user_edits` are preserved so the user can retry safely.
- **Safe retries for failed processing:** If extraction or URL fetching fails, `source_materials` remain intact and `inbox_items` records the failure so the user can safely retry processing without re-uploading files.
- Long-running processing should not depend on a single frontend request remaining open.

## 7. Eligibility and Relevance Evaluation

CampusTrace evaluates eligibility and relevance separately using the confirmed opportunity record (including its approved structured eligibility criteria) and a snapshot of the student's `profiles` record.

### Structured Criteria & Evaluation Split

Each extracted eligibility criterion preserves its `original_wording`, `normalized_interpretation` (when unambiguous), `supporting_evidence`, extraction basis (`explicit`, `inferred`, or `unknown`), and confidence/verification state, covering nationality, degrees, branches, academic year, admission/graduation year, age (when explicitly provided), location, other explicit requirements, and unknown requirements.

- **Deterministic application logic:** Explicit, normalized criteria (such as nationality restrictions, allowed degrees/branches, admission/graduation year bounds, explicit age bounds, or location restrictions) are checked directly in application code against the user's profile fields to produce verifiable `satisfied`, `violated`, or `unknown` checks.
- **AI-assisted evaluation:** AI evaluates nuanced, compound, or ambiguous criteria (and computes qualitative relevance alignment across interests, career goals, skills, and effort) with clear human-readable explanations rather than unexplained scores.
- **Strict non-assumption rule:** Never automatically assume that an unlisted nationality, degree, or branch is either allowed or prohibited. Missing, omitted, or ambiguous criteria must remain marked `unknown` and result in an `uncertain` or `insufficient_information` eligibility outcome rather than a guessed pass/fail.
- **Versioned history:** Results, criterion explanations, model identifier, and `profile_snapshot` are appended to `opportunity_analyses` so prior evaluations remain auditable when the user edits their profile or opportunity details.

## 8. Security

- Apply RLS to every user-owned database table.
- Keep service-role credentials server-side.
- Use private storage buckets.
- Validate all external URLs.
- Prevent server-side request forgery.
- Limit upload size and supported formats.
- Treat external content as untrusted.
- Validate AI responses against strict schemas.

## 9. Reminder Architecture

Store reminder schedules in the database.

A scheduled server-side process checks for due reminders and sends notifications.

Requirements:

- Time-zone-aware scheduling.
- Idempotent notification delivery.
- Retry handling.
- Failure logging.
- Email reminders recommended and prioritized as the initial reliable channel before adding web push notifications.

## 10. Important Engineering Decisions

- Prefer asynchronous processing for expensive AI operations.
- Store unapproved AI outputs in `opportunity_drafts` separately from confirmed `opportunities`, linked via unique nullable `opportunities.draft_id`.
- Keep raw source material (`source_materials`) and immutable AI extraction (`original_extraction`) separate from user corrections (`user_edits`) and confirmed opportunity fields.
- Preserve extraction evidence and retain drafts as audit records.
- Perform QR decoding and basic PDF processing in the browser where practical, while keeping URL validation, AI calls, and credentials strictly server-side.
- Separate deterministic eligibility rules (for explicit criteria) from AI interpretation (for ambiguous criteria and relevance), keeping unknown or unlisted criteria uncertain.
- Version eligibility and relevance analyses.
- Make AI providers replaceable.
- Avoid unnecessary microservices or a separate Python backend in the MVP.
- Begin with a modular monolith rather than distributed services.

## 11. Architecture Status

This document reflects the approved MVP architecture decisions (separate `opportunity_drafts` table, browser-side QR/PDF processing with compatible server-side AI/document processing, immutable AI extraction with separate user edits, and an online-first PWA).

Unresolved decisions still pending compatibility and free-tier verification before implementation:

- AI provider selection (and confirmation of native PDF support if server-side PDF ingestion is used).
- Email delivery provider.
- Reminder scheduling implementation.
- Hosting platform.
- Final PDF and QR library selection.

Final implementation details must be validated against current provider capabilities, security requirements, and free-tier limits. Do not assume free-tier availability or select paid services without verification.