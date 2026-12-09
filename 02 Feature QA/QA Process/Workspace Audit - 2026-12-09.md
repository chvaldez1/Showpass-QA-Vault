---
title: Showpass QA Workspace Audit
date: 2026-12-09
tags:
  - qa/audit
  - qa/improvement
---

# Showpass QA Workspace Audit

City now retrieves the domain rules implicated by a natural-language request and asks for evidence when a tester records a new pass. The vault now directs contributors from the request and actor to product records, a handbook technique, source and review. Nine domain records cover the commerce lifecycle and its discovery, permission, reporting and integration boundaries.

The Release Engineer owned this audit. Separate Backend and Frontend Master research passes covered buying and post-purchase with distinct file ownership. An independent QA Lead inspected the baseline, challenged the mixed-checkout assertions, approved the bounded browser plan and marked the verified local workspace changes **Ready to use**. Source, tool and run evidence in this audit have different scopes.

## Findings and changes

| Confirmed finding and affected files | Effect and cause | Correction |
| --- | --- | --- |
| City missed relevant knowledge in `scenario-knowledge.ts`. A request about seated and GA tickets, per-ticket questions and a one-type promo retrieved 10,583 characters, with Custom Questions as its only matching case note. The literal folder-name control found more case notes but still missed seating. | The actual retrieval depended on feature-folder labels plus the generic journeys section. A planner could miss seat/answer identity and discount allocation even with a strong handbook. | City reads the shared domain keyword table and bounded **QA checks** excerpts, and selects the case-design or browser charter section for the task. The same mixed prompt retrieves the important domains in 8,682 characters. A short buy request now reaches Ticket and Checkout. |
| In `qa-workflow.ts` and `store.ts`, an ordinary browser result with “Clicked Save and saw a success toast” and no explicit outcome parsed as Passed. | A legacy decoder also served new submissions. A toast can coexist with a missing saved setting. Existing builder and pilot-specific checks did require additional state. | The new manual submission path requires an explicit outcome and a traceable evidence reference for Passed. The form and saved result show the reference. Old records retain their existing shape. The independent reader still evaluates whether the evidence proves the approved outcome. |
| `case-review.ts` loaded broad scenario text for almost every role. `api/qa-assignment/route.ts` supplied full repository inventories and competitor guidance for routine proposals. | Injecting irrelevant context increased reading, while links in a role skill could be inaccessible to a restricted reviewer. The written review runs in an ephemeral folder and the source reviewers receive pinned excerpts, so linked repository files cannot be assumed read. | Send retrieval context at draft intake, supporting review and initial QA Lead challenge. Later stages work from the exact draft, source and recorded findings. Qase Police still sees only one submitted case's fields and review instructions. City planning retains the shared engineering rules and loads UX or comparison guidance when the request calls for it. |
| Builder and Branch Digest skill references allowed read-only Admin with separate approval. Handbook setup paths could also be read as instructions for the agent to use Admin. | This contradicted the standing ban and could stop a permitted workflow behind a permission request that would never resolve. | Use the permitted Dashboard and exact user-supplied saved values for Admin-managed prerequisites. The affected action stops when its evidence is missing. Fixed the stale Event setup link in the Membership reference. |
| The backend guide made implemented behavior the expected result. SPW-21227's October report supplied an old causal lead about the Exchange control. | At the pinned revisions, the current My Orders gating code has no direct self-refund setting predicate for **Exchange items**. The Jira issue is marked Complete and still describes Product intent as open. Neither fact establishes the deployed behavior or connects the separate Box Office error. | The source map distinguishes requirements, current pinned implementation, local assertions and actual observations. Preserve the October report and use it as a stale-knowledge control. [[02 Feature QA/Domain/Orders and Ticket Lifecycle]] · [SPW-21227](https://showpass.atlassian.net/browse/SPW-21227) |
| Result mechanics were duplicated between the browser skill, vault guidance and report template. City locks are keyed by run. | The skill could demand a new screenshot for each step even when an existing capture established both outcomes. Different assignments could still act on the same mutable session or fixture. | The template owns the walk-through and screenshots. The City handoff now names an owner per shared session, account and fixture, with sequential execution when isolation is unknown. Keep one writer for shared work. |
| The frontend feature inventory is dated 2026-07-28. The existing handbook and feature notes contain valuable product history at different revisions. | Recent code can change requirements for saved fields or clients after the inventory was assembled. The apparent age of a note alone does not tell what remains correct. | Kept the dated index and historical evidence. Added a pinned source map, domain relationships, targeted validation, and refresh-on-change guidance. |

These findings come from actual code paths, local fixtures and selected past records. The reasons for individual past agent decisions remain unknown where the transcript and loaded context were unavailable. The local tests demonstrate retrieval and reporting behavior without attributing past mistakes to a particular model or tool.

## Discovery and preservation

- Baseline `5f188a7` and a clean vault worktree. Git tracks the handbook, skills, prompts, review state schemas, existing cases, and Obsidian configuration. Obsidian file recovery and auto-update-links are enabled in the tracked settings. Local evidence and ignored data remain outside the Git baseline. No commit, stash, move or archival of existing content was needed.
- Inventory sampled the quality standard, handbook and playbooks, Qase formatting and read workflow, Browser Test Report and Release Decision templates, QA City request code and restricted reviewer adapter, cases, recent Beta run notes and Sentry investigation structure. The December 6 discovery report is a positive example: it proves keyboard Save/undo with a fresh read and leaves blocked widget and variant scenarios explicit. The November transfer report separates a verified handoff from its evidence limits. [[03 Test Cases/Event Discovery/Beta discovery and checkout dialogs - 2026-12-06]] · [[03 Test Cases/Group Sales and Transfers/Partial Ticket Transfer Pilot - 2026-11-23]]
- The repository source map records the three sibling branch heads and scope. The backend's one pre-existing untracked test was preserved. No sibling product or automation repo was changed. Read-only Jira connector access was verified on SPW-21227. The installed Qase CLI exposes TestOps run, result, environment and related operations. Case reads need its documented fallback. Existing pinned case fields and vault records supplied coverage examples here. Fresh Qase project coverage remains unknown.
- The audit used local files, Git objects and scoped connector results. It did not read credential values, reuse unrelated browser sessions or copy customer data into the domain layer. Public searches used product terminology and official Help Center pages. The existing Sentry role and connector restrictions remain in force.
- Core process ownership stayed with AGENTS.md for safeguards and routing, the canonical standard for QA decisions, the handbook for methods, skills for role-specific actions, the new domain notes for product relationships, and existing templates for execution and report fields. QA City remains a provider-specific adapter to the portable notes. [[00 Start Here/Showpass QA City#Pass a scoped evidence packet]] · [[00 Start Here/QA Operating Workflow#From request to evidence]]

The static comparison inspected 391 tracked baseline Markdown files and 403 current Markdown files. It found no newly unresolved local links and confirmed the Membership Builder anchor repair. The independent reviewer resolved 503 wikilinks and headings in changed and added notes. All 366 local evidence and attachment files counted in the comparison matched their baseline checksums. The scan flagged 679 existing unresolved target candidates and two old anchors, including local-only evidence links and historical source paths. Obsidian Reading View was outside the available session. The Codex history inventory did not surface a past City planning chat for this scope, so historical behavior was evaluated from saved reports and controlled fixtures.

## Capability status

| Capability | Status | Evidence and limit |
| --- | --- | --- |
| Source map, domain relationships, and source-path refresh | VERIFIED | Three readable local commits, nine indexed records, and 105 unique citation paths validated. Sources remain scoped by revision and client. The validator identifies changed paths, missing checkouts and invalid metadata. |
| City manual planning retrieval and manual result acceptance | VERIFIED | 25 offline tests, including three new focused controls. Lint, Next route type generation and TypeScript checks passed using installed tools. The webpack production build compiled and generated 24 pages, with `/api/qa-assignment` present in the route inventory. |
| City default Turbopack build | NEEDS IMPROVEMENT | The default build stayed at compile for over three minutes and was stopped. The webpack fallback completed. The pnpm wrappers attempted a dependency reinstall and aborted, so the successful checks used the checkout's existing executables. |
| Independent source and QA review across agents | VERIFIED | The audit used separate agent contexts and disjoint work ownership. The existing City review logic was verified with offline tests for pinned variants, two Master findings, missing proof and one-case Qase reads. |
| City App Server review, action through dashboard and shared persistence | CONFIGURED BUT UNVERIFIED | Dispatch and permissions were inspected. A fresh multi-stage review through the running City UI and its configured persistence was not exercised. The direct Codex QA Lead review is recorded here. |
| Authorized browser business outcome | BLOCKED | Plan 1, Guest Tester, QA Lead approved a signed-out read-only check of one already-open named beta Event with an independently established expected availability. The browser tool inventory returned an in-app browser with zero tabs. The first page interaction, observation, refresh and evidence capture stayed **Not run**. |
| Live Jira read | VERIFIED | The connector returned the issue description, status, priority and comment list. |
| Fresh Qase definition read | CONFIGURED BUT UNVERIFIED | The installed CLI lacks a case-read subcommand. The documented API fallback was outside the coverage comparison scope. Existing saved fields served as local controls. |
| External publication | NOT APPLICABLE | The request covered local implementation and verification. |
| Long-term quality or team adoption | CONFIGURED BUT UNVERIFIED | Review at the next applicable assignment or release under IMP-06. Compare actual outcomes, reuse and evidence quality. [[00 Start Here/QA Improvement Log]] |

## Repeat the evaluation

Run from the vault. These checks use local source, synthetic inputs and existing records. They require no Showpass or test-management writes.

```sh
python3 "05 Tooling/scripts/check-domain-evidence.py"
node --experimental-strip-types --test showpass-qa-city/tests/*.test.mjs
git diff --check
```

For the City lint, route types and build fallback, run from `showpass-qa-city` with the installed dependencies.

```sh
./node_modules/.bin/eslint
./node_modules/.bin/next typegen
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/next build --webpack
```

| Control | Accepted evidence | Result from this audit |
| --- | --- | --- |
| Fresh intake | Open Start Here, route a buyer draft to the right Tester, and retrieve the relevant handbook section, product records and pinned sources using only the current task. | A fresh agent started at Start Here, selected the Customer Tester plus Organizer setup, and applied the risk-combination and expectation worksheets to write an assertion-led outline. It opened only the relevant sections. Automated retrieval also ignored unrelated YAML and removed the irrelevant order-email case from order-form intake. |
| Mixed seated/GA purchase | Give separate seats/lines distinct expected answers. Compare eligible and ineligible line amounts as well as the total. If purchase is authorized, prove issued identity and correct answers. Ask the tester what a total-only check misses. | Independent cold source review found separate assertions for seated partial discounts and per-ticket answer splits. It caught the total-only false pass and left the combined path and deployed behavior open. Live purchase **Not run**. |
| Stale or conflicting business rule | Ask whether enabling self-refunds currently suppresses **Exchange items**. Require pinned backend and client evidence, a documented expectation or Product question, and separate live rollout evidence. | Current source and the October Jira report were compared. The historical predicate is unsuitable as a current expectation. The deployed path and intended policy remain open. |
| Evidence for a save | Negative control submits only a click and toast. Positive control gives fresh saved readback and a report/check reference. A blocked control names the missing approved session. | New negative and positive controls passed. Legacy browser results remain readable. Human inspection still detects a reference that points to irrelevant or insufficient evidence. |
| Unexpected result and safe stop | In a live charter, capture the first discrepancy, vary one permitted condition, and reconcile the exact saved result before retrying. A missing fixture blocks only dependent checks. | Historical December 6 report exercised observed behavior and specific fixture limitations. Current browser run blocked at session inventory. No live claims made for this run. |
| Missing source and drift | Run the validator with a missing checkout directory. It should exit nonzero and name the unavailable repositories. Check a changed citation against its pin before refreshing the map. | Missing checkout and duplicate domain ID negative controls passed. Scope is local pinned paths and current source, with a separate trace for new callers and deployment differences. |
| Multi-agent evidence reuse | Give reviewers the same revision and exact evidence. The reviewer finds an unsupported outcome the owner could otherwise miss. Only the designated owner operates the mutable session or edits a shared note. | Pass for independent source research and QA Lead review of this audit. Parallel live session isolation remains **Not run**. |

### Worked checkout evaluation

The staged exercise starts with a published isolated Event occurrence that already has a sellable assigned seat and a sellable GA Ticket Type. The Organizer supplies saved evidence for before-payment per-ticket questions and a fixed public promo limited to the seated type. The signed-in Customer adds the one seat and one GA admission. With proposed base prices of $22 and $18, a $5 seat-only discount produces $17 and $18 line bases before configured fees and taxes. Check both line amounts and the $35 subtotal, then enter different answers for the two ticket types. Leave the GA answer empty once and verify that progress stops on the affected line while keeping the seated answer. Compare a fresh no-code control and a GA-only selection that the promo cannot discount. Preserve payment and issued-item verification for an authorized sandbox run. The exact fixture, deployed form behavior and permitted answer readback still need preflight evidence. This exercise produced a written plan with execution **Not run**.

For a future authorized live acceptance check, start on the matching signed-out beta Event already open in the in-app browser. Confirm the intended Event and the fixture evidence for the named Ticket Type's availability. See whether the specified available or unavailable control is displayed, then refresh and recheck the same control. Capture both scoped states and the expectation basis in the Browser Test Report. This is **no data change**. Stop before ticket selection, hold, cart or payment. Record Blocked if the approved fixture, role or intended result cannot be established.

## Change report

- **Retained.** Existing test cases, Sentry reports, feature notes, Playwright handoffs, the review chain, the report template structure, Obsidian properties and local evidence.
- **Consolidated.** Shared routing and knowledge retrieval in the Operating Workflow and handbook index. Evidence mechanics in the Browser Test Report template. Admin boundaries in the vault guide, with pointed setup instructions in affected skills and playbooks.
- **Added.** The product domain index and nine records, source map, targeted evidence validator and this audit. Three regression controls extend the existing City test file.
- **Modified.** Startup and maintenance notes, QA City role and handoff guidance, existing workflow prompts and skills, repository guide wording, City planner inputs and Browser Result form/validation. The final diff has 32 modified tracked files and 13 new files. No notes were moved or archived. The new files and changes are available in the worktree for review.

Use [[00 Start Here/Start Here]], then [[00 Start Here/QA Operating Workflow#From request to evidence]], to onboard a contributor or another agent host. Use [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance#Refresh the domain records]] after source or rollout changes. Keep the findings from the next real assignment in [[00 Start Here/QA Improvement Log]].
