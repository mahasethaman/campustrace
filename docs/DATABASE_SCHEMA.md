# CampusTrace - Database Schema

## 1. Database

Primary database: PostgreSQL through Supabase.

All user-owned records must be associated with an authenticated user.

Every relevant table must have appropriate Row Level Security policies.

## 2. Proposed Tables

### profiles

Stores student information.

Fields:

- id
- user_id
- full_name
- university
- degree
- branch
- admission_year
- graduation_year
- nationality
- interests
- skills
- preferred_categories
- preferred_locations
- timezone
- created_at
- updated_at

### inbox_items

Stores incoming submissions.

Fields:

- id
- user_id
- status
- error_message
- created_at
- updated_at

Possible statuses:

- received
- processing
- needs_review
- completed
- failed

### source_materials

Stores original source information associated with an inbox item.

Fields:

- id
- inbox_item_id
- user_id
- source_type
- storage_path
- source_text
- source_url
- fetch_status
- metadata
- created_at

Possible source types:

- image
- pdf
- url
- text
- qr_destination

### opportunity_drafts

Stores AI-generated, unapproved opportunity records and preserves both the original AI output and any user corrections made during review.

Fields:

- `id`: UUID primary key identifying the draft record.
- `user_id`: Foreign key referencing the authenticated user who owns the draft (used for authorization and RLS).
- `inbox_item_id`: Foreign key referencing the parent `inbox_items` submission from which the draft was generated.
- `original_extraction`: Immutable JSONB payload containing the validated AI-extracted values, structured eligibility criteria, field-level supporting evidence, and confidence indicators.
- `user_edits`: JSONB payload storing only user corrections, overrides, and manually filled fields entered during review, kept separate from `original_extraction`.
- `review_status`: Current review state of the draft.
- `extraction_version`: Version or attempt number tracking extraction schema iterations or inbox reprocessing attempts.
- `created_at`: Timestamp (`timestamptz`) when the draft was created.
- `updated_at`: Timestamp (`timestamptz`) when the draft (such as `user_edits` or `review_status`) was last updated.
- `reviewed_at`: Nullable timestamp (`timestamptz`) recording when the user approved or rejected the draft.

Possible `review_status` values (enforced via PostgreSQL `CHECK` constraint):

- `pending_review`
- `approved`
- `rejected`

Draft integrity, approval transaction, and failure handling:

- `original_extraction` must remain immutable once written; user review changes must never overwrite original AI output.
- User corrections must be stored separately in `user_edits`.
- The single relationship between a confirmed opportunity and its originating draft lives on `opportunities.draft_id` (nullable, with a `UNIQUE` constraint). `opportunity_drafts` does not store a reverse `opportunity_id` foreign key, avoiding circular foreign-key dependencies.
- When approved, the final user-approved values (merging `original_extraction` with `user_edits`, where `user_edits` takes precedence) are used to create the confirmed record in `opportunities`.
- The draft record remains preserved as an audit trail after `approved` or `rejected` status is set.
- All records in `opportunity_drafts` must be protected by Row Level Security policies restricting access to `user_id`.

Approval transaction flow:

1. Verify that the draft belongs to the authenticated user.
2. Verify that the draft's `review_status` is still `pending_review`.
3. Create the confirmed record in `opportunities` with `draft_id` referencing the draft's `id` and approved values populated.
4. Set the draft's `review_status` to `approved` (alongside `reviewed_at` and `updated_at`) and update the related `inbox_items` status to `completed`.
5. Commit all changes atomically inside a single database transaction.

Retry safety and failure behavior:

- **Idempotency on retries:** Because step 2 requires `review_status = 'pending_review'` and `opportunities.draft_id` carries a `UNIQUE` constraint, network retries or duplicate approval requests cannot create duplicate confirmed opportunities.
- **What happens when approval fails:** If any step in the transaction fails (such as a validation error, ownership check failure, constraint conflict, or database/network error), the entire database transaction rolls back. No partial `opportunities` row is created, `opportunity_drafts.review_status` stays `pending_review`, the user's `user_edits` remain preserved, and the user can safely retry approval.

### opportunities

Stores confirmed, user-approved opportunity records.

Fields:

- `id`
- `user_id`
- `inbox_item_id`
- `draft_id`: Nullable foreign key referencing `opportunity_drafts(id)` with a `UNIQUE` constraint. Nullable to support manually created opportunities in the future; `UNIQUE` guarantees at most one confirmed opportunity per draft (PostgreSQL `UNIQUE` allows multiple `NULL` values for manual entries).
- `title`
- `organization`
- `category`
- `description`
- `deadline_at`
- `event_start_at`
- `event_end_at`
- `location`
- `format`
- `application_url`
- `application_status`
- `priority`
- `details`
- `notes`
- `created_at`
- `updated_at`

The `details` JSONB field may contain additional approved opportunity attributes (such as stipend, required documents, selection process, structured eligibility criteria, and preserved provenance links back to `opportunity_drafts` and `source_materials`). Confirmed values in `opportunities` reflect the final user-approved state rather than unreviewed AI output.

### opportunity_analyses

Stores eligibility and relevance analysis history.

Fields:

- id
- opportunity_id
- user_id
- analysis_type
- result
- reasoning
- model
- profile_snapshot
- created_at

Analysis types:

- eligibility
- relevance

### status_history

Tracks application status changes.

Fields:

- id
- opportunity_id
- user_id
- previous_status
- new_status
- note
- changed_at

### tasks

Stores application-related tasks.

Fields:

- id
- opportunity_id
- user_id
- title
- description
- due_at
- completed_at
- source
- created_at
- updated_at

### reminders

Stores scheduled notifications.

Fields:

- id
- opportunity_id
- task_id
- user_id
- remind_at
- reminder_type
- sent_at
- status
- created_at

### notification_preferences

Stores notification settings.

Fields:

- id
- user_id
- email_enabled
- push_enabled
- reminder_preferences
- updated_at

### push_subscriptions

Stores web push subscription information.

Fields:

- id
- user_id
- subscription_data
- created_at
- updated_at

## 3. Database Status and Value Constraints

The initial implementation preference is to use **PostgreSQL `CHECK` constraints** rather than PostgreSQL `ENUM` types so allowed values remain straightforward to inspect and extend in migrations.

Human-readable UI display labels (such as `"Application started"` or `"Awaiting documents"`) must remain separate from normalized lowercase snake_case database values.

Proposed constrained values:

- **`opportunities.application_status`:**
  - `saved`
  - `interested`
  - `researching`
  - `application_started`
  - `awaiting_documents`
  - `ready_to_submit`
  - `submitted`
  - `interview`
  - `accepted`
  - `rejected`
  - `withdrawn`
  - `expired`
- **`opportunities.priority`:**
  - `low`
  - `medium`
  - `high`
- **`tasks.source`:**
  - `user`
  - `ai_suggested`
- **`reminders.status`:**
  - `pending`
  - `processing`
  - `sent`
  - `failed`
  - `cancelled`
- **`reminders.reminder_type`:**
  - `deadline`
  - `task_due`
  - `custom`

## 4. Relationships

- One user has one profile.
- One user can have many inbox items.
- One inbox item can have multiple source materials (for example, an uploaded image plus a decoded `qr_destination` URL).
- One inbox item can produce one or more `opportunity_drafts` over time (for example, if reprocessed under a new `extraction_version`).
- One approved `opportunity_drafts` record produces at most one confirmed `opportunities` record, linked solely via the unique nullable `opportunities.draft_id` foreign key.
- One user can have many opportunities.
- One opportunity can have many analyses.
- One opportunity can have many status history records.
- One opportunity can have many tasks.
- One opportunity can have many reminders.

## 5. Evidence, Corrections, and Approved Values

CampusTrace separates raw sources, AI extractions, user edits, and confirmed opportunities into distinct layers:

1. **Raw Source (`source_materials`):** Stores the original uploaded image/PDF path, pasted text, submitted or QR-decoded URL, and fetch metadata unchanged.
2. **Original AI Output (`opportunity_drafts.original_extraction`):** Stores the validated structured extraction produced by the AI, including each extracted field's value, structured eligibility criteria, supporting evidence snippet/attribution, and confidence level. This payload is immutable.
3. **User Corrections (`opportunity_drafts.user_edits`):** Stores only the fields the user modifies, clears, or manually fills during review, preserving a clear diff against what the AI originally extracted.
4. **Final Approved Values (`opportunities`):** Created only when the user approves a draft. Each field takes the user's edited value from `user_edits` if present, or falls back to the reviewed value from `original_extraction`. The confirmed record links back to `draft_id` and `inbox_item_id` so original evidence remains inspectable without polluting user-approved fields.

## 6. Structured Eligibility Representation

Eligibility criteria are stored in structured JSONB form inside `opportunity_drafts.original_extraction` (preserved immutably), may be corrected in `opportunity_drafts.user_edits`, and are carried forward as approved criteria in `opportunities.details` for evaluation in `opportunity_analyses`.

Supported criterion categories:

- Nationality restrictions
- Allowed degrees
- Allowed branches or departments
- Academic year requirements
- Admission or graduation year restrictions
- Age requirements (when explicitly provided)
- Location restrictions
- Other explicit requirements (such as minimum grades or prerequisites)
- Unknown or unresolved requirements

Each structured criterion entry preserves:

- `category`: One of the criterion categories above.
- `original_wording`: Exact phrasing copied from the source material (or `null` if none exists).
- `normalized_interpretation`: Structured, machine-readable representation (such as normalized codes, numeric bounds, or rule type) when unambiguous, or `null` when ambiguous/unresolved.
- `supporting_evidence`: Reference to the source material and exact supporting snippet.
- `extraction_basis`: Whether the criterion is `explicit`, `inferred`, or `unknown`.
- `confidence_or_verification`: Model confidence indicator and, after review, whether the user verified or edited the criterion.

Strict non-assumption rules:

- Do not automatically assume that an unlisted nationality, degree, or branch is either allowed or prohibited.
- Missing, omitted, or ambiguous eligibility requirements must remain marked as `unknown` (never guessed or fabricated).
- Deterministic logic evaluates explicit normalized criteria against `profiles` fields; ambiguous or `unknown` criteria yield `uncertain` or `insufficient_information` rather than a false `eligible` or `ineligible` verdict.

## 7. Data Integrity

- Use UUID primary keys.
- Use foreign keys.
- Add appropriate indexes.
- Use timestamptz for actual timestamps.
- Preserve original deadline wording when available.
- Store the user's timezone separately.
- Keep unknown values nullable.
- Use constraints for supported status values.
- Prevent duplicate reminder delivery.

## 8. Security and RLS

For user-owned tables:

- Enable RLS.
- Users can read only their own records.
- Users can insert records only for themselves.
- Users can update only their own records.
- Users can delete only their own records.

Storage policies must also prevent access to other users' private files.

Service-role credentials must never be exposed to frontend clients.

## 9. Important Design Considerations

- Use normalized tables for relationships and frequently queried data.
- Use JSONB for flexible extracted opportunity details, immutable original extractions, and separate user corrections.
- Keep source evidence (`source_materials`) and original AI output (`opportunity_drafts.original_extraction`) separate from user corrections (`user_edits`) and confirmed fields (`opportunities`).
- Retain `opportunity_drafts` after approval or rejection as an audit record.
- Store analysis history rather than overwriting earlier results.
- Define cascading deletion behavior carefully.
- Use database transactions where multiple related records must be updated together (such as approving a draft and creating a confirmed opportunity idempotently).

## 10. Status

This is a proposed logical schema, not an approved SQL migration.

Pending details to finalize before writing SQL migrations include:

- Reminder scheduling implementation details and retry, failure-logging, and idempotency columns on `reminders`.
- Final normalized vocabulary mappings for structured eligibility criteria (such as degree/branch/country normalization helpers).

Review relationships, constraints, indexes, ownership, and RLS policies before implementation.