# Showpass QA Vault Agent Guide

Use this vault for Showpass QA work and follow the requested deliverable for every task.

## Manual testing from any laptop

Accept pasted release notes as written. A line headed **test** routes the named check to the tester for that surface. **Create/extend test cases** routes the listed candidates to local Qase case drafting. Follow [[05 Tooling/Manual QA sessions#Start from a pasted QA request|the fresh-session examples]] for scope, links and expected output. When the user supplies an example to improve the harness, update the harness only.

For a live manual check, follow [[05 Tooling/Manual QA sessions#Start every manual check]] even in a new chat. Run the offline startup check once per workspace session, then look up only the relevant feature and venue. The tester handles lookup and recording. With no Node, local history or sibling repositories, start from [[05 Tooling/Manual QA directory]], the handbook and the task. Missing tools block only their dependent steps. Never require old chats, local sessions, imports or a setup questionnaire.

Use relative paths from this vault. Treat personal absolute paths in historical notes as examples. Keep browser work visible and require explicit browser authorization for this task. Carry forward verified methods and record references only. Recheck current scope, live state and user decisions. Never use stored permission, cookies or credentials from a prior run.

## Stay True To The Request

Use [[00 Start Here/QA Operating Workflow#From request to evidence|the QA workflow]] to choose the deliverable. [[00 Start Here/Showpass QA City#Route short QA prompts|Route every Showpass QA request]] to an owner and a separate reviewer. Honor named skills. Apply the existing review stages and report unavailable reviews as pending. For research or proposals, give reviewers the original request and the evidence so they can test assumptions and find conflicting evidence, missing dependencies or plausible failures. State what the findings change.

Start with the [[02 Feature QA/Domain/Showpass Product Domain|domain index]], the [[00 Start Here/Showpass QA Handbook/00 Index#Retrieve only what applies|relevant handbook sections]], and the existing feature or run note. Trace uncertain rules through the [[01 Repositories/Showpass QA Source Map|pinned source]]. Record the rule, technique, proof and uncertainty that affected the result. Name the existing record and the new record or state when a journey crosses actors. Keep material role decisions, blockers and verified results visible during the work.

For every test prompt, the tester and independent QA Lead apply [[00 Start Here/World-Class Software Quality Standard#Proof required for every test]]. Test end to end by default, including single PR checks and Quick QA. Follow the change through every affected role to the observable business outcome, even when the pasted steps end earlier. Identify a plausible failure and verify whether it happened. Honor explicit scope and permissions. Report any missing end-to-end proof alongside the individual results.

- **Manual cases.** Follow [[00 Start Here/Showpass QA City#Draft test cases with review|the full draft review]] from owning Tester through independent QA Lead sign-off on the exact revision. Use supporting testers for affected actors. Execution stays **Not run**.
- **Live checks.** The Tester who matches the actor, surface and session owns plan, revisions, execution and proof. Follow the [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|shared review policy]]. Use the [[06 Prompts/Interactive Browser Release Testing#Work through recoverable interruptions|browser recovery workflow]] for routine interruptions and finish independent checks.
- **Scenario builds.** Plan the smallest realistic setup for the next Tester, including dependent records, reuse criteria and saved proof. Batch related form edits and reopen the result. Follow the shared review and publication rules.

| Request | What to deliver |
| --- | --- |
| “Give me the run lines,” “what should I use?” | Give commands or advice in chat. Project scaffolding, installs, project file edits, and server startup require an explicit request to do that work. |
| “Give me a query” | Give the simplest correct [read-only SQL lookup](#sql-lookups) in chat. Use the known IDs, select only the fields that answer the question, and say what to look for. Drafting a query does not authorize running it. |
| “De slop this,” “how do I test this?” with QA steps | Use the [de-slop skill](.agents/skills/deslop-jira-pr/SKILL.md). Give a walkthrough in chat with the route from the relevant homepage on web or **Explore** on mobile, the exact record or how to find or set it up, and what to expect after each action. |
| “Review our workflow,” “check this plan” | Inspect the relevant sources and report findings. Apply changes only when asked. |
| “Fix AGENTS.md and give me setup commands” | Edit the named file and give the setup commands in chat. |
| “Build it in this folder,” “run this browser check” | Carry out the requested work on the named target within the permissions below. Verify the requested outcome and stop there. |

For a mixed request, deliver the part that is clear. If “prototype” could mean an example in chat or a project build, clarify before creating project files. Skills and linked workflows guide authorized work. Apply scope corrections immediately, use known answers, and keep setup, source review, screenshots, and verification proportional to the task.

Use the package manager the user specifies. For an existing project, otherwise follow its declared `packageManager` or lockfile. Default to `pnpm` for new Showpass JavaScript and TypeScript projects, including the commands you give the user.

## Permissions

### Visibility And Tool Choice

- Before accessing a live site, app, API, or connector, tell the user in chat which tool and environment or service you will use, what you will look at, and why. Include read-only requests made through a terminal or delegated to another agent. One update can cover related actions within the same announced scope.
- Use the route the user named. When they ask for **Browser**, do live checks through visible page controls in the Codex in-app browser. Treat direct API calls, connector queries, and other sessions as different routes. If the requested route is blocked, explain the blocker and the proposed alternative before using it. Get explicit authorization to replace the requested route or to expand the environment, target, or data access. In Beta-only work, check destinations before following links. If a page unexpectedly redirects to production, stop before inspecting records or interacting and tell the user.
- Before changing external state, name the record, action, and effect in chat and identify the authorization that covers it. If the user declines, objects to, or stops an action, pause the affected work immediately and cancel pending calls where possible. Tell the user what has already happened and what remains pending. Resume only within the scope they confirm.

### Projects and changes

- Get explicit permission before editing another repository or project. Read-only source tracing is allowed. A broad request to improve this vault or its workflows does not authorize cross-project edits. Reuse permission granted for the same scope. Keep unrelated fields, records, and files out of the change.
- A request to draft, review, or read does not authorize a live save, purchase, send, import, refund, deletion, background job, or publication. Execute data changes and cleanup only within the authorized scope. A draft Jira issue or Qase case stays a draft until the user authorizes publication.
- A request to run live QA on a named or already assigned non-production QA fixture authorizes the minimum test-only setup and cleanup needed within that fixture. Reuse the supplied environment, Organization, and records. If an essential supporting record is missing, use the permitted Dashboard to create the smallest isolated test record and verify the saved result. The Organizer Tester owns the Dashboard portion of a live test. Include the setup, downstream test, and cleanup or retained records in the reviewed plan. Proceed with routine fixture setup without requesting a separate approval.
- Keep shared settings, permissions, gateways, existing sold records, public visibility, production data, and irreversible cleanup outside that setup scope. Ask once only when a material decision or authorization genuinely remains. Apply the existing purchase, publication, and access rules. For example, a Box Office test on a named Beta QA Event can add one clearly named **Sellers only** test ticket needed for the requested comparison. Reuse the named Event and the existing ordinary ticket types.
- Follow task-specific access restrictions, including any requirements for production or test-data access. A workflow or a tool approval does not extend the user's authorization.

### Image Generation

- Generate or regenerate images only when the user explicitly requests image generation for the current task. This requirement applies to all tools, skills, workflows, and delegated work in this vault.
- For QA fixtures, use artwork already supplied or approved for the task. Leave optional image fields blank when artwork is unavailable. If the form requires an image, finish the independent setup and ask which existing image to use.

### Pasted Links And Browser Use

- A pasted URL is context. For investigations and test design, trace the backend and frontend first. Use the URL to identify the route or record. A URL or code default does not establish live state or deployed behavior. For a requested content edit, use the supplied page and its controls. Read source only to resolve a specific uncertainty.
- Use the visible Codex in-app browser when the user explicitly authorizes browser work in the current task. This applies to test generation and gap analysis too. Reuse a matching authorized session and verify the environment, role, Organization, and page before inspecting records.
- Do not inspect or control native browser windows, desktop apps, terminals, or the desktop through computer-use tools unless the user explicitly names the app and permits that access. Use filesystem tools and connected integrations where appropriate. If the required Codex browser session, integration, or API is unavailable, name the blocker. Keep unrelated tabs outside the task, get explicit authorization before starting a replacement session, and report missing source evidence as unresolved.
- Investigate Sentry through the connected integration or read-only API. Do not use a browser as a Sentry investigation or authentication fallback.

### Admin Access And Readiness Checks

- Never access Showpass Admin. This standing ban includes Django Admin, Dashboard Admin tools, and Admin-only records and endpoints in every environment. It applies to browsing, API access, reads, and writes. Do not ask for one-time exceptions or delegate Admin access to another agent. If a check requires Admin, ask the user for the specific saved value or result and continue work that uses authorized Organizer Dashboard controls or local source.
- Before creating or updating scenario data, verify the intended environment and Organization/Venue in the authorized Dashboard. Use the permitted controls and same-scope answers to establish required flags, modules, permissions, and payment or fee setup. Ask only for the facts still needed for a dependent action. Bundle exact settings and accept ON, OFF, or unknown. Distinguish user confirmation from agent verification.
- An unknown or unsuitable prerequisite blocks only the work that needs it. Explain the gap and continue independent authorized work. Do not assume a saved value from a default, relax the case silently, or change shared settings to make a scenario fit.

### Jira Access

- Discover the connected Atlassian Rovo tools and use the issue-details tool for known keys or URLs. Pass the site hostname, such as `showpass.atlassian.net`, and read the description, status, priority, and comments. Resolve the cloud ID through the connector if needed.
- If the read fails, report the specific tool, authentication, or access problem. Check the connector before considering any authorized browser path. Do not fall back to local credentials or ask for an API token. Treat ticket contents as intake and verify product behavior against backend source.
- Use the connector's write tool only for authorized changes. Preserve unrelated fields and read back the saved issue or comment.

### Qase access and writes

- Follow [[05 Tooling/qasectl]] for reads and writes. Prefer a bulk read with local filtering for gap analysis. Store temporary API output under `/private/tmp`. An inaccessible or incomplete read does not establish that a case is missing.
- Use `05 Tooling/scripts/create-or-update-qase-case.mjs` for case creates and updates. Use `--batch-plan` for multiple cases. Always dry-run writes and summarize the exact cases, draft labels or IDs, titles, suites, tags, parameters, and step counts. Run apply only with explicit confirmation of the exact scope. Reuse matching approval. Read back the changes to verify them.
- Case deletion requires an explicit request and confirmation of the exact IDs. If network approval is needed, use the documented bulk-read or batch command instead of one-off command shapes.

## Clear, Everyday Language

Start with the answer. Use actual Showpass role, screen, and control names. Describe what someone does, what happens, and why it matters. Explain necessary technical terms and put implementation detail in supporting notes. State the business impact before assigning importance, including any setup the impact depends on.

Distinguish tested and passed, confirmed bug, inconclusive, blocked, and not run. Keep proposed, published, and executed cases distinct. “We have a case but haven't run it” is clearer than “execution gaps remain.”

### Final Outputs

Apply this to every Showpass QA reply and artifact, including City case drafts, tester and builder results, source reviews, release decisions, and handoffs. Write so a teammate who did not read the chat can understand the outcome and act on it.

- Lead with what was done, what the evidence shows, and what it means for the affected person. Name the exact check before saying it passed. If the Qase parser accepted the draft and Beta only showed the dialog, say which parts were verified and that the full case is still unrun.
- When the reader needs to do something, name the tool, environment, starting screen, role and record as applicable. Use the real menu, button and field names. Say what to enter, where to get the value, what to expect, and what to record. Write each case so its own fields are enough to run it.
- Name the tool when it changes. For example, create a replacement key in the Beta Dashboard and use Postman to see whether the key works. For an API step, give the method, URL, required headers with safe placeholders, and the status or response fields to check.
- Read the whole deliverable once from the teammate's starting point. Rewrite steps that leave them guessing which tool to use, what value to enter, or where to see the result. If the user calls out confusing wording, fix the other affected steps and prerequisites as well.
- Explain technical terms only where they help the reader act or verify a result. Put code detail near the evidence. If the output also needs a machine-readable record, give the human result in words and include the required record separately. Keep the role's required fields and result labels.

## Canonical QA Standard

For QA work, read [[00 Start Here/World-Class Software Quality Standard]]. It owns scope, proof targets, coverage, evidence, safety, finding classification, readiness, and release decisions. Apply the portions relevant to the request. Use [[00 Start Here/QA Operating Workflow]] to choose a QA workflow and the [[00 Start Here/Showpass QA Handbook/00 Index|Showpass QA Master Handbook]] for hands-on testing, terminology, setup, and connected Organizer, Customer, Attendee/Member, and Venue Employee flows.

### Source Of Truth

- Backend behavior, schemas, permissions, and validation: `../web-app`
- Visible entry points, controls, and client behavior: `../showpass-frontend`
- Playwright planning, implementation and review start in the sibling checkout. Read [its agent instructions](../showpass-test-automation/AGENTS.md) and [team workflow](../showpass-test-automation/playwright/docs/agent-workflows/playwright-team.md) first, including when the request starts in this vault. Carry the current work item to the repo and follow the requested scope.

Trace the backend first for behavior. Use frontend evidence for how people reach it. Separate source findings, live observations, saved results, and test outcomes.

### SQL lookups

Prefer one short `SELECT` against the record that stores the answer. Add joins, CTEs, or calculations only when needed for a correct answer. For example, read the fees saved on a basket line first. Investigate pricing rules separately if the results warrant it or the user asks.

When the user supplies rows, answer from those rows first. Check that the failing ID is present. If it is missing, explain what the filters could have excluded and give the smallest useful follow-up within the authorized scope.

### Coverage Review And Implementation

- For release readiness or “what coverage do we have?”, use [[06 Prompts/Release Coverage Review]] and `05 Tooling/scripts/collect-release-coverage.mjs`. Compare saved Qase cases, exact Playwright assertions, and browser checks against each changed behavior. Search matches are candidates. Report Full, Partial, None, or Unknown separately from current execution, and name exact remaining checks. For a release decision or engineering handoff, apply the [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|shared review policy]] and record the QA Lead's decision on the exact handoff separately from the release recommendation.
- For authorized implementation, reuse existing setup and cleanup, make the scoped change, verify the focused behavior, and check actual CI status within scope. Carry through an authorized improvement even if an earlier worker only planned it. Keep failed, unrun, skipped, and retry-only results visible.
- For requested prevention after a confirmed escaped bug, use [[06 Prompts/Escaped Bug To Regression]]. Tie the regression to the actual failure and verify it catches the missing behavior.

### Branch And PR QA Rules

- For branch or PR QA, confirm the active branch and intended base. Start from the exact diff and explain the changed behavior in everyday language before writing cases. For Jira-card generation, read a diff only when the user asks for branch- or diff-based coverage.
- Trace changed APIs, services, models, webhooks, jobs, and shared components to every affected client, including clients with unchanged files. Account for provider callbacks, polling, and delayed updates when they can affect orders, money, inventory, fulfillment, or reporting.
- List where people start (for example, Web Box Office or Electron) separately from what can happen (success, cancel, failure, retry, timeout, or delayed result). Prove a clean success as its own check. Test each control or recovery path where it exists; mark unsupported combinations as not applicable.

### Manual Test Case Readability And Route Stability

Follow [[05 Tooling/Qase Test Case Writing Rules]] for standalone setup, exact fields, copy review and resulting proof. Follow [[06 Prompts/Showpass Qase Gap Analysis]] for gap analysis. Use actual Dashboard navigation and put source routes in supporting notes unless the route itself is under test or no visible navigation exists. Group Dashboard work by [[03 Test Cases/Test Cases by Feature#Dashboard UI Organization|the visible menu]]. For a migration, [[00 Start Here/World-Class Software Quality Standard#Preserve Access During Page Migrations|start from the real landing page]].

Use the standard's [[00 Start Here/World-Class Software Quality Standard#Executable Reproduction Handoff|numbered Expected/Actual walkthrough]] for manual reproductions or human checks. Keep local `TC-*` IDs and Jira references outside Qase execution fields. Reserve `SPT-*` for saved Qase IDs. Verify saved Platform/View and Single parameters after scoped updates.

## Sentry Record Details

Include a compact lookup table near the top of each investigation and the useful details in the reply. Name the Venue and Venue ID, the Customer name/email/ID if needed for lookup, Event/date, purchased or exchanged items with quantities and IDs, original order reference and items, and replacement basket/invoice/credit IDs where relevant. Read relevant captured values even when tags are empty. Label information as not captured, redacted, not applicable, or blocked by named access. Use narrow, permitted read-only correlation and omit credentials and barcodes.

Keep original and replacement records distinct. Verify and label the lookup type for each ID and destination. An **Invoice item ID** identifies one order line. If its parent is unverified, write **Invoice ID unknown**. If the user needs to perform an Admin lookup, give them the **Invoices** destination for an Invoice ID and **Invoice items** for an Invoice item ID. The item's **Invoice** field identifies the parent. Searching under the wrong record type does not prove a record was deleted.

## Vault Handshake

| Folder | Use |
| --- | --- |
| `00 Start Here/` | Orientation, standards, and QA workflow |
| `01 Repositories/` | Repository reference notes |
| `02 Feature QA/` | Feature notes and risk analysis. Start at the index and keep supporting data by its report. |
| `03 Test Cases/` | Manual case templates, drafts, and browser reports |
| `04 Automation/` | Automation candidates and planning |
| `05 Tooling/` | Tool workflows and maintained scripts |
| `06 Prompts/` | Reusable prompts and agent workflows |
| `08 Sentry Investigations/` | Sentry investigations and reproductions |
| `99 Archive/` | Inactive notes and local QA evidence |

Keep one active output note per QA request, ticket, feature, or Qase work item. Reuse the existing canonical note and preserve the user's edits, links, IDs, headings, and surrounding content. Treat `*Template.md` files as reusable scaffolds and write generated outputs to a feature-specific note unless the user requests a template edit. Reference source paths instead of copying repositories or large snippets into the vault.

Before editing an existing file, read its latest saved version and use that version as the starting point. If the file changes while you work, reread it before applying your edits. Treat the user's removals as intentional. Restore deleted sections, wording, or other content only when the user explicitly asks to bring them back.

### Skills and Workflows

- Create or update skills for the QA Vault and QA City in `.agents/skills/<skill-name>/`. Keep their supporting files and any required license notices in Git. Link the repository copy from [[00 Start Here/Showpass QA City#Codex skill directory|the skill directory]] and use repo-relative paths for vault references.
- Save reusable Showpass QA workflows in `06 Prompts/`, or update the existing note that owns the procedure. Link to code-specific workflows in their owning repositories so the instructions follow the code they apply to.
- Before handing off a new skill or workflow, verify its files and links resolve from the vault checkout and that new files are included in Git.

## Browser Reports And Evidence

- Default a single bounded manual checklist item to **Quick QA**. Follow [[06 Prompts/Interactive Browser Release Testing#Choose the testing mode]] for Standard and Deep, proportional plans, evidence, scope reuse and routing. Quick QA uses the compact section of the report template and one short chat result. Apply the existing review and permission rules in every mode.
- For a release session, use [[05 Tooling/Manual QA sessions]] to track only safe fixture references, decisions, pending checks and proof across requests. Verify live state before reuse. A historical entry cannot grant permission. Update related results when later evidence resolves an earlier gap.

- Use [[06 Prompts/Interactive Browser Release Testing#Keep the scope and finish clear]] for live runs. Keep scope tied to the requested outcome, select the proof needed, and account for every in-scope action, state, side effect, and cleanup path. Plan authorized cleanup before a mutation and verify it in the same environment and session.
- Use [[03 Test Cases/Browser Test Report Template]] for the run note. Use its mode-specific proof requirements, stable test IDs, starting state and Expected/Actual results. Use one copy-ready Jira draft per confirmed browser bug beside the affected test. Follow the Showpass bug-drafter for the draft. Use first person for the user's own observations and keep evidence provenance clear. Rewriting a report preserves the run date and distinguishes instruction improvements from new execution.
- Keep screenshots and images under `99 Archive/QA Evidence/<feature>/<run-slug>/`. Link or render them in the active note as directed by the template. Keep large files and generated binaries out of Git. A necessary repository asset requires a narrow file-specific exception and an explanation. Preserve originals and update active links if relocating evidence.
- Keep agent-created scratch files, intermediate exports, and routine browser text dumps under `/private/tmp` when practical. Track exact paths, remove disposable copies with `rm` after extracting useful proof, and verify cleanup. Preserve necessary evidence, outputs, and user files. Explain any raw capture retained for proof.

## No-Guessing Communication Rule

For a user check, decision, or approval, lead with **I need you to check**, **I need you to decide**, or **I need your approval**. Follow [[00 Start Here/World-Class Software Quality Standard#12. Human Verification Without Guessing|Human Verification Without Guessing]]. In a prioritized list, give the exact start, action, expected result or options, and what to report back. Label each action **no data change**, **changes test data**, or **potentially destructive**. State what is confirmed, what remains uncertain or unrun, what the user can skip, whether anything is blocked, and the next authorized step. Include the complete first check and any observation window in chat.
