# CampusTrace - MVP Requirements

## 1. Objective

Build the first usable version of CampusTrace that allows students to capture opportunities, analyze them using AI, evaluate eligibility, organize applications, and track deadlines.

The MVP should prioritize reliability and usability over feature quantity.

## 2. User Authentication

- Users can create an account.
- Users can log in and log out.
- Users can securely access their personal data.
- Each user can access only their own opportunities, files, tasks, and profile.

## 3. Student Profile

Users can maintain a profile containing:

- Name
- University
- Degree
- Branch or department
- Admission year
- Expected graduation year
- Nationality
- Academic interests
- Skills
- Preferred opportunity categories
- Preferred locations
- Time zone

The profile will be used for eligibility and relevance analysis.

## 4. Universal Opportunity Inbox

Users can submit opportunities through:

- Image uploads
- Screenshots
- PDF uploads (with basic browser-compatible PDF processing and compatible server-side AI/document processing where needed)
- Public URLs
- Copied text

Each submission creates an inbox item.

The system should display processing states such as:

- Received
- Processing
- Needs review
- Completed
- Failed

Users must be able to inspect and retry failed submissions.

## 5. AI Opportunity Extraction

AI should extract:

- Opportunity title
- Organization
- Category
- Description
- Eligibility criteria
- Nationality restrictions
- Academic requirements
- Application deadline
- Event dates
- Location
- Online, offline, or hybrid format
- Duration
- Benefits and stipend
- Responsibilities
- Required documents
- Application instructions
- Application URL
- Contact information
- Selection process
- Fees, if applicable

For every extracted field, preserve supporting evidence and confidence where possible.

AI extraction results must be saved to an unapproved draft (`opportunity_drafts`) rather than directly to confirmed opportunities.

Unknown information must remain unknown.

## 6. QR Code Recognition

- Detect QR codes in submitted images using browser-side QR decoding where possible.
- Decode available QR destinations.
- Validate destination URLs server-side before fetching (browser-decoded URLs are untrusted until validated).
- Analyze accessible destination content.
- Preserve the original image as evidence.
- Clearly report unsuccessful decoding or inaccessible destinations.

## 7. Opportunity Review

AI-generated opportunity drafts must be reviewed by the user before becoming confirmed opportunities.

Before saving a confirmed opportunity, users must be able to:

- Review extracted information from the draft.
- Edit incorrect information or fill missing information (stored as user corrections separate from the original AI extraction).
- Inspect supporting evidence and original AI values (which must remain preserved).
- Confirm and approve the draft so the confirmed opportunity uses the final user-approved values (while keeping the draft as an audit record).
- Reject the draft without creating a confirmed opportunity.

## 8. Eligibility Analysis

Evaluate opportunities against the user's profile.

Possible results:

- Likely eligible
- Uncertain
- Likely ineligible
- Insufficient information

Explain the reasoning and identify which requirements are satisfied, violated, or unknown.

Explicit eligibility restrictions (such as nationality, degree, branch, academic/graduation year, age when explicitly provided, and location) should be evaluated using deterministic application logic wherever possible, while AI assists with ambiguous or nuanced wording.

Do not automatically assume that an unlisted nationality, degree, or branch is either allowed or prohibited; unknown or omitted requirements must remain uncertain.

## 9. Relevance Analysis

Evaluate:

- Interest alignment
- Career relevance
- Skill development
- Learning opportunities
- Benefits
- Time commitment
- Application effort

Provide a useful explanation rather than an unexplained score.

## 10. Opportunity Management

Users can:

- View saved opportunities.
- Search and filter opportunities.
- Sort by deadline, category, and status.
- Assign priority.
- Add personal notes.
- Change application status.
- Archive or delete records.

Suggested statuses (UI labels map to normalized snake_case database values defined in `DATABASE_SCHEMA.md`):

- Saved
- Interested
- Researching
- Application started
- Awaiting documents
- Ready to submit
- Submitted
- Interview
- Accepted
- Rejected
- Withdrawn
- Expired

## 11. Application Tasks

Users can:

- Create tasks.
- Mark tasks complete.
- Assign due dates.
- Associate tasks with opportunities.

AI may suggest tasks based on application requirements.

Examples:

- Prepare resume.
- Write statement of purpose.
- Obtain transcript.
- Request recommendation letter.
- Submit application.

## 12. Deadline Reminders

The system should support:

- Upcoming deadline reminders.
- Custom reminder schedules.
- Application task reminders.
- Time-zone-aware scheduling.
- Duplicate notification prevention.

Email reminders are recommended as the initial reliable notification channel, implemented before adding web push notifications.

## 13. Dashboard

The dashboard should summarize:

- Total saved opportunities.
- Active applications.
- Upcoming deadlines.
- Pending tasks.
- Recently added opportunities.
- Application status overview.

## 14. User Interface

The application must:

- Work on desktop and mobile as an online-first, installable Progressive Web App (PWA).
- Have responsive layouts.
- Provide clear loading and error states.
- Be easy to navigate.
- Provide accessible forms and controls.

## 15. Security and Privacy

- Apply authentication and authorization.
- Enforce database Row Level Security.
- Keep private files in private storage.
- Never expose secret keys in frontend code.
- Validate uploaded file types and sizes.
- Validate URLs before server-side fetching.
- Protect against prompt injection and malicious content.
- Provide a way to delete user data and associated files.

## 16. Explicitly Out of Scope for MVP

- Fully automated opportunity discovery across social media.
- Automated applications and submissions.
- Bypassing login walls.
- Native Android and iOS applications.
- Full offline submission queues and offline data synchronization.
- Separate Python backend services.
- Complex autonomous agents.
- Browser extension.
- Advanced analytics and recommendation engines.

## 17. MVP Success Criteria

The MVP is successful when a user can:

1. Create an account.
2. Set up their profile.
3. Submit a screenshot, URL, text, or PDF.
4. Receive structured AI extraction.
5. Review and correct extracted information.
6. Save an opportunity.
7. Evaluate eligibility and relevance.
8. Track application progress.
9. Create application tasks.
10. Receive reliable deadline reminders.