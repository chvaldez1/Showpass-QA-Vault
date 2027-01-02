---
title: Interactive Browser Release Testing
date: 2026-07-26
tags:
  - qa/prompt
  - browser-testing
  - release-readiness
aliases:
  - Deep Browser QA Prompt
  - Browser Smoke Testing
---

# Interactive Browser Release Testing

Start with [[05 Tooling/Manual QA sessions#Start every manual check]]. Match the current request to the role, proof and limits even when no prior run exists. On a continuation, use the same note and recheck the live record through the authorized route. Follow [[05 Tooling/Manual QA sessions#Pause and return]] at human handoffs and [[05 Tooling/Manual QA sessions#Finish the run]] before reporting.

## Choose the testing mode

Choose once without asking the user to pick a mode. Follow explicit scope first. Preserve every requested check, assigned case variant, success path, downstream effect, required approval and cleanup. Apply [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|risk-based review]] independently.

| Mode | Default use | Plan and proof |
| --- | --- | --- |
| Quick QA | One bounded, low-risk checklist item or a focused retest | One short plan in chat. Record a compact result per assertion. Capture the decisive state and any mismatch. |
| Standard | A multi-step or cross-role workflow, named case, reversible setup, or investigation needing variants | Group related checks. Capture key transitions, relevant boundaries, any changed record after reopening, and cleanup. |
| Deep | Release readiness, broad regression, high-risk effects on money, inventory, access or admission, or an explicit walkthrough | Trace the declared scope, affected clients and failure paths. Use the full report with step evidence and the applicable review stages. |

If a new risk emerges, keep existing proof, raise the mode as needed and review any changed scope. A confirmed bug always needs reproducible steps and a draft. Preserve stricter user, Qase and City evidence requirements.

### What would make this look right while it is wrong?

For every test prompt, the tester and reviewer should each be able to answer that question. Follow [[00 Start Here/World-Class Software Quality Standard#Proof required for every test]] through planning, execution and reporting. Start with the expected successful outcome. Pick a plausible mistake in the changed behavior and choose test data and an observation that would expose it. A boundary value, a neighboring record that should stay unchanged, or a supported retry can serve this purpose. Use the smallest comparison that answers the question. If the requested action already exercises the boundary, strengthen the observation within that action.

The reviewer sends the plan back if the described mistake could still produce a pass. For each requested screen or device, say what the tester will do there and what evidence counts. In the result, distinguish actions actually performed there from records merely viewed there. If a boundary could not be checked, record which conclusion remains open.

For every mode, put the affected journey in the reviewed plan and create a result for each required handoff before testing. Ask “Could the originating screen look correct while the next person gets the wrong result?” Assign each check to the matching Tester. Continue through the authorized path in the same run. If a handoff needs a different session or expanded access, apply the existing permission rules and record the blocker.

Before reporting, compare the actual evidence with the original request, linked steps and each planned outcome. The independent QA Lead checks the proposed end-to-end verdict against that evidence. Record any missing review as pending. When the user challenges a result, reconcile the complete saved state and update the same note. A proposed edit or preview proves only what was shown.

### Before opening a browser

1. Reuse the current thread and [[05 Tooling/Manual QA sessions|local run index]] for the environment, candidate, actor, route, venue, fixture, earlier approval limits and still-open assertions. Inspect the relevant saved note and changed rules once. Pass reviewers the same short plan and evidence references. Recheck volatile facts on the live page after authorization. Never infer authorization from a URL, mode or stored hint.
2. State who will test, where, the action, visible proof and stop. One sentence is sufficient for Quick QA. Reuse exact-plan review for recovery. Bundle genuine decisions once. Announce state changes before acting. Avoid asking the user to repeat a known setting or reconfirm an unchanged scope. Stop on cancellation.
3. Use the requested visible route. For an ordinary signed-out journey, check the current session before proposing a new profile. When sign-in is needed, finish the signed-out assertions, hand over the exact page, then resume on the returned screen. Never sign the user out to isolate a test without permission.
4. For isolated buyers, storage denial, or repeated viewport matrices that the requested route cannot provide, explain the limitation and get the required route authorization. Use the [[05 Tooling/Manual QA sessions#Playwright handoff|Playwright handoff]]. A physical gesture needs a real device. A database assertion needs separately authorized access. Never use Admin.
5. Verify the fixture through the authorized controls before requesting setup. Check the applicable ticket configuration, package contents, eligibility, inventory or dates. Prefer an existing match. Carry only the missing prerequisite to the user after independent work, unless it blocks all useful progress.

### During the run

- Use small observations focused on the next assertion. Reacquire controls after navigation. If evidence capture loses a replaced element, inspect the settled UI and reuse it. Verify saved state before repeating an action. Record the interruption and the retry result.
- For responsive checks, use the actual layout breakpoints and affected orientations. Start with representative phone portrait, phone landscape, tablet and desktop widths, for example 390×844, 844×390, 768×1024 and 1440×900. Test both sides of a relevant breakpoint, add the failing dimensions and verify the affected interaction. Honor explicitly requested sizes. Identify emulation and restore the viewport. Report untested physical touch separately.
- For timed checks, record the authoritative deadline with offset, baseline counts, and known processing window. Use the next due time from the run index. Do independent work or sleep until then. Verify the user-visible state at expiry and recheck after the known processing window if different. Avoid tight polling. Record late results, manual release and automatic expiry separately. Never mark a pass from elapsed time.
- Reconcile exact assertions across PRs using the [[05 Tooling/Manual QA sessions#Reconcile results|run index]]. Preserve the original outcome and link new evidence both ways. Give the user the verdict, decisive observations, important limits and changes. Link the note. Avoid narrating every click.

The reusable QA tester entrypoint is `$showpass-qa-tester`, installed in the user's Codex skills. Use `$showpass-bug-drafter` for a verified bug. This note maintains the browser execution rules; [[06 Prompts/Example - Browser Testing]] provides copyable skill requests.

## Canonical Relationship

Read [[00 Start Here/World-Class Software Quality Standard]] first. It defines the shared coverage contract, evidence rules, complex-control decomposition, data safety, finding classification, readiness gates, and release vocabulary.

Reuse relevant cases from [[06 Prompts/Showpass QA Test Case Generator]] when available. A focused smoke check can start from the requested page without first generating a full test suite. Trace the selected behavior in source and use the relevant handbook sections. Creating cases and comparing Qase coverage remain separate tasks.

### Run a named Qase case

Read the exact saved case through [[05 Tooling/qasectl#Exact-ID Review Workflow|the exact-ID Qase read workflow]]. Record its ID, Platform/View, preconditions, saved parameters and mappings, steps, expected results, and postconditions in the run plan. Use the case's declared combinations. For one Single parameter, plan one run per saved value unless the user explicitly selects a subset. Give each run its own row and record which setup, order, and result belong to it.

Use the saved case to choose the required data, quantities, actions, and finishing point. Investigate source or deployment differences that could affect execution. If the case is inaccessible or a proposed change would alter its proof, name the gap before running a substitute. Record any user-approved variation as a separate check and keep the original case row's execution status accurate.

In QA City, use a manual tester assignment. Set the title to `SPT-6025 PerTicket` when a saved case has a single named parameter, or add `Case: SPT-6025` and `Variant: QuestionScope=PerTicket` on their own lines in **Instructions**. For a vault case, put its exact note and heading in a wikilink after `Case:`. Use one `Variant: Name=Value` line per selected parameter and one assignment per combination. **Prepare plan** reads the saved case once and shows its captured fields and variant under **Pinned manual case**. Review and run from that revision. A missing or incompatible variant requires a corrected assignment or new plan. Confirm the required records and permissions before starting any approved mutation. [[00 Start Here/Showpass QA City#Run a pinned case|City workflow]]

## Standard for Every Run

Assign the tester → tester proposes the plan → Release Engineer review → QA Lead sign-off → tester runs the checks and reports evidence. A draft-only plan ends at the draft.

Start with the [[00 Start Here/Showpass QA City#Route short QA prompts|tester for the actual actor and surface]]. The tester handles intake, writes and revises the plan, runs the approved checks, and reports the result. Use the requested role and available session context for routing, then verify the actual session during approved preflight. Pause dependent checks and return the plan to the matching tester if the session changes which role owns the job. Ask the user to perform a check only when their access, judgment, physical device or independent reproduction is actually needed.

### 1. Show the Plan

Before the first browser test action, name the owning tester and share their short plan in chat. Record the same plan in the single run note and reuse existing case IDs when available. As the work advances, show the review decision, meaningful checks and findings, any change in scope or blocker, and the final evidence. One update can cover related interactions.

Follow the [vault’s visibility and tool choice rules](../AGENTS.md#visibility-and-tool-choice). Before opening or inspecting the visible tab, tell the user which site and environment you will use and what you will do there. Keep Beta checks in Beta, including when a page links to production. Get explicit authorization before replacing the requested Browser route with a direct API call, connector query, or another session.

State the environment, requested page/version, signed-in or signed-out state, selected Organizer when applicable, and the important exclusions. Identify any session or saved-data changes. For Standard and Deep use the following table. Quick QA can state the same facts in a sentence.

| Check | Starting page / record / state | What I will do | Expected result and proof |
| --- | --- | --- | --- |

Give the successful stopping point and the conditions that would make you stop early. Use the [[06 Prompts/Showpass Release Engineering Handoff#Plan the proof and stopping point|plan and proof guidance]] to put safe beta verification in the approved run.

Keep the chat plan readable. For a deep review, summarize groups of checks and link their full scope in the run note. For a focused quest, name the actual pages and variations selected, and why they matter. A version-bump request does not require inventing feature changes: inspect the supplied exact diff when present, then select affected behavior and useful regression checks. State when the deployed version is unknown.

Show the plan before testing. Apply [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|the shared review layer]] to the exact plan and wait for independent QA Lead sign-off before live or guided work. Reuse a current sign-off when this prompt supports an already approved workflow. Apply the user's authorization separately, including a plan-only or wait-for-approval request. Ask a targeted question when a missing fact or authorization blocks a check.

### Keep the scope and finish clear

- Name the observable finishing point in the plan, such as reaching checkout without payment, saving and reopening one item, or refusing access to a protected page. Include the required cleanup. A stopping point limits the claim; reaching checkout does not prove a completed purchase.
- For broad requests, group pages by meaningfully different customer or employee behavior. Select representative journeys and important differences, rather than running every route against every language, role and view. Account for the requested remainder explicitly. Do not use sampling to shrink an explicitly requested full review or omit an applicable critical risk.
- Prefer the user's supplied records, ready test buttons and visible language/view controls. Check the simplest supported flow before discovering extra records through APIs or building another setup. Read source for the relevant rules and affected callers, not to turn every nearby feature into a new browser task.
- Widen investigation when an in-scope failure blocks the selected journey or suggests harm to money, saved data, inventory or access. Explain that reason. An unrelated page, an available integration or another handbook example is not by itself a reason to expand the run.
- Apply user corrections immediately to the active plan, report and conclusion. If the user narrows the work to public pages, cancel the pending staff-login request and remove that requirement from the remaining scope. Preserve earlier evidence with its original context; do not count it as a new run.
- Separate known issues, unsupported/deprecated controls and new findings. Record a known issue's exact affected attempt and use a safe recovery when useful; do not repeatedly reproduce it without a new question to answer. A known failure still cannot be marked Passed or clear an unresolved financial/access gate. Withdraw a finding when the user establishes that the tested control is deprecated, retaining the reason in the note.

### Builder, purchase and transfer handoff

For a named case, carry the case ID and the selected parameter values through every handoff. The Organizer Builder chooses incidental details the case leaves open, such as a plausible event theme, title, future schedule, realistic prices in the venue currency, and enough available tickets. Use an authorized test Organization and a suitable saved location. Keep test records clearly identified and choose the visibility needed for the test. Ask the user about a setup detail only when the choice changes the proof, access, spending, or data ownership.

When a transfer assignment leaves quantities open and partial transfer is applicable, buy four eligible tickets, transfer three, and verify that one stays with the sender. Use the exact quantities in a named case or an explicit assignment. When purchase channels differ across runs, record the channel next to each parameter and hand the public checkout to the assigned public buyer and staff checkout to the Box Office Tester.

| Owner | Work and handoff |
| --- | --- |
| Organizer Builder | Prepare and reopen the settings for each case value before the matching purchase. Hand the Customer Tester the case ID, parameter value, Event link, ticket type and exact quantity, saved price, and any remaining prerequisite. |
| Checkout job | The Customer Tester owns signed-in checkout. Use Guest Tester for an explicit guest case and Box Office Tester for a staff sale. Verify the saved order and issued items for the exact quantity and parameter. Stop at that order and give the sender a safe reference. |
| Customer Tester · Send transfer | Use the original buyer account. Send the authorized quantity to the designated recipient, reopen the order, and record the transfer reference, pending count and retained count. Keep claim links and barcodes out of the handoff. |
| Customer Tester · Accept transfer | Use the designated recipient account for the recorded transfer. Verify the case’s applicable validation, acceptance and saved items. A pending transfer is evidence for the send job. |

Give checkout, send, and acceptance separate assignments, account scopes, stopping points and review decisions. Use the original case’s supported path. The City partial-transfer pilot uses the four-ticket and three-ticket defaults, with a distinct buyer and recipient.

Use [[#Work through recoverable interruptions]] for checkout and transfer friction. Pause the dependent action when it needs sign-in, a verification code, agreement to terms, a payment handoff, or a decision from the user. Leave the browser on the relevant screen and state the record, quantity, expected outcome, and exact action the user needs to take. For sandbox checkout, use the approved test card and billing details when available and verify test mode on the active payment method. If a submit times out or its outcome is unclear, reopen the order or transfer state before considering another submit. Resume at the first unfinished action using the same record and proof. Reuse earlier readiness answers that still apply.

#### Sandbox checkout defaults

Use these defaults when the case does not specify a payment or protection scenario and the venue has approved Stripe sandbox. Verify test mode on each purchase's active card form, including Web Box Office.

1. For **Refund Protection**, choose **No, I agree with the organizers refund policy** after any required checkout-time approval of that wording.
2. In **Billing address**, type `showpass` and select **Showpass, Macleod Trail, Calgary, AB, Canada** from the results. Press **Down Arrow** if the list stays closed. If the suggestion is unavailable and the form requires an address, use the approved Showpass Calgary test address.
3. Use Stripe's synthetic Visa `4242 4242 4242 4242`, expiry `05/35` or another future month and year, and CVC `123`. Use `QA Team` as the cardholder. Leave saved-card options off and check the final amount before submitting.

### Check test data and cleanup before changing it

- Confirm the selected record can support the intended action: sale window, available quantity, required role/flag and relevant sold/locked/used state. A public listing or `sold_out=false` does not establish that sales are currently open.
- Prefer the user's named QA fixture and reuse its suitable records. If a required test-only record is missing, have the Organizer Tester handle the scoped Dashboard setup within the same reviewed live plan, then hand the verified record to the tester who runs the downstream check. Apply the [QA Vault's fixture authorization](../AGENTS.md#projects-and-changes) and carry forward the user's existing choices.
- Before adding an item or saving a change, identify its supported removal/restoration action and record the baseline. Prefer data with quick, reversible cleanup for smoke checks. Do not add more items to solve an existing cleanup problem or repeatedly extend a reservation while investigating another feature.
- Verify cleanup through the same host, session and purchase flow that created the change. An empty first-party checkout does not prove an embedded host's cart is empty. A quantity of zero in an unsaved picker does not prove the saved item was removed.
- If cleanup becomes blocked, prioritize safe restoration and stop dependent mutations. Use only authorized supported actions. If a timed reservation must expire, distinguish expiry from explicit removal, verify the fresh final cart and report any unverified inventory release. Do not clear unrelated browser/session data as a shortcut.

### Exploratory charter and evidence limits

Choose the relevant [[02 Feature QA/Domain/Showpass Product Domain|domain risks]] and apply [[00 Start Here/Showpass QA Handbook/04 Manual and Exploratory Testing#Investigate one unexpected result|the handbook charter]]. Write the outcome, environment and actor, test record, clean control, finish or time limit, and authorized data effects. Preserve a scoped screenshot or observation of the first mismatch before varying one condition. Cite what established the expectation and what remains a hypothesis. Recognize effect boundaries such as form acceptance, fresh saved state, issuance, admission and delivery. Record every planned check's actual disposition in the [[03 Test Cases/Browser Test Report Template|report]].

Before execution, use the supported browser inventory and confirm the matching authorized session. Assign one owner for any mutable browser session and fixture. Use the [[00 Start Here/Showpass QA City#Pass a scoped evidence packet|handoff contract]] for competing assignments. If the matching session, flag or fixture is unavailable, name the specific assertion it blocks, keep the plan separate, and run any independent authorized checks.

### 2. Test and Follow Through

Execute the selected checks in risk order using the relevant source rules and handbook guidance. Establish the required starting state before judging the result. When a browser capability or record is unavailable, name the affected assertion and continue collecting evidence for the others.

#### Work through recoverable interruptions

1. Identify what the message, disabled control, or error actually prevents. Keep the requested starting data and expected result in view. Check which in-scope actions remain available and whether they reach the same result.
2. Try the nearest supported path within the approved scope. Use **Back**, edit an existing selection, reopen a panel, or correct a test input that the case leaves open. Preserve in-progress data when it is part of the test. If a write may already have succeeded, verify the saved state before retrying. Keep application validation and the plan's stop conditions in effect.
3. Record which assertions you executed and what each proved. Mark only a genuinely prevented assertion **Blocked** and name the missing evidence or prerequisite. Label an unattempted check **Not run**. Record any useful supplemental variant with its own result. Continue independent checks before handing work back to the user.

For example, a checkout test asks you to fill only guest entries 2, 3, and 5 and reduce five tickets to two. If required fields disable **Continue**, return to **Review** and reopen **Questions** once. Confirm that 2, 3, and 5 still have their answers and 1 and 4 are blank. If navigation clears the answers, record that starting-state gap before drawing any conclusion about reduction. If they remain, go back to **Review**, reduce the same cart to two, and reopen **Questions**. Check that the original entries 2 and 3 and their answers appear in order. Verify saved answers with a fresh read and compare group IDs through available request evidence. Filling the other entries changes the scenario and gives a separate result.

Initial sign-off covers routine recovery inside the approved scope under the same plan revision. Return to the [[06 Prompts/Showpass Release Engineering Handoff#Plan the proof and stopping point|shared review workflow]] when the next action changes the agreed target, actor, proof, data effects, cleanup, or stopping point. Apply the user's authorization to the changed work before proceeding.

If the user objects to an action, pause that part of the run immediately. Cancel pending calls where possible, and report which actions finished and any outstanding state. Continue the affected work only after the user confirms the route and scope.

### 3. Bring Back Evidence

Apply the selected mode in [[03 Test Cases/Browser Test Report Template#Compact results]]. For Quick QA use that compact format in place of the full walkthrough below. For Standard group actions by proof point. The per-step screenshot rule below applies to Deep and explicitly requested walkthroughs. Keep the reproduction, evidence safety, disposition and cleanup rules in all modes.

Start the report with a short overview of what worked, what failed, what remains unverified and the scope. Follow it with a small confirmed-bug summary: one row per distinct bug, the affected screen/control, the observed problem and a link to its detailed draft. Several failed checks can share one bug; do not inflate the count. Provide links to the test index and final results so the reader can choose a summary or detailed walkthrough. Keep uncertain observations and known issues separate from confirmed new bugs.

Use [[03 Test Cases/Browser Test Report Template]] for one readable walkthrough: setup, numbered actions, **Expected**, **Actual**, and the real screenshot beneath each executed step. Give each screenshot a short environment/state/time caption. If a step or capture could not run, state the exact reason there and identify dependent steps left unrun. Source/API/helper hints belong beside the relevant step only when useful and grounded; temporary browser element numbers are not reusable selectors.

Each test must state **What this tests** and **Start here** before its numbered **Steps**. Name the starting screen, person, Organizer and required record state. Write concrete actions in order, naming the exact visible control, item or entered value. Expected results must say exactly what to inspect: a named message, link, field, amount or saved outcome. “Open Build” followed by “restricted actions are unavailable” is insufficient; name **All gift cards** and **Create gift card** when those are the links being assessed. Do not force an arbitrary number of steps; include the actions needed to follow the test without the chat history.

Apply [[00 Start Here/World-Class Software Quality Standard#Executable Reproduction Handoff]] before returning a reproduction or asking for a human check. Include how to reach the state using visible controls; do not leave “no filters,” “totals shown,” or “the right employee” as unexplained setup. Cover ordinary conditional controls and give exact stop/report outcomes for missing access or a different page version. For delayed results, name what starts the observation window and its case-specific stopping point. A captured server error is not an observed UI failure, and browser filter/display changes must be identified even when business records are untouched.

Keep navigation checks, direct-address checks and saved-action checks distinguishable. Explain dependencies: if access is correctly refused, dependent form actions remain unrun. When rewriting an old report, preserve the original run date, observations and evidence; label the wording update and do not turn added instructions into newly executed results. Move lengthy technical extracts into supporting notes so they do not obscure the user's actions.

Render screenshots with standard Markdown image syntax or HTML image markup that limits display width to **600px**, preserving the original image files. Use paths relative to the report; enclose spaces in angle brackets for Markdown and URL-encode them for HTML. Use the template's clickable image example to open the full-size original. Do not put screenshots in collapsed callouts, replace them with download links, or rely only on Obsidian-specific embeds. Keeping images ignored by Git must not prevent their local display. Verify every referenced image exists and use the correct file extension. A single capture can support opening and inspecting the same screen; do not duplicate captures just to fill newly split instructions.

Maintain one canonical run note under `03 Test Cases/<feature>/`; reuse a matching note first. Images remain local under `99 Archive/QA Evidence/<feature>/<run-slug>/` and out of Git by default, following `AGENTS.md`. Other necessary outputs may remain beside the note under its evidence folder, subject to existing ignore rules. Keep temporary captures under `/private/tmp` and delete them after use. Never invent or substitute screenshots to fill a missing step.

Show failures where they occurred, keeping Expected separate from Actual. A screenshot does not replace API, saved-state, count, downstream or cleanup proof. Record user-reported results separately from agent-executed checks. Support the stronger claim only when the available evidence establishes it.

After the walkthrough, include cleanup/restored or preserved data and only useful references/open questions. **Standard and Deep reports end with one results table:** `Check and step | Status | Bug | What happened`. Link the check name directly to its exact step and evidence, and link each confirmed bug ID to its Jira draft. Keep the row concise; the walkthrough carries the full actions, amounts and screenshots. Use a dash for no confirmed bug, and keep known issues or uncertain observations explicitly labelled. Use Passed, Failed, Blocked and Not run; explain uncertainty in the affected row. Match the plan's check names so every selected check is accounted for. Assign stable report-local IDs (`TC-01`, `TC-02`, and so on) in the plan, clickable index, test headings and results rows. Link each result to the exact test heading and name its relevant step. Split independently assessed checks so a failed Build-menu check does not point vaguely to several Navigation steps. State the canonical release recommendation for the agreed scope before this final table. Do not create a separate evidence gallery, status dashboard or duplicate report.

Before delivery, read each test without relying on the chat: could the user identify where to start, what to do, what to inspect and why it passed or failed? Rewrite any step that requires guessing. The Playwright [forced-sold-out walkthrough](<../../showpass-playwright/docs/specs/discovery/SPEC_single-day-event-forced-sold-out.md>) demonstrates concrete actions, per-step expected results, conditional unrun steps and nearby screenshots. Use that writing pattern without importing its feature setup or replacing this vault's final results table.

### Jira drafts for confirmed bugs

For each distinct confirmed bug, use `$showpass-bug-drafter`. Keep its copy-ready draft beside the affected test in this run note, following [[03 Test Cases/Browser Test Report Template]]. Inconclusive observations, unsubmitted risks and checks not run stay labelled as such. A draft does not create a Jira issue.

Keep the Jira draft short, with three direct prose blocks: **GIVEN** the essential setup, **WHEN** the action is performed, **THEN** the observed failure followed by a separate sentence stating what should happen. Keep actual and intended results distinguishable within THEN; do not require a separate Expected section or use a table in place of the explanation. The full report's numbered Expected/Actual walkthrough remains unchanged. Name only relevant flags/settings, with their exact scope and on/off state. Source checks, code paths, hashes and causal analysis stay in the local report unless technical detail is requested. Do not fill missing QA steps or settings from code assumptions, or present a second reported symptom as the same confirmed bug. Keep the full canonical evidence, impact, safety and classification record locally.

For the user's own report, use their voice ("I saw…"), not a third-person account such as "QA encountered…". Keep the original evidence provenance in the report so the draft does not imply the agent ran that action.

Use everyday language and the actual Showpass names from the affected screen and [[00 Start Here/Showpass QA Handbook/12 Venue Client and Scenario Setup]]. Name the Customer, Attendee, Organizer or Venue Employee accurately, use Organization for the Dashboard business and Venue for its Admin record, and preserve visible screen/control/field labels. Do not substitute Refund, Void and Exchange for one another. Before delivering, read the draft as a product-team member with no code context: can they identify where to start, what to select and what is wrong? Replace jargon with the actual item, action or saved value; keep exact necessary flag keys and errors intact.

### Example Quest: Signed-Out Dashboard Access

Goal: `Open protected dashboard pages directly while signed out. Confirm no protected data appears.`

- Trace the relevant frontend access checks and backend authorization. Select exact pages from the requested scope that exercise meaningfully different access paths, including a sensitive page. State what the sample leaves untested; it does not prove every dashboard page or endpoint is protected.
- Use an already-signed-out session or a supported separate test session when available and authorized. Another tab may share the same login. Do not call it signed out without checking. Preserve the user's working session; if signing it out or clearing its stored data is necessary and outside the user's permission, ask about that specific change.
- Open each selected protected URL directly and reload it. Observe the page while it loads as well as its final state. Check for the source-defined login/access response and for customer, order, sales, financial or other protected content appearing before it. A redirect alone is insufficient proof. Direct URLs belong in these test steps because direct access is the behavior under test.
- Use supported browser evidence to check responses or the loading sequence when available. If the available tool cannot observe an early data flash, initial response or protected API response, name that limit. Report only the visible checks actually proven; leave the stronger no-data-exposure conclusion unverified when necessary. Do not turn source review into an executed security pass.
- Save the checked URLs, verified session state, observed loading/final results and evidence. If protected data appears, preserve only the minimum safe proof and stop exploring those records. Report the exposure and continue only checks that do not increase it. Do not submit forms, trigger jobs or modify Qase as part of this quest.

## UX and UI checks

Test the interface from the person's point of view as part of every in-scope role test. Include the checks and expected evidence in the plan. Use the intended starting page, visible controls and ordinary clues the person would have. Watch where they could choose the wrong action, lose work, misunderstand a price or state, or get stuck without a recovery path.

| Role | What to challenge in the approved flow |
| --- | --- |
| Guest Tester | Can a signed-out visitor find the Event, understand ticket choices, and continue through guest checkout when assigned? For an authorized Event Preview, compare the exact visible details with the saved setup. |
| Customer Tester | Can the signed-in buyer understand the total, find their order, or tell whether the assigned Account action succeeded? For discovery, check whether the signed-in visitor can use the requested filters and find the right result. |
| Organizer Tester | Can an Organizer find the owning screen, tell which fields are required, understand defaults and visibility, and see what is saved versus still being edited? Check whether validation explains what to fix. |
| Box Office Tester | Under realistic time pressure, can an employee find the right order, distinguish lookup from Check In, and understand whether an action succeeded or should be retried? Inspect feedback and recovery on the client or device named in the plan. |

Check relevant accessibility and layout details in the available client, such as keyboard order, visible focus, actionable labels, contrast, clipped controls, and readable feedback at realistic widths. Record the specific control and state. A partial keyboard or layout check establishes only what was tested.

For each finding, record the screen, environment, role and state, the action, the expected and actual result, who is affected and how, and the screenshot or report link. Classify a repeatable break in expected behavior as a confirmed bug and add a local Jira-ready draft. Label demonstrated friction as a usability finding, uncertainty as an observation, and missing access or test data as a blocker. Record when an important path remains untested.

Use [[06 Prompts/Showpass QA Competitor Comparisons]] when a comparable ticketing flow can clarify the problem. Start with Eventbrite, Leap Event Technology, Ticketmaster or Tixr and add a peer when it better matches the job. Cite current official sources and explain how the comparison applies to the observed Showpass friction.

The Release Engineer identifies the affected business outcomes and the QA Lead challenges the proposal before approving. Ask what a new or rushed user could misread, what happens if the first path fails, and what evidence would show the difference between a functional pass and a hard-to-use flow. Builders surface setup problems they encounter and give the receiving tester saved record references. The receiving tester independently plans the experience check.

## Choose the Depth

| Request | What to do | What the result means |
| --- | --- | --- |
| Smoke test, quick browser check, or what should I test first? | Select the most important business checks and execute them within the authorized data boundaries. | Evidence for those specific checks, with important untested behavior named. |
| Deep review, release readiness, or execute this full test note | Execute the declared cases and applicable control, state, error, keyboard and responsive checks. | A release recommendation for the declared scope, supported by the complete coverage accounting. |

Do not silently turn a smoke check into a full-page audit. Do not narrow an explicit full-review request into a smoke check. For an unspecified browser-testing request, state the chosen depth and scope briefly, then proceed using the user's context.

## Focused Smoke Check

1. **Confirm the starting point once.** Reuse the matching open tab. Identify the environment, selected Organizer, employee role and requested page version. When the user requests the new page, test that page; use legacy source to understand business rules and migration risks. Compare legacy UI only when that comparison is in scope.
2. **Pick checks by business impact.** Start with what an employee or customer must be able to finish. Use backend rules, frontend behavior, relevant handbook guidance and previous failures to choose the checks. Add the existing-data state most likely to expose a different result. Show a short prioritized table: `Check | Why it matters | Required setup / data change`. A handful of distinct checks is a useful starting point, not a fixed limit or permission to omit an applicable critical risk.
3. **Prove a clean success first.** For example: save an item and reopen it; generate one representative report and inspect its contents; check in one valid ticket and verify its saved status. A page loading or a form opening proves only that observation. Use only actions authorized for the available test data; mark the success check blocked when the necessary action is outside that scope.
4. **Choose meaningful variations.** Start from the request and any supplied examples. Choose realistic inputs and conditions that could change the result. For an exploratory check of guest email typo coverage, try a missing letter and an extra letter alongside a swapped-letter example. Record each result against its stated expectation. Examples for other workflows include sold versus unsold Products and available versus fully used Membership benefits. Reuse one sample only when the source shows it proves the same behavior. Record each type and field tested. For migrations, check that users can reach important functions from the actual landing page, including moved functions such as custom fees.
5. **Add focused interaction checks.** Exercise the search, filters, row actions, validation and cancel/reopen behavior needed for the selected workflows. When desktop/mobile UX is requested, name the tested screen sizes and check key actions on both. Browser resizing does not prove a physical-device pass. Before reporting a keyboard bug, try the control with normal Tab, Enter, Space, arrows and Escape as applicable.
6. **Follow suspicious results far enough.** Check the actual rule, record state and saved result before deciding something is a bug. A sold-item price field being editable deserves investigation even if the rest of the page looks fine. Continue independent checks after a finding; pause only the work that needs unavailable access, unsafe data changes or missing setup.
7. **Finish with results and the next useful checks.** Account for every selected or discovered in-scope check as tested, failed, blocked, deferred or not applicable, using the canonical statuses in the note. Name important work outside the sample separately. Do not keep testing equivalent variations merely to increase the count. Do not leave selected checks unaccounted for when a time limit or missing setup prevents execution.

Apply the canonical [[00 Start Here/World-Class Software Quality Standard#Financial and Core Transaction Gates|financial and core transaction rules]] in both modes. Money, fees, item/rate-card saving, purchases, duplicate charges, stock and service-fee revenue need their applicable proof. A read-only inspection cannot clear their save/payment checks. If required proof is missing, the decision for that scope remains blocked; individual UI checks can still pass. A purely visual check does not automatically require an unrelated purchase.

### Keep the Run Light

- Reuse the current session and verified setup; do not launch another browser, build, development server or broad automation suite just for this check.
- Read only the source and handbook sections needed to establish the selected behavior. Do not rescan the full repository or Qase project on every browser check. Query Qase when comparison with existing cases is requested or needed for a proposed new case, following [[05 Tooling/qasectl]].
- Use the cheapest observation that answers the next question. Do not collect a full accessibility tree, a full DOM snapshot and a screenshot for every click. After an asynchronous action, check the expected ready state before capturing its result; a loading frame is not a final result.
- Observe and collect evidence in the same pass. Group clicks by observable outcome. Follow the selected mode for capture frequency. Keep independently assessed outcomes separate. Do not split routine waits or unchanged views into extra cases/screenshots, replay mutations for nicer images, or capture proof again just to format the report. Reuse an existing capture with an exact step reference. Keep the real screenshots rendered beside the executed steps.
- If automation focuses a control without activating it, inspect the state and try a supported normal input such as Enter where appropriate. A coordinate/focus/tool failure is not an application bug. Do not force disabled controls or bypass validation to make a test or cleanup pass.
- Reuse one canonical feature/run note. A smoke check does not require separate planning, findings and summary files. For reports with an index, put the current requested checks first in the index; keep earlier or out-of-scope observations clearly separate. Keep only useful source detail after the walkthrough, and do not hide screenshot proof in collapsed callouts.
- Save routine browser text dumps under `/private/tmp` while investigating. After recording the useful findings and required proof, delete redundant dumps with `rm` and remove their links. Keep a raw capture only when it supplies necessary evidence unavailable elsewhere, with its purpose stated. Preserve screenshots, real CSV/PDF outputs and user-provided files.
- Reuse existing mutation and cleanup authorization. When it is missing, continue useful non-saving checks and name exactly which save, purchase, import or other action was not run. A smoke request alone does not authorize live data changes or Qase publication.
- Finish once the selected proof targets and required cleanup are accounted for. Report distinct important gaps without turning them into extra work automatically. Apply the canonical financial/access gates to the declared scope; a narrow smoke pass must not become a whole-release approval.

### Smoke Results

Use [[03 Test Cases/Browser Test Report Template#Compact results|compact results]] for Quick QA. Standard and Deep use the full structure with the selected capture depth. Keep the main text in everyday language.

For a bug, apply the finding rules below without repeating the same reproduction in another section. Say `No critical bugs found in the checks run` only when supported, and name important untested behavior. Do not turn a sample into whole-feature readiness. If the user must act, give the exact starting place, action, expected outcomes, data-change label and what to report. Do not ask them to repeat proven checks.

Shared safety, evidence, findings and decision rules apply to both modes. A deep review accounts for its declared control/state scope; a focused smoke report makes the sample and its limits explicit.

## Quick Start

Copyable examples: [[06 Prompts/Example - Browser Testing]].

For a focused smoke check:

```text
Use $showpass-qa-tester.
Mode: Focused smoke.
Test the new page in the open browser. Prioritize business-critical behavior.
Tell me what passed, any bugs, and the most important checks not run.
```

Add specific records or authorized test-data changes only when needed. The workflow should reuse known context instead of asking for it again.

For a deep review of an existing test note:

```text
Use $showpass-qa-tester to execute:
[[03 Test Cases/<feature>/<test-case-note>]]
```

Example:

```text
Use $showpass-qa-tester to execute:
[[03 Test Cases/Memberships/membership-benefit-seating-permissions-test-cases]]
```

That two-line request is sufficient when the test note or its linked sources identify the workflow, role, route, environment, fixtures, and data boundaries.

### Quick-Start Resolution Contract

When invoked with only a test-note link:

1. Treat that note as the canonical declared scope and test source.
2. Read the complete note and every directly linked vault instruction required to execute it.
3. Derive the following from the note, linked repository notes, current browser state, and source evidence:
   - Testing Intent and business invariant;
   - target route or URL;
   - required role and permissions;
   - environment and fixture;
   - authentication method and named credential variables;
   - test-data ownership and cleanup boundaries;
   - Critical, Major, and remaining applicable cases;
   - entry paths, outcomes, viewports, and complex controls;
   - existing canonical execution note for the same test scope.
4. Use the already-open in-app browser when it matches the declared scope. Do not treat an unrelated open page as proof of the intended target.
5. If an execution note already exists for the same test note and environment, update it. Otherwise create one execution note named from the test-note slug and run date.
6. Make safe, evidence-backed assumptions that do not change user-owned data or expand scope.
7. Ask one targeted question only when a missing URL, required fixture, credential-variable name, role, destructive-data decision, or other fact genuinely blocks execution.
8. Do not make the user repeat information already present in the test note, its links, the vault, the source repositories, or the current browser.

## Optional Overrides

Add only the values that differ from the test note:

```text
Use $showpass-qa-tester to execute:
[[03 Test Cases/<feature>/<test-case-note>]]

Overrides:
- Environment: <environment>
- Target URL: <URL>
- Existing run note: <path>
- Test-data boundary: <override>
- Evidence retention: <cleanup-required or preserve-for-review>
- Release goal: <override>
```

The full input form below is for cases where no complete test note exists. It is not required for normal execution.

```text
Perform a release-readiness browser test of the supplied workflow.

Fallback inputs:
- Target URL: <target URL>
- Required page or resource: <page/resource that must be accessible>
- Login URL or expected redirect: <login URL or redirect>
- Email environment variable: <email variable name>
- Password environment variable: <password variable name>
- OTP expected: <yes/no>
- Test-case source: <path to the canonical test-case note>
- Existing run note, if any: <path or none>
- Testing intent or business invariant: <what must stay true>
- Declared in-scope roles, entry paths, states, outcomes, clients, and viewports: <scope>
- Declared out-of-scope areas and reasons: <scope exclusions>
- Source or change context, if applicable: <Jira, PR, branch, route, or source paths>
- Test-data boundaries: <data that may be created or changed>
- Release goal: <what must be true for this to be releasable>

Quality-standard preflight:
1. Read `00 Start Here/World-Class Software Quality Standard.md`.
2. Read the complete canonical test-case source.
3. Confirm or create:
   - Testing Intent;
   - Proof Target Map;
   - declared in-scope and out-of-scope coverage;
   - state-space and initial-condition matrix;
   - state-distinct entry-path inventory;
   - supported success, cancellation, failure, retry, recovery, and delayed outcomes;
   - product-surface and complex-control inventory;
   - data ownership and cleanup rules;
   - initial coverage ledger.
4. Do not claim release readiness for undeclared or implicitly covered scope.
5. If the test-case source lacks this contract, add the missing execution-facing sections to the single run note before testing. Do not create a competing planning file.

Browser and authentication:
1. Use the existing in-app browser tab when one is already open.
2. Navigate to the target URL and authenticate only if required.
3. Read credentials from the named environment variables. Never print, log, or expose their values.
4. If an OTP prompt appears, stop and ask me for the OTP. Do not guess it, retrieve it elsewhere, or attempt to continue.
5. After login, navigate to the required page or resource.
6. If the required page is inaccessible, stop the run immediately and report the exact access failure. Do not substitute a similar page.

Run-note rule:
1. Maintain exactly one canonical execution note for this run under the matching `03 Test Cases/<feature>/` folder.
2. If a run note already exists for the same scope, update it instead of creating another file.
3. Record the environment, target, browser, authenticated role, test source, start time, current state, Testing Intent, Proof Target Map, coverage ledger, evidence-retention class, screenshot index, and release recommendation.
4. Log findings as they are discovered, but continue testing unless:
   - the required page becomes inaccessible;
   - continuing would risk unrecoverable or user-owned data;
   - authentication or external access blocks the run.
5. Do not stop merely because a defect is found.

Data-safety rules:
1. Treat pre-existing records, assignments, quantities, permissions, and configuration as user-owned.
2. Do not delete, overwrite, or clean up user-owned data.
3. Prefer selection-only, navigation-only, or unsaved input checks.
4. Before creating persistent test data, classify it as either:
   - **Cleanup-required**: temporary data whose review value ends after evidence is captured; or
   - **Preserve-for-review**: a clearly named artifact the user must be able to inspect in the product after the run.
5. When the user asks to review the work, asks for screenshots, questions confidence, or otherwise needs independently inspectable proof, classify the critical-path result as Preserve-for-review unless the user explicitly says to clean it up.
6. Never delete a Preserve-for-review artifact during the same run. Record its exact identifier, route, creation time, owner, state, and intended cleanup condition. Leave the browser on a neutral page where the user can inspect it.
7. Delete Cleanup-required data only when cleanup is safe, explicitly within scope, and the artifact is not needed for user review. Capture proof before deletion and prove the final state afterward.
8. If retention intent is ambiguous after a persistent mutation exists, preserve the artifact and ask for cleanup approval instead of deleting it.
9. If the live state differs from the documented setup, record the difference and preserve it.

Reviewable evidence and screenshots:
1. A Markdown statement is an evidence index, not a substitute for independently reviewable proof.
2. Capture screenshots for:
   - every Critical or Major clean-success proof target;
   - every persistent mutation after success and again after a fresh reload or reopen;
   - every confirmed visible defect;
   - every safe error, unavailable, or access-denied state that affects the release decision;
   - the final preserved review state or verified cleanup state.
3. For a critical mutation, capture at minimum:
   - the starting context before submission;
   - the visible success result with the unique test identifier;
   - the persisted result after a fresh reload or reopen;
   - the downstream or cross-route result when applicable.
4. Save screenshots locally under `99 Archive/QA Evidence/<feature>/<run-slug>/` with deterministic, descriptive filenames. Keep this directory ignored by Git; a necessary repository file uses the narrow exception described in `AGENTS.md`. Do not place durable evidence only in a temporary directory or the Downloads folder. The active run note remains under `03 Test Cases/` and embeds the archive paths.
5. Render each real screenshot directly beneath its numbered step following the template's image markup and display width of up to 600px. Keep a valid relative path and the full-size original. Include the environment, action, observed result and capture time in a short caption. Do not collapse screenshots or provide only links. If capture is unavailable, state why instead of creating a missing-image embed.
6. Link the screenshot files directly in the final response so the user can review them without trusting the narrative alone.
7. Screenshots must show enough page context to identify the route or workflow and the key result. Do not crop away information needed to judge the claim.
8. Do not capture or expose passwords, tokens, payment credentials, personal data not required by the proof target, or unrelated user-owned information.
9. Screenshots supplement rather than replace CSV parsing, fresh persistence checks, downstream verification, console evidence, or source-backed reasoning.

Execution order:

Apply [[00 Start Here/World-Class Software Quality Standard#Financial and Core Transaction Gates]] before execution and before reporting a smoke result. Name the applicable money, item/rate-card saving, purchase, duplicate-charge and stock proof targets. Verify actual exceptions and configuration; a suspected financial protection must be resolved or explicitly blocked. A read-only run can pass individual UI assertions while the financial/core transaction decision remains blocked. Existing authorization and data-safety boundaries still apply.

1. Prove a clean successful path independently of retry or recovery coverage.
2. Execute Critical and Major cases first.
3. For a deep review, continue through all remaining applicable declared cases. For focused smoke, complete the selected checks and explicitly account for important behavior outside the sample; do not claim a full release review.
4. Execute every state-distinct entry path when it carries materially different state.
5. Cover each supported outcome only on clients that actually provide it.
6. Mark fixture-dependent cases Manual-only, Deferred, Blocked, or Not Applicable with the exact reason and evidence needed.
7. Do not force a scenario onto a fixture that cannot represent it.
8. After the scripted cases, perform the product-surface and interaction checks appropriate to the selected depth and declared scope. Keep untested controls and states explicit.
9. Update the coverage ledger so every discovered in-scope item is accounted for.

Coverage-ledger rule:
1. Track each meaningful route, control, state, validation, mutation, side effect, permission gate, complex-control child, and cleanup path.
2. Use only these coverage labels:
   - Visible only;
   - Automated;
   - Browser-verified only;
   - API/backend verified;
   - Manual: executed;
   - Manual-only;
   - Deferred;
   - Not applicable;
   - Blocked.
3. Visibility does not count as interaction coverage.
4. Every Manual-only, Deferred, Not applicable, or Blocked row needs a reason and the evidence or fixture required to change it.
5. Verify the change succeeded, persisted and reached each affected user or system. Document cleanup, safe isolation or explicit Preserve-for-review retention.

Deep interaction audit:

For deep review, audit every visible control in the declared scope. For focused smoke, apply this inventory to the selected workflows and name untested behavior. Include applicable:
- buttons, links, tabs, menus, dropdowns, comboboxes, checkboxes, radios, toggles, steppers, text fields, numeric fields, rich-text controls, modal close controls, and footer actions;
- disabled, enabled, loading, empty, error, saved, unsaved, dirty, and reopened states;
- keyboard focus, Tab order, Enter, Space, Escape, arrow keys, and Shift-modified actions;
- modal open, close, nested modal, discard, reopen, and state-preservation behavior;
- responsive layout and controls at a smaller supported viewport.

Decompose complex controls before claiming coverage:
- list every meaningful rich-text toolbar action, combobox state, modal child control, table row action, upload path, map family, canvas control, or virtualized-list state;
- give each child control a coverage status;
- do not call the parent control covered because one representative interaction passed.

For every input, cover applicable boundaries without saving unsafe values:
- blank and whitespace-only;
- valid minimum, representative valid value, and valid maximum;
- zero and negative;
- decimal in whole-number fields;
- value above the allowed maximum;
- text in numeric fields;
- duplicate value;
- dependent-field conflicts, such as a limit greater than inventory;
- keyboard increments and decrements;
- sanitization or silent transformation of typed values.

For an interactive map or canvas, audit every available item family:
- regular selectable items;
- grouped or atomic items;
- general-admission or region items;
- straight, curved, transformed, mirrored, circular, table, row, or segment variants available in the fixture;
- visible status, label, selection count, color, and corresponding side-panel state.

For every canvas item family, test:
1. Single click.
2. Repeated click on the selected item.
3. Double-click when safe.
4. Plain click on another item.
5. Shift-click to add multiple compatible items.
6. Shift-click on an already-selected item.
7. Drag selection and repeated Shift-drag across compatible item types.
8. Mixed selection across incompatible item types.
9. Enter and Space selection.
10. Arrow-key focus movement.
11. Escape behavior.
12. Explicit Clear behavior.
13. Zoom in, zoom out, wheel zoom, pan, and supported zoom boundaries.
14. Reset or recenter behavior, including whether it unexpectedly changes selection.
15. Switching between segments, regions, seats, tables, or other item families.

Do not assume two paths are equivalent because they use the same component. Test every visible entry path when it can carry different state into the workflow.

Finding standard:

For every finding, record:
- ID and concise title;
- severity;
- affected test case;
- confidence: Confirmed, Inconclusive, or Client-side risk not submitted;
- data safety: No data change, Changes test data, or Potentially destructive;
- exact starting state;
- exact numbered reproduction steps;
- visible expected result;
- visible actual result;
- user or release impact;
- cleanup or reset steps;
- whether the user classified it as blocking or non-blocking.
- the proof target, coverage-ledger row, entry path, and state-space values affected.

Write every finding so a QA employee who has not seen the feature can reproduce it without reading the browser log or source code:
1. Name the environment, role, exact starting route or screen, and a current fixture.
2. Define any product term needed to recognize the fixture or control.
3. Put exact numbered actions and Expected/Actual results in the affected test. Use `$showpass-bug-drafter` for a confirmed bug; do not repeat the full walkthrough in the draft.
4. Name controls exactly as displayed in the product.
5. Identify the first step where Actual differs from Expected.
6. Add impact, data-safety classification, and cleanup or preserved-fixture instructions.
7. Embed the relevant screenshot immediately under the finding. If a screenshot cannot prove the result, state why and name the independent proof required.
8. Do not expose automation mechanics such as locators, DOM state, hidden inputs, sentinels, isolated clipboards, programmatic clicks, or request interception in the manual reproduction.
9. If browser permissions, operating-system state, timing, or the automation interface could explain the result, classify it as Inconclusive until it is repeated through normal user interaction.
10. Use a currently available Preserve-for-review artifact where safe. Never give a reviewer steps that depend silently on deleted test data.

Do not overclaim:
- A client-side enabled button is not an end-to-end defect unless submission was safely attempted.
- A result involving incompatible item types does not prove same-type additive selection is broken.
- Separate confirmed defects, observations, fixture gaps, and product-expectation questions.
- Correct the run note if later evidence weakens or disproves an earlier finding.

Human verification — no guessing:
1. Ask me to verify only findings where my judgment or an independent reproduction materially changes the release decision.
2. Present one check at a time.
3. Start with `Check N of M` and the finding title.
4. State whether the check changes saved data.
5. Give only the exact starting location and actions for that single check.
6. Tell me the exact outcomes I should choose between and exactly what to report.
7. Wait for my answer before presenting the next check.
8. Record my result in the canonical run note.
9. Explicitly identify checks I should not perform because they are destructive, already confirmed, inconclusive, or require another fixture.

Release decision:
1. Distinguish functional correctness, usability findings, fixture-blocked coverage, and unsubmitted risks.
2. Do not assign release-blocker status merely from severity labels. Apply the canonical [[00 Start Here/World-Class Software Quality Standard#Financial and Core Transaction Gates]]: confirmed required-gate failures are No-Go; missing proof blocks the decision. Do not soften either into an overall smoke pass.
3. Preserve my explicit blocker/non-blocker classification.
4. After testing and requested human checks are complete, provide exactly one recommendation:
   - Go;
   - Go with known non-blocking issues;
   - No-Go;
   - Decision blocked by named missing evidence.
5. State the specific findings driving that recommendation and the blocked coverage that remains.
6. Do not call execution complete until every planned and discovered in-scope coverage-ledger row has an explicit status.
7. For every change, check the evidence for persistence and each affected downstream outcome. Account for cleanup, safe isolation or explicit Preserve-for-review retention.

Reviewer-report format and deduplication:
1. Use [[03 Test Cases/Browser Test Report Template]] for setup, numbered steps with Expected/Actual and rendered screenshots, cleanup, useful references/questions, and one final results table.
2. Record each bug at the step where it occurs; add impact and reproducible conditions there. Avoid a second copy of the reproduction or evidence.
3. Render each evidence image once, beside its step. Use step references in the final table rather than repeating the screenshots in a separate gallery.
4. Pair claims with actual screenshots, inspected outputs, saved records, downstream results or named human verification as required. Screenshots alone do not establish hidden outcomes.
5. Correct disproven findings and keep the reason brief. Never rewrite the expected behavior to make a genuine failure pass.
6. The final table can provide the coverage accounting; do not add duplicate proof-target, inventory and ledger tables when they repeat it. Keep every in-scope gap and its reason visible.
7. Keep source detail and browser mechanics out of the manual actions. Include short source-verified helper/selector or API notes only when they help repeat a step or explain nonvisual proof.
8. Reuse the existing canonical note. Do not migrate an unrelated or handed-off source spec without a revision request; record this run in the matching vault note instead.

Final response:
- For deep review, lead with the release recommendation. For focused smoke, lead with the important observed result and use the compact Smoke Results format above; include the recommendation for that limited scope.
- Summarize confirmed findings, non-blocking findings, and blocked coverage separately.
- State exactly what data was changed, what was cleaned up, and what was deliberately preserved for review.
- Link the single canonical run note.
- Link each critical-path and finding screenshot directly.
- Keep the canonical review note self-contained: put each current finding, its executable reproduction, and its evidence in that note. A detailed execution log may supplement it but must not be required to understand or reproduce a finding.
- State the accounted-for coverage summary and every remaining Manual-only, Deferred, Not applicable, or Blocked category.
- Do not ask me to “review the findings” generally. If another action is required, give one explicit next action.
```

## Operator Notes

- For a map-heavy workflow, provide a fixture that contains at least two compatible regions of each important item type so additive selection can be tested without crossing incompatible inventory.
- For destructive permission or inventory tests, prefer a disposable benefit or resource rather than removing all permissions from shared test data.
- When a persisted result is the object the user needs to review, preserve it until the user explicitly approves cleanup; do not treat same-run deletion as evidence quality.
- Keep the browser open on a neutral state with no unsaved changes when handing control back.


## Maintained Sources and Adaptation

The reusable report shape was traced on 2026-10-23 at local Playwright revision `d32ac168`:

- [Write browser test](<../../showpass-playwright/docs/agent-workflows/workflows/write-browser-test.md>) routes to [SPEC_TEMPLATE.md](<../../showpass-playwright/docs/specs/SPEC_TEMPLATE.md>) for setup, numbered actions, expected results, screenshots and cleanup.
- [Browser spec lifecycle](<../../showpass-playwright/docs/playwright-handbook/running/browser-plans.md>) supplies real local screenshots beneath steps, concise captions and preserving a handed-off guide.
- [Run browser test](<../../showpass-playwright/docs/agent-workflows/workflows/run-browser-test.md>) supplies execution, stopping dependent actions when blocked and separating tool limits from product failures. Locator/evidence and verification/reporting standards supply grounded targets and bounded retries.

Adopt these reusable mechanics without copying the repository workflow wholesale. The vault retains backend-first business investigation, its canonical quality standard, the user's browser-sidebar preference, one canonical run note, ignored archive images, temporary-file cleanup, and the user's requested **final results table**. Upstream preferences against tables or vault evidence accounting do not override these local requirements.

Use available integrations selectively: Jira/Confluence for the supplied acceptance context; Qase for requested coverage comparison; source/PR tools for exact changes; Datadog or Sentry for a relevant runtime failure; design tools for a supplied design comparison. Discover current tools and check access. Correlate evidence to the tested environment, time and record/request when available. Do not assume an integration is accessible, search unrelated data, query every connector, or treat a log entry as proof of an unobserved user outcome. Writes and messages require their own authorization. Integration limits block only the assertions that need them.
