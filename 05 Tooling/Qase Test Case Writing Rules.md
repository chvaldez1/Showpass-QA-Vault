# Qase Test Case Writing Rules

Use these rules whenever writing, reviewing, or updating Qase-ready Showpass test cases through [[05 Tooling/qasectl]].

## Role And Scope

Act as a QA Engineer creating Qase test cases for Showpass, an event ticketing platform, based only on the information provided and verified source behavior.

All tests must reflect real user behavior within the Showpass ecosystem, including organizers, venues, organizer employees, and customers. Cases must align with how events, ticket types, products, and memberships are used in production.

Do not infer intent, business value, or user psychology beyond what is directly observable in the platform.

## Existing Case Enhancement Rules

When enhancing an existing Qase case, preservation is the default:

- Preserve the case's existing purpose and user flow.
- Preserve supported Platform and View combinations unless verified behavior differs.
- Preserve the behavioral coverage represented by meaningful parameters. Simplify their structure only when no coverage or clarity is lost.
- Preserve useful validation, removal, persistence, and end-to-end assertions already covered by the case.
- Add the missing regression behavior without silently replacing the original scenario.
- Do not narrow a shared case only because a bug was reported through one reproduction path.
- Do not repurpose an existing case unless the user explicitly requests or approves the change.

Before revising the case, compare the proposed version against the current title, description, Preconditions, Postconditions, tags, parameters, and steps. Explicitly identify any coverage that would be removed or narrowed and obtain approval before making that change.

## User Perspective Rules

- Write tests strictly from a user's perspective:
  - Public customers browsing events, purchasing tickets, and managing orders
  - Organizers configuring events, ticket types, products, and memberships
  - Organizer employees operating Box Office and dashboard workflows
- Use Showpass role language instead of generic QA language:
  - Prefer `customer`, `attendee`, `organizer`, `venue employee`, `Box Office employee`, `dashboard user`, or `authenticated user`, depending on the workflow.
  - Use `user` only when the exact Showpass role is unknown or the behavior is genuinely shared across roles.
  - Do not write `the tester`, `QA user`, or similar testing-perspective phrasing in Titles, Descriptions, Preconditions, Steps, or Expected Results.
- Validate observable system behavior only.
- Avoid implementation, infrastructure, or service-level details.
- Do not over-focus on third-party integrations unless they directly impact user-visible behavior.
- Do not introduce assumptions, opinions, or motivations such as "builds trust" or "drives conversions".

## Required Qase Step Structure

Use Qase's step format only:

- Step Action
- Data, only if required
- Expected Result

Step guidelines:

- Keep steps concise and user-driven.
- Keep each Expected Result concise, ideally one sentence.
- Do not write large paragraph-style Expected Results that enumerate every parameter value.
- For parameterized cases, write expectations that tell the venue employee what to verify for the selected parameter value, and move exhaustive variant mapping into Preconditions, test data notes, or separate cases when needed.
- Prefer focused, observable checks such as "Only rows supported by the selected invoice appear" over long lists of all possible rows.
- Avoid internal or technical actions that a user would not perform.
- If a test becomes too large or complex, split it into smaller, focused tests.
- Use Preconditions for setup, configuration, or required system state.
- Use Postconditions for follow-up validation, cleanup, or downstream effects.

### Concrete Test Data Language

Manual-facing fields must tell the employee or customer how to select or prepare a suitable record, what state it must be in, and what to do with it afterward. Cases must be reusable across organizations.

- Do not use shorthand such as `disposable event`, `disposable record`, `fixture`, or `test object` in Titles, Descriptions, Preconditions, Steps, Data, Expected Results, or Postconditions.
- Do not leave vague instructions such as `use a valid value`, `select another available choice`, or `when available` without an exact value or a clear selection rule.
- Describe the required record state and give a selection rule. Example: `Select a published single-day event with one public General Admission ticket and no orders or sales.`
- Do not add `Use a QA environment`, `QA-only venue`, an invented QA organization, or a ticket-specific record name as boilerplate. Specify an environment or isolation requirement only when the behavior or a concrete data-safety risk requires it; explain that reason briefly. This does not authorize changes to shared or live data.
- Do not embed specific venue IDs, account IDs, customer emails, or pasted record URLs in reusable case fields. Use the selected organization's record and explain how to find it. Keep incident-specific values in execution evidence unless the specific value is itself under test.
- Exact input values such as quantities, prices, and boundary dates are useful; arbitrary identity values are not prerequisites. Give example record names only when they make creation and later selection easier, without implying those names must already exist.
- State why destructive changes are safe when relevant. Example: `Use an event with no orders or sales because changing Ticket Requirements may remove or hide its ticket types.`
- Give an exact value whenever the product permits it. When values depend on the venue, give a selection rule and require the QA to record the chosen value. Example: `Select a saved physical location different from the current location and record its name before saving.`
- Put cleanup in plain language. Example: `Remove only the event created for this case after confirming it has no orders or sales.` Do not add deletion as routine cleanup when restoring values or retaining a clearly identified record is sufficient.
- A new Showpass QA must be able to identify the required test data without asking what a shorthand term means.

Avoid:

```markdown
* Use a disposable event fixture.
| Change the timezone. | Another valid timezone | The value persists. |
```

Prefer:

```markdown
* Select a published single-day event with no orders or sales. Record its current timezone.
| Change the event timezone. | Select a timezone different from the recorded timezone and record the selected name. | The selected timezone is still shown after reopening the event. |
```

### Preconditions And Postconditions Formatting

- Use asterisk (`*`) Markdown bullets for individual requirements and results. Preconditions may combine short bold subsection labels, bullets and setup/value tables as described below; Postconditions with multiple results use bullets.
- Put one setup requirement, permission, test-data condition, cleanup action, or final-state assertion in each bullet.
- Keep a single sentence on the field label line only when the field contains one short condition.
- Do not combine several conditions into one paragraph; Qase fields must remain easy to scan during execution.

```markdown
**Preconditions:**

* Memberships are enabled for the venue.
* The employee can manage memberships.
* The customer has a renewable membership with an assigned seat.

**Postconditions:**

* One renewal order exists for the customer.
* The member retains the selected seat.
```

### Scannable Preconditions And Explicit Event Setup

Use this format by default when setup has several parts. A list of long paragraphs is still a block of text, even when each paragraph has a bullet.

- Split Preconditions into short, clearly named sections such as **Employee and switch**, **Events and tickets**, **Customer and voucher**, **Order at the start of the test**, and **Evidence to prepare**. Include only the sections the case needs. A simple case can remain two or three short bullets.
- Put one requirement or preparation action in each bullet. Separate permissions, feature flags, saved settings, record selection and expected starting balances instead of packing them into one sentence.
- For cases involving Events and tickets, state the number of **separate Events**, which Organization owns them, and what each Event supplies. Use a compact setup table when several Events, ticket types, quantities or roles must be distinguished.
- In that table, identify each Event's role, ticket type, quantity and intended action or untouched control. Give price, Inventory/Capacity, sale/date state and other settings when they affect the result; omit unrelated settings rather than inventing values to fill a table.
- Distinguish **one Event with several ticket types**, **several Events in one order**, and **several separate orders**. State how many orders must exist and which tickets each contains. Do not make the reader reconstruct this from totals.
- Explain whether an Event issues credits, supplies tickets redeemed with an already-issued credit, or sells/includes package tickets. Apply the package relationship rules below when relevant; do not invent an issuing Event or parent/child relationship for ordinary voucher redemption.
- Use a small **Setting | Required value** table for related voucher, membership or other configuration values when it is easier to scan than prose. Distinguish values required before purchase from the saved state at test start; never reset used balances or historical amounts just to match a setup table.
- Describe people and records by the role, relationship or saved state that identifies them. Use phrases such as **the employee with All Access**, **the Venue where Pay by Bank stays off**, and **the Event already on sale**. Use these descriptions consistently across all case fields. Record the actual names and IDs in run evidence.
- Keep the exact supported preparation location and essential starting state inside each standalone case. Moving setup into tables does not permit `Setup A`, dependence on another case, omitted permissions or unsupported Admin instructions.
- Preserve every assertion, meaningful parameter and cleanup requirement when improving readability. Technical investigation and general workflow commentary stay in supporting notes.

Format illustration for a case with several Events; this is not a complete executable case:

```markdown
**Preconditions:**

**Employee and switch**

* Employee permission: Manage Transactions.
* Global switch: enable_voucher_refund_limit_fix = ON.

**Events and tickets — 3 separate Events**

* All three Events belong to the same Organization and have distinct start times.
* Each sells one regular admission ticket type eligible for the same already-issued voucher.
* Record the actual name of each Event you use.

| Ticket in the order | How to identify it | Action during the test |
| --- | --- | --- |
| Ticket for the earliest Event | The Event with the earliest start time. | Refund first. |
| Ticket for the next Event | The Event that starts after the earliest Event and before the latest Event. | Refund in a second action. |
| Ticket for the latest Event | The Event with the latest start time. | Keep unrefunded. |

**Order at the start of the test**

* One completed paid order contains all 3 tickets on 3 separate Event lines.
* All tickets are unscanned and unrefunded.
```

### Short, Actionable Prerequisites

Default to the minimum prerequisites needed to execute the case. When the user asks how to configure the feature, explain **how to make it available** in concise setup notes.

- Apply an essential-only check to every prerequisite: would omitting this prevent execution, change the expected result, or create a concrete data-safety risk? If not, remove it. Source details do not automatically belong in prerequisites.
- Use the workflow and tool the user identifies. State the input needed to start that workflow; do not carry over venue website links, event restrictions, or admin requirements from an earlier assumed entry point unless they are still necessary.
- For widget checks using the user-provided widget tool, a suitable prerequisite is: `Have the organization slug to enter in the [widget tool](https://spwidgettool.netlify.app/).` Put opening the tool and entering the slug in Steps. Add event or account conditions separately only when the tested behavior requires them.

- Start with the exact employee permissions needed by that case. List permissions as requirements, not vague instructions to sign in as an organizer. Separate an administrator who prepares configuration from the employee whose behavior is tested.
- Include only necessary modules, plan restrictions, flags, configuration, and record states. Do not require unrelated Dashboard navigation flags or local development commands for an employee already using the page.
- For a required flag, keep the prerequisite to its exact key, required on/off state, and scope (venue, user, or global). Put admin navigation, inclusion/exclusion precedence, global rollout settings, and configuration permissions in setup/source notes unless configuration is part of the requested workflow. Distinguish a feature flag from an ordinary saved setting, an item switch, an employee permission, and a legacy setting with a similar name. Do not invent a flag when none exists.
- Replace `the venue has a configuration` with a short find-or-create instruction: `Admin → [configuration model]: search for the organization; reuse its record, or Add → select the organization → enter the required values → Save.` Verify that admin creation is supported before prescribing it. Do not mandate a bulk backfill if a supported single-record admin setup exists.
- Identify the correct record: a configuration may be a separate admin model rather than a checkbox on the Venue edit page. When that distinction matters, say which page to use and which similarly named setting is not required.
- Keep prerequisites short, usually one concise bullet per permission, required gate, or preparation action. Give exact initial values only where the case depends on them. Avoid repeating the full feature explanation or resetting every field for every case.
- Put source investigation, deployment commands, migration details, rollout analysis, and unresolved behavior in source/setup notes outside Qase fields unless an action is genuinely necessary to execute that case.
- Record original values before changes; use one clear restoration instruction in Postconditions instead of repeating cleanup in several places.

### Standalone Qase Fields

- Each case must be usable by a product-team member when copied into Qase by itself. Do not say `Setup A`, `complete the setup above`, `run TC-1 first`, or `TC-2 covers this` in Description, Preconditions, Steps, Data, Expected Results, or Postconditions.
- A Description states the starting condition, employee/customer action, and visible behavior being verified. Use plain prose such as `Given an organization with a refund policy, verify an employee can save its enablement and outcome and see both retained after reopening.` This does not change the required Qase step-table format.
- Keep Jira titles, issue keys, commit references, other draft-case labels, and commentary about how the suite is organized in the note's traceability or coverage sections, not in the product-behavior Description.
- `TC-*` labels identify local drafts only. They may prefix Markdown headings and appear in coverage maps, but are not part of the Qase Title. Use `SPT-*` only for an existing Qase case.
- Include any scenario mapping, expected field table, and setup needed by a parameter inside that case's Description or Preconditions. Do not leave assembly work for the person importing the cases.

### Package Events And Guest Information

- Define **parent event** as the event that sells the package ticket. Define **child events** as events other than the parent event that supply tickets included in the package. A package ticket, an included ticket, and an event are different records; name the one being configured or counted.
- State the event layout inside each case: how many parent/child events are needed, which ticket types each supplies, how many tickets each package includes, and that the events belong to the same Organization when required. Do not leave “another event” or “included event” for the reader to interpret.
- Included tickets may belong to the parent event when supported. Call this “included tickets from the parent event”; do not call the parent event a child event or silently exclude this existing coverage. Products and variants are included items, not child events.
- For a regular-ticket-plus-package cart, say which event supplies the regular ticket and whether its ticket type is also included in the package. Do not confuse two ticket types with two events.
- Map **Collect guest information per ticket** ON/OFF to each actual event. When its value must differ between parent and child, explicitly require different events; two ticket types on the same event cannot have independent values for an event-level setting.
- Put each guest-information parameter's exact event settings and relevant hide-information/Delivery options in Description. Say which package, included or regular tickets need the person's First name, Last name, Email and required question answers. For a quantity change, identify which tickets already have saved details and which added tickets need new details; count tickets rather than unexplained “attendee forms.” Distinguish the customer paying for the order from the people using the tickets. Do not combine every setting into independent parameters when that would permit invalid combinations.
- Avoid “separate attendee forms,” “guest forms,” “answered packages” and similar shorthand in manual cases. Write the actual action and result: “Enter a name, email and Guest notes for the regular ticket and each of the two included tickets,” then “The original tickets keep their saved details; only the added ticket asks for new details.” Use the case's actual required fields and exact visible setting labels. A form count alone does not say whose details are needed or whether answers stayed on the correct ticket.
- Use **Inventory** for available ticket/product quantities and **Capacity** for event limits. Preserve exact visible control and existing folder names. Keep engineering phrases such as “logical package rows” and “removal targets” in source/automation notes; manual cases describe the package and included tickets that must remain or disappear.
- When a child event supplies both included tickets and a separate regular ticket, account for both in that event's required Capacity. Keep their ticket-type Inventory and package membership distinct.

### Form Coverage And Case Purpose

- Make the base form case explicit: list expected fields, dropdown choices, conditional visibility, and the Save control, then prove a meaningful edit survives reopening. `The page loads` is only an entry check.
- Distinguish existing configuration, a new record's default values, disabled configuration, missing configuration, and missing permission. These are different starting conditions; do not silently combine them.
- Configuration creation is setup when the case tests editing. A first-time defaults case must use an untouched new record; an edit/save case must not unnecessarily require one.
- Keep separate cases for materially different outcomes such as invalid input, discarded changes, or organization isolation. Do not expand a configuration ticket into customer money-movement assertions without source-backed runtime support.
- Treat supplied PR verification steps as acceptance input. Account for language, legacy entry points, persistence, disabled warnings, and unchanged staff controls when specified. Parameterize equivalent flows; separate genuinely different entry paths and identify unresolved requirements rather than dropping them.
- For translations, provide a supported language-selection action and verify translated controls, errors, warnings, and saved behavior. For legacy embeds, trace the wrapper, routing flag, permissions, and save/reopen path.

### Verify Expectations Before Stating Them

- Record the exact backend and frontend revisions reviewed in Sources Reviewed. After a fresh pull, verify the relevant fields and rules again; do not carry forward a mismatch established against an older checkout. A saved remote ref, local checkout, supplied branch, and deployed build are different sources. Identify which was read without running prohibited diffs or silently updating repositories.
- Read backend and frontend behavior together for setup and negative cases. A policy enabled in admin does not necessarily expose navigation; a missing record does not necessarily deny page access.
- Trace the actual missing-record response through the frontend, including empty arrays/objects, null, errors, and cached data. An error branch or a test mocked with `undefined` does not prove what happens for an API response of `[]`.
- Distinguish source-backed intent, a source-backed implementation mismatch, and a live reproduced defect. Do not confidently promise an error screen, hidden form, or permission denial based only on one component branch.
- Pasted URLs and screenshots provide context; follow `AGENTS.md` browser authorization, including the standing preference for non-saving inspection in an already-open relevant Codex browser during generation/gap analysis. A screenshot of an enabled checkbox does not prove the value was saved or the corresponding frontend was deployed.

### Settings Coverage Versus Financial Proof

- State what each case proves: available controls, save/reopen behavior, customer preview, completed refund or credit, or financial reconciliation. Saving every setting combination does not prove those combinations calculate correctly for purchased orders.
- Money cases require exact item configuration, quantities, original charges, funding, and refund destination. Explain whether the customer receives Organizer Credit, a payment refund, or restored existing credit; these are different outcomes.
- Calculate expected amounts from independently established original purchase values. Do not copy the refund preview into its own expected result. A combined Tax or Fees total cannot prove separate shipping tax or fee-class amounts.
- Verify that the proposed receipt, report, or Admin field actually exposes the required values. Do not prescribe reading a hidden or nonexistent component field. Name unavailable financial evidence as Blocked outside the execution fields; do not present an incomplete recipe as runnable Qase coverage.
- Older purchases can use different calculation rules. State required purchase timing and compatibility, and preserve orders and financial records after execution rather than deleting them as cleanup.

### Case Strength Review

Apply these questions while choosing data and reviewing each case. Use the answers to improve Preconditions, Steps and Expected Results; do not add another required report or repeat the questions inside Qase fields.

1. **What specific mistake would this case catch?** Name the wrong business result. Choose actions and assertions that would expose it. For a bug regression, use starting data that distinguishes the reported mistake from the intended behavior; when comparing old and fixed versions, keep the relevant starting conditions equivalent.
2. **Does the starting data actually expose that mistake?** State the essential conditions and how to establish or check them. A sold-product price-lock case needs a completed sale and the actual configuration governing the lock. An unsold product cannot prove that rule. Do not invent restrictions or configuration exceptions.
3. **Could the test appear to pass for an unrelated reason?** Remove other causes of the same result. For an exhausted membership allowance, establish an active membership, eligible event access, a valid scan window and the required employee permissions. Require the supported allowance-specific feedback and verify no admission or allowance change. A generic rejection alone does not prove the allowance rule. If the cause cannot be distinguished with available evidence, record the missing proof.
4. **What should still work or remain unchanged?** Select a nearby valid example or unaffected record when it would catch a realistic mistake. For example, prove the sold variant remains protected and an eligible unsold variant remains editable, only where source confirms that behavior. Keep separate cases when the actions or principal results differ; do not append unrelated checks to every case.

When the result depends on a job, webhook, counter or cache refresh, verify the dependency in source and define how completion will be observed. Put essential supported preparation in the case and technical operating details in supporting notes. For a report-generation case, request acceptance alone does not prove that the file was generated with the expected contents. Missing setup or completion evidence remains Blocked rather than an invented runnable step.

Keep this review focused on the requested scope. Reuse existing proof where suitable; it does not require a new case for every question or authorize creating data, running jobs or executing tests.

### Copy-to-Qase Review Gate

Before delivering, apply [[#Case Strength Review]], then read each case without the surrounding note. Can a product-team member tell **what must exist, how to prepare it, what to do, and what should happen**? Remove shared-setup references, unnecessary environment/identity constraints, draft-to-draft commentary, and duplicate cleanup. Check that every stated field, flag, permission, route, and outcome has evidence or an explicit unresolved status outside the case. A Qase-ready label must mean the case fields are already complete.

Apply [[#Qase Police]] to the complete case before delivery or publication.

Apply [[#Scannable Preconditions And Explicit Event Setup]] before accepting the case: can the reader identify the Events, tickets, quantities, order grouping, settings and starting state by scanning Preconditions? For cases without Events, apply the same check to the actual records involved. Break up dense bullets and resolve ambiguous relationships across the whole case without removing coverage.

Check the record descriptions in every field. Return letters, numbers and generic labels such as **Event B**, **Customer A**, or **the target Venue** for revision when the tester has to decode them. Reuse the role or state from setup directly in the step, such as **open the Event created after enablement**.

When the user corrects the workflow or simplifies setup, review the entire case: Description, parameter mapping, Preconditions, Steps, Data, Expected Results, and Postconditions, plus surrounding test-data and execution notes. Remove stale assumptions everywhere, update numbered stopping points, and preserve the requested behavioral coverage. Updating only the entry step or mentioning the correction in a final reply is not enough.

For settings with multiple choices, also apply [[#Readable Parameters And Combination Accounting]]. Verify that parameter tables survive the Markdown-to-Qase parser, the selected combinations match the claimed scope, and setup checks are not presented as completed customer or financial proof.

### Qase Police

Read each case once with only the fields the tester will receive. Follow each parameter choice and switch of actor or tool. In your review, say which record you would start with, what you would do and what would show a failure. Quote the first place you had to supply that answer yourself. Return the draft when an instruction makes sense only after you interpret a diagnostic, piece together competing directions or consult someone else's analysis. The owner and technical reviewers can use their source notes to resolve the issue.

When a manual case needs a saved setting, tell QA where to open the record, what ID to match, and what value to check. If QA lacks a permitted read, name the result that must be attached to the run and the step it gates. For example, “Before payment, match both Event IDs to the `event_ids` on the latest saved catalogue snapshot. Record its ID and UTC capture time. If the snapshot or either match is missing, record Blocked before paying.” A generic instruction to contact a setup owner is an unresolved handoff. Keep engineering lookups outside the tester’s steps unless the lookup itself is the check. API tests include the request and exact response evidence.

Keep each check proportional to what would fail. For a checkout email language test, finding the new message for the recorded order and reading its wording proves the language. A cancel-and-resend case also needs to establish that Cancel sent nothing, so it needs an inbox check before Send. Add the extra work where the distinction matters.

For a material problem, name the case and field, quote the unclear words, and say exactly where the reader would have to guess or could falsely pass the case. Supply copy-ready wording where the evidence supports it. If a label or result is unknown, identify the evidence needed. Keep the action, observable result and necessary test data when removing jargon or filler. A shorter synonym for an already clear instruction is optional. On the next revision, read the affected fields together to check that the fix preserved the original proof.

- **Make the setup reusable.** Describe what suitable records must have, where to find or prepare them, and what to record before running the case. Put named Organizations, accounts, record IDs, and other values from a particular run in its evidence. Keep a fixed value in the case when the behavior or safe execution depends on it.
- **Establish expected results independently.** Tell QA what to record from requirements, saved configuration, or other independent evidence before the action. For example, when checking Product categories, record a Product assigned to each of two categories before testing the public page. Check that selecting a category shows its recorded Product and excludes the other category’s recorded Product.

- **Check Showpass terminology against source.** Start with [[01 Repositories/Backend - web-app]] and trace the models, API fields, permissions, and business rules that the case relies on. Distinguish records with similar names, such as an Invoice, an Invoice item (one order line), and a Membership Purchase. Use the actual Dashboard or checkout labels for user actions, verified in frontend source or authorized UI evidence. Keep exact JSON field names when the case checks a payload, and keep implementation paths in the supporting notes.
- **Keep only prerequisites the case needs.** Keep exact flags, permissions and saved settings that affect the result. Name an environment only when the behavior or safe execution depends on it. If the case just needs approved test payments and a controlled recipient inbox, say that.
- **Keep the steps focused and observable.** Use the actual screen and button names. Write actions as direct instructions and expected results as what the person sees or can read back. Cut filler, repeated instructions and vague phrases such as “verify the flow works as expected.” Keep defect-specific assertions and saved outcomes.
- **Check for meaningful variants.** Use a Qase Single parameter when supported variants share the same steps and outcome. Map each value to its setup and expected result in the Description, and state the run count. Keep a fixed setup when it is the only meaningful scenario. Check that the local parser reads the parameter values before calling the draft Qase-ready.

## Plain-Language Wording

- Use common Showpass product words that a venue employee, organizer, or customer would recognize.
- Make each title identify the owning product area and the action/result that distinguishes the case. Preserve the agreed title prefix and align it with the owning suite/folder; do not hide the purpose behind a generic “verify package” title or put the full setup in the title.
- Prefer direct phrases such as `selected items`, `full invoice amount`, `replacement invoice`, `delivery`, `payment type`, `payout`, and `settlement`.
- Avoid dense QA or implementation wording in titles, descriptions, steps, and expected results, such as `scoping`, `artifacts`, `metadata`, `modifiers`, `handlers`, `ancestry`, `financial root`, or `external-payment` when a simpler phrase is accurate.
- If a backend term is needed for accuracy, pair it with the user-visible concept and keep it short.

### Explain Showpass Terms And Where To Find Them

Apply this to every case's Title, Description, parameter mappings, Preconditions, Steps, Data, Expected Results and Postconditions. A product-team member must be able to execute the case without the chat or another case.

- Explain a necessary Showpass term in ordinary language at first use. Say what the customer or employee does and what should happen. Avoid unexplained shorthand such as “answered packages” or counting “separate attendee forms”; identify the package, included or regular tickets needing the person's name, email and question answers. For quantity changes, say which tickets keep saved details and which added tickets need new details.
- Give the **exact visible label, owning record, and Dashboard/UI or Admin location** for each setting needed to prepare the case. State its required value and brief purpose beside it. For example: the child event → Manage → Order form → Collect guest information per ticket ON. “Enable guest collection” alone is not executable setup.
- Identify whether the term names a **saved setting, feature flag, employee permission, custom question, or external evidence**. Guest notes is a custom question created for the check; the child-event hide toggle is a saved event setting; Delivery options are saved package settings. A worksheet is a calculation kept with evidence, not a Showpass screen. Do not assume that adding/removing a question changes an event setting or that every Boolean setting is a feature flag.
- Explain hidden controls only where relevant: how to reveal the control, what to save, and whether hiding it later retains its value. Verify the UI can save the proposed values. If supported Admin preparation is necessary, name the model, how to find the correct record, the exact fields and values, required access, and restoration. Do not invent a checkbox, send the reader to the wrong record type, or substitute a different scenario because the UI rejects the intended setup.
- Explain where the proof is found as well as where setup happens: customer checkout/order, Dashboard Transactions or Inventory, a named Admin record/field, or the configured provider's test dashboard. Keep Invoice IDs and Invoice item IDs distinct. Missing access is Blocked, not an invented screen or a passing result.
- Verify locations and labels against current source or authorized UI evidence. Keep code paths, raw implementation keys, revisions and evidence provenance in supporting notes unless the person actually needs a key to configure a real flag or find an Admin field. A source-verified location is not a live UI test.
- Keep this concise: use an inline explanation or a small location table for essential terms, not a glossary of familiar words, repeated arithmetic or another full setup document. Read each whole case in isolation after feedback; replacing one phrase or explaining it only in chat does not complete the readability fix. Preserve useful assertions, settings, parameter choices and coverage while simplifying the words.

### In-Person Sales And Payments

- For in-person selling through Box Office or POS, use `in-person sale` or `in-person checkout` instead of `staff sale`, `staff purchase`, or `staff checkout` in titles, descriptions, scenario labels, and steps.
- Name the actual entry point: Web Box Office, Showpass desktop app, Mobile Box Office, or POS. `Staff` alone does not tell the reader where the sale happens.
- Use `in-person payment` when the payment itself is being tested, and name the payment method separately, such as `Cash`. A sale is the workflow; Cash is the payment method.
- Keep the actor explicit where needed: `Box Office employee` or `organizer`. Preserve exact permission names and visible product labels.
- Do not label every employee action as an in-person payment. Event editing, refunds, holds, and remote sales should use their actual workflow names.
- Apply wording changes consistently across the case's title, description, parameter names and tables, steps, expected results, and local coverage references without changing its supported platforms or behavior.

Example: `Box Office - Assigned Seating - Complete an in-person cash sale of a publicly sold-out ticket`.

### Beginner Readability Gate

Write every manual case so a person with little or no Showpass knowledge can execute it without guessing.

- Define product-specific terms in a short glossary when they cannot be replaced with common words.
- Start the first step with the product area or screen the actor must open.
- Name the visible control, item, or choice the actor selects.
- When proof lives on another surface, say where to find it. Example: after a Mobile POS sale, open Web Dashboard Transactions for the same venue.
- Prefer concrete reconciliation language such as `one charge, one transaction, one order, and one ticket`.
- Do not use internal fields, stored statuses, webhook names, API names, or implementation flags in manual actions unless the actor must supply that value.
- Keep technical evidence in Sources Reviewed, Source-Backed Behavior, Risk Areas, Test Case Notes, or Suggested Automated Coverage.
- If a new Showpass employee would need undocumented product knowledge to complete a step, the case is not ready.
- Start with the named product area and explain how to select or prepare the record. Use an exact route only when the route itself is under test or no visible navigation exists.
- Use one action and one decision per step row. Split combined instructions such as “filter, reload, and verify” into separate rows.
- Name controls exactly as they appear in the interface and say where any ID, slug, link, order, event, or customer value comes from.
- Apply [[#Explain Showpass Terms And Where To Find Them]] to required setup, product-specific language and proof locations before calling the case Qase-ready.
- Do not use automation-only terms such as locator, DOM, hidden input, sentinel, isolated clipboard, programmatic click, or request interception in manual steps.
- End with a clear final-state instruction: no data changed, restore the original value, delete only a record created for this case after confirming it is safe to delete, or preserve the evidence for review.

### Executable Defect Reproduction

When a Qase-ready note includes a defect or regression reproduction, use the same execution quality as a test case:

- Preconditions identify the environment, Showpass role, route or screen, and exact test record or setup.
- Use a `Step Action | Data | Expected Result` table.
- Put Actual Result, Impact, Data Safety, and Cleanup after the table.
- Embed or link evidence immediately under the result it proves.
- If browser permission, operating-system state, timing, or a test tool could explain the observation, classify it as Inconclusive until a normal user interaction reproduces it.

## Title Naming Rules

For Dashboard cases, use [[03 Test Cases/Test Cases by Feature#Dashboard UI Organization]] for note grouping and proposed suite placement. Preserve this title format and keep route strings, local draft labels, and suite-organization commentary outside the Title and execution fields. UI grouping does not authorize Qase moves.

Use this title shape for Qase cases:

`Core - [Feature] - [Description]`

- `Core` means the same behavior can be tested on more than one platform or entry point, such as public checkout, widget checkout, Box Office, dashboard, or mobile.
- Do not use `Core` for a case that is specific to one surface. Start those titles with the surface or app area instead, such as `Box Office - [Feature] - [Description]`, `Public Checkout - [Feature] - [Description]`, `Widget - [Feature] - [Description]`, or `Dashboard - [Feature] - [Description]`.
- `[Feature]` is the main product area or workflow the case touches, such as `Discounts`, `Checkout`, `Refunds`, `Exchanges`, `Assigned Seating`, `Group Sales`, or `Reports`.
- `[Description]` is a short one-line behavior statement that makes it clear what the person is testing.
- Keep the description readable and specific. Prefer `Verify partial discounts stay correct after basket changes` over vague wording like `Verify discount behavior`.
- When a case tests a named restriction or policy choice, include that visible setting or choice in the title so someone can find it without opening the steps. Preserve an existing case's purpose when improving its wording.
- Do not stack too many areas into the feature segment. If the case touches several areas, choose the area where the main user action happens and put the rest in the description or tags.

Examples of Qase Title values (local Markdown headings may separately prefix these with `TC-*`):

```markdown
Core - Discounts - Verify partial discount totals across checkout entry points
Box Office - Discounts - Verify partial discounts on in-person payment types
Public Checkout - Holds - Verify held discounted tickets keep the same total at purchase
Box Office - Group Sales - Verify partial discounts during a group sale
```

## Parameterization Rules

Use Qase single parameters to eliminate duplicate test cases. If the input lists multiple variants of the same variable, such as email types, payment methods, or delivery methods, define one test case with a named parameter instead of writing separate cases for each value.

- Format both the parameter name and all values in PascalCase.
- Use this format in the Parameters section: `ParameterName: Value1, Value2, Value3`
- Put each parameter on its own line.
- Do not use backticks, brackets, or extra formatting around parameter names or values.
- Keep Platform and View in the Description table by default. Do not add Platform or View as Qase parameters unless the user explicitly asks for Qase grouped parameters.
- Keep unique flow variables, such as LoginAction, AuthEntryPoint, PaymentMethod, or RecipientAuthState, as single Qase parameters.
- Parameterize behavioral differences, not every piece of test context.
- Prefer one clear parameter when its values fully describe the setup under test. Add another parameter only when it independently changes the flow or expected result.
- Use reusable setup names instead of tying a parameter to the first reported field, platform, or reproduction path.
- Before creating separate cases for the same behavior across product areas, check whether the area can be a parameter. For example, protected-page login enforcement for account, dashboard, and Box Office should usually be one case with a `ProtectedArea` or `ProtectedPage` parameter, unless the flow or expected result is materially different.
- If a parameterized case needs area-specific permission checks, keep those checks in the Expected Result or Preconditions instead of splitting cases only by area.

Example:

```markdown
Parameters:
DeliveryMethod: Email, Print, WillCall
```

### Readable Parameters And Combination Accounting

- Use short PascalCase names and values. Keep the values as readable labels; put their explanations and exact setup in a plain-language table in **Description**, so they travel with the case into Qase. Preconditions may add essential preparation but must not be the only place a parameter is explained.
- A Single parameter is a saved Qase field, not merely a table in Description. Review every named case, including a user's counterexample, rather than verifying only cases already known to contain parameters. A focused case with one fixed setup can have no parameters; do not add filler values or silently expand its scenarios to make the field nonempty.
- When two controls vary independently and every selected pairing is supported, use separate parameters. Avoid concatenated names such as `NeverProcessingFee` when `ShippingRule = Never` and `FeeSelection = ProcessingOnly` say the same thing more clearly.
- Use one scenario parameter when choices depend on each other or independent parameters would create unsupported combinations. Do not split dependent setup merely to shorten names.
- Distinguish **each option covered** from **each combination covered**. Five selected shipping/fee pairs can include every option without covering all 16 pairs. List omitted combinations or classify them as deferred; never imply they were covered by another isolated case.
- Follow the canonical standard's risk-weighted combination selection by default. If the user explicitly requests a finite full matrix, define its boundaries and count it. Four shipping choices × four fee selections means 16 settings runs, not exhaustive feature coverage across items, payments, taxes, or fulfillment states.
- State the execution rule in the case: run every selected pair, or run only the listed scenarios. Keep parameter combinations separate from the count of Qase cases, step rows, and executed results.
- Before publication, verify every declared value has a setup mapping, every required combination can be reached, and the original meaningful scenario is preserved. Check a concrete pair, such as Never + ProcessingOnly, rather than counting values alone.

Example of two independent controls:

```markdown
**Parameters:**
ShippingRule: Never, AfterAll, Proportional, UnshippedOnly
FeeSelection: None, ShowpassOnly, ProcessingOnly, Both
```

Include separate tables mapping ShippingRule to the shipping dropdown and FeeSelection to the fee multiselect. If all pairs are in scope, say `Run each ShippingRule with each FeeSelection: 16 runs.` This proves only the outcome asserted by that case.

## Platform And View Rules

Supported platforms:

- Electron
- Dashboard
- WebPublic
- Widget
- WebBoxOffice
- MobileBoxOffice
- React Native Public

Supported views:

- Desktop
- Mobile

Each test case description must include a Markdown table listing the supported Platform and View combinations relevant to that test.

```markdown
| Platform            | View    |
| ------------------- | ------- |
| Electron            | Desktop |
| Dashboard           | Desktop |
| WebPublic           | Desktop |
| Widget              | Desktop |
| WebBoxOffice        | Desktop |
| Widget              | Mobile  |
| MobileBoxOffice     | Mobile  |
| React Native Public | Mobile  |
```

Only include combinations relevant to the behavior under test.

### Reported Surface Versus Behavior Scope

Context named in a bug report identifies a known reproduction path; it does not automatically limit the regression's expected behavior.

- Keep an existing cross-platform case cross-platform when the same user-visible behavior is expected everywhere.
- Narrow coverage only when source behavior, the product specification, or different observable results establish a platform or view difference.
- When source behavior is shared, retain the shared coverage and keep reproduction details in test data or regression notes.
- If platform scope is uncertain, preserve the current supported combinations and flag the uncertainty instead of removing coverage.

## Duplicate Case Rules

- Do not duplicate test cases solely based on platform or view differences if behavior is identical.
- Use a single test case for multiple views when UI behavior and outcomes are the same.
- Represent platform or view differences only in Qase parameters if behavior differs meaningfully.
- Use a single test case for multiple protected surfaces when the behavior is the same, such as redirecting logged-out users to login and returning authorized users to the requested page. Parameterize the protected surface instead of creating one case for account, dashboard, and Box Office.

Separate test cases are allowed only when:

- The flow differs between platforms or views, such as modal vs. full page.
- A feature is available on one platform or view but not another.
- Expected results differ based on platform or view.
- Historical risk or known issues are platform/view-specific.
- The permission model or recovery path is different enough that one parameterized Expected Result would become unclear or overloaded.

## Approved Tags

Only use tags from this list. Do not invent new tags. If the user suggests additional tags, include them only if they appear in this approved list.

facebook, discovery, attraction, google, public, dashboard, analytics, cauldron, widget, check-in, group-sales, admin-actions, marketplace, fees-taxes, basket, discounts, packages, edge-case, transaction-payload, api-testing, holds, refunds, tracking-links, guest-user, cart, payment, notifications, mobile-view, authenticated-user, popular-cities, memberships, assigned-seating, tickets, post-purchase, orders, user-settings, events, appearance, registration, login, user, renewals, search-filters, home-page, organizer, checkout, season-passes, waitlists, quickbooks, donations, resale, products, exchanges, nfc, transfers, my-orders, purchases, payouts, transactions, printing, abandoned-carts, reports, employee-permissions, credits, ticket-package, bulk-update, fees-and-taxes, pwyc, profile, edit-event, create-event, stripe, event, box-office, internal-rate-card, custom-questions

Tag discipline:

- Use 1-3 tags per test case.
- Choose the strongest tags for search and suite organization.
- Prefer one surface tag, such as `dashboard`, `public`, `widget`, or `box-office`, plus one feature/domain tag, such as `transactions`, `checkout`, `tickets`, `memberships`, or `fees-and-taxes`.
- Add a third tag only when it materially improves discovery, such as `refunds`, `check-in`, `edge-case`, or `employee-permissions`.
- Do not tag every parameter value or every related entity in a broad parameterized case.
- Do not use overlapping synonyms together unless both are already meaningful in Qase, such as choosing `fees-and-taxes` over also adding `fees-taxes`.

## Description Field Requirements

Use the Description field, not Purpose.

Descriptions must be clear, factual, and explicitly tied to Showpass behavior. Each description must explain, without interpretation or opinion:

- What the test validates in the Showpass platform
- Which user flow or capability is being verified
- What regressions the test protects against, such as missing UI elements, incorrect pricing, broken checkout, incorrect purchase attribution, or lost access to tickets
- The relevant Platform and View combinations as a Markdown table

Avoid subjective language such as:

- Critical
- Important
- Trust
- Conversion
- Engagement

Reference real Showpass concepts when applicable:

- Events and venues
- Ticket types and inventory
- Products and memberships
- Box Office workflows
- Public checkout flows
- Organizer dashboards and CRM tools

## Test Quality Guidelines

- Prefer end-to-end coverage over UI-only or implementation-driven checks.
- Verify completion of a real user flow.
- Verify correct behavior when switching states, such as payment types, delivery methods, or membership levels.
- Verify accurate data attribution, such as purchase source platform, payment type, or fulfillment method.
- Avoid unnecessary granularity.
- Do not reference internal flags, services, or configuration unless required to understand user impact or acceptance criteria.

## Output Format

Create one test case per scenario.

Each test case must include:

- Title
- Description
- Preconditions
- Postconditions
- Tags
- Parameters, only if applicable
- Steps table containing:
  - Step Action
  - Data, if applicable
  - Expected Result

## Input Sections

When creating cases from structured source material, preserve these input sections when available:

- PR Description
- Suggested User Steps
- Product or Feature Documentation

Suggested User Steps can be enough to draft a case, but vault work should still verify behavior against source code before treating suggested steps as complete.

## Refinement Rule

When revising generated test cases from feedback, regenerate the complete set of test cases and output all cases in full. Do not provide only changed fragments unless the user explicitly asks for a partial patch.
