# Manual QA sessions

The tester maintains this index during a release. The person requesting a check does not need to run commands. For a standalone Quick QA item, use the compact run note alone unless another check needs the fixture, approval boundary, timer or result.

## New laptop

1. Commit and sync the vault changes, including the new directory, script and tests. On the new laptop, clone the vault and open its root folder in Codex. Leave old browser profiles, credentials, local sessions and temporary evidence behind.
2. With Node 22 available, run the commands below from the vault root. No package install or environment file is needed. Expect offline readiness and zero local runs on a clean clone. Clone a missing sibling beside the vault only when its source or workflow is needed.
3. Open a fresh chat at the vault root and paste the QA item or candidate list as written. The first line tells the tester which workflow to use.

```sh
node "05 Tooling/scripts/manual-qa.mjs" check
node --test "05 Tooling/scripts/qa-session.test.mjs" "05 Tooling/scripts/manual-qa.test.mjs"
```

## Start from a pasted QA request

**“test” followed by a QA item.** The owning tester takes the linked PR, the Beta-check context and the requested observation as one assignment. Keep the screens, role, data and device scope from the paste. Use the PR diff to identify the change and the relevant feature note for setup. A Slack link can supply fixture details. If the link is inaccessible, proceed with the available evidence and identify the missing detail only if it affects the check. Follow [[06 Prompts/Interactive Browser Release Testing#Before opening a browser|browser preflight]] and reuse any explicit browser authorization already given for this task. If permission to use the visible Browser is still needed, ask for that once after preparing the check.

> **Example input:** test · Overnight event dates #8583 · Beta check · Generate hourly slots across New Year’s Eve in Create Event and add more in Basic Info. Verify dates after reopening on desktop and mobile.

Use **Standard** for this example. It covers two save paths, a year boundary and two layouts. Apply [[06 Prompts/Interactive Browser Release Testing#What would make this look right while it is wrong?|the tester and reviewer’s false-pass check]].

1. **Create Event.** Record the Event time zone. In **Several dates or showtimes → Generate dates → Hourly slots on selected dates**, use a future Dec 31, 23:30–01:30 and 1 hour. Compare the preview, add and save. Reopen **Basic Info**. Expect Dec 31 at 23:30 to Jan 1 at 00:30, then Jan 1 at 00:30 to 01:30 in the new year.
2. **Basic Info.** In **Generate more dates**, use another future date, for example Jan 3, 21:00–02:00. Add, save and reopen. Expect the original pair plus five one-hour starts at 21:00, 22:00, 23:00, 00:00 and 01:00. The last two start the following day (Jan 4 in this example). Compare all seven starts and ends exactly once. Check continuity within each batch. The gap between the two batches is intentional.
3. **Fresh preview after the second save.** On an unused date verify five one-hour slots for 09:00–14:00. Then set both times to 09:00. Expect zero slots and **Add dates** disabled. Cancel and verify the saved seven remain.
4. **Desktop and mobile.** Repeat the requested workflow on desktop and in the mobile Manage Events webview using isolated fixtures for independent saves. Label responsive browser readback separately. Record the surface used for each action and the specific checks blocked by missing device access.
5. **Guest date selection.** Plan the public check before creating the fixture. Match the Event and time zone on the authorized Beta public page. Compare available dates and times with the saved schedule and applicable visibility and sale rules. Select a slot on each side of midnight and verify the chosen date, time and year in the next visible step. Check each batch and record any omitted or duplicate options. For a Draft, use authorized Event Preview where available, with zero tickets selected. Record Preview separately. If public access requires publication or another session, record the public check as blocked and seek only the missing authorization. Keep the Draft private.

If the user also requests a continuous Dec 31, 21:00–Jan 1, 02:00 schedule, use a separate authorized fixture. Expect exactly five consecutive hours after reopening, with no leftover dates. Keep the two-batch PR result separate. A “don’t actually test it” instruction keeps the example unrun.

**“Create/extend test cases” followed by Qase candidates.** Treat each bullet as a proposed gap. Keep its priority, PR, exact boundaries, surfaces and named SPT IDs together. Read the named cases and compare neighboring coverage using [[06 Prompts/Showpass Qase Gap Analysis|the Qase gap workflow]]. If the saved cases cannot be read, mark that comparison unknown. The owning tester drafts each verified addition or extension in the existing feature note and follows [[00 Start Here/Showpass QA City#Draft test cases with review|the case review]]. Return one line per candidate with its disposition, case IDs or draft links, and any unresolved question. Drafts stay **Not run**. Publishing requires approval of the exact Qase changes.

| Example candidate | Details the draft must keep |
| --- | --- |
| Package guest information #8575 | Read SPT-5869 and SPT-5299. Reduce two packages to one, refresh checkout and identify which guest owns each surviving answer. |
| Large seating maps #8577 | Keep 4,499 and 4,500 seats as distinct fixtures. Cover section loading, connected rows and selection through Review in both online checkout and Web Box Office. |
| Real-time seating #8582 | Read SPT-4722 and SPT-2357. Preserve two independent buyers, reserved seats, general admission holds, release, disconnect and reconnect. |
| Group Sales #13190 | Read SPT-1291. Keep the mixed ticket and membership order, required guest information, quantity changes and large-order behavior. |
| Invoice permissions #13170 | Identify the selling Venue, reseller and employee role for each allowed or denied view of customer billing information. |

## Start every manual check

The tester runs the offline check once per workspace session. Choose the [[06 Prompts/Interactive Browser Release Testing#Choose the testing mode|testing mode]] from the work involved. A single pasted bullet can contain several checks. Identify the requested outcome, actor, environment, allowed changes and cleanup. Use the matching [public](../.agents/skills/showpass-public-tester/SKILL.md), [customer](../.agents/skills/showpass-customer-tester/SKILL.md), [organizer](../.agents/skills/showpass-organizer-tester/SKILL.md) or [Box Office](../.agents/skills/showpass-box-office-tester/SKILL.md) instructions and the [QA Lead](../.agents/skills/showpass-qa-lead/SKILL.md) review rules.

```sh
node "05 Tooling/scripts/manual-qa.mjs" find "reserved seats" 1859-qa-cad
node "05 Tooling/scripts/manual-qa.mjs" history beta 1859-qa-cad
node "05 Tooling/scripts/manual-qa.mjs" resume dec19-a hold-13062
```

Replace the examples with the actual topic and venue. Use history only for a continuation with local runs. Read a matching record only after matching the environment, venue and candidate. With no match, start from the task and the relevant [[00 Start Here/Showpass QA Handbook/00 Index|handbook]] section. Without Node use the directory and report directly. If asked to continue on a new machine, find the latest tracked report by feature or PR and read its remaining checks.

Announce the authorized route and verify the live site, role, organization, record and prerequisites. Reuse explicit answers within the current task. Ask once for any missing decision that affects the next action. Keep independent checks moving. Never transfer a previous approval or pass to a new task.

## Plan a pass across the web app

For every PR or focused test, follow the affected steps in this walkthrough through the final user outcome. For a broad pass, cover the full applicable journey. An assignment in QA City may preview part of the note. Open the full note for the worked example.

Use the following sequence for the connected journey. For an app-wide pass, also work down the [[01 Repositories/Frontend - showpass-frontend#Product feature coverage inventory|web feature inventory]] and the [[03 Test Cases/Test Cases by Feature#Dashboard UI Organization|Dashboard menu guide]]. Include independent screens such as account settings, marketing, Websites and integrations. Give each in-scope screen or journey its own check in the existing run note. Start it as **Not run**. Record what actually happened, the evidence and the next unchecked area so the next session can continue. The inventory describes a particular source revision. Record newly encountered screens under the feature that owns them. Showpass Admin is outside the test surface.

| Who and where | What to follow | What to take into the next check |
| --- | --- | --- |
| Organizer in Dashboard | Select the test Organization. Open the Event and sellable item, then reopen the saved price, date, visibility and inventory. For Products, Packages and Memberships, identify the variant, included items or benefit promised. | Organization, Event or catalog item, exact Ticket Type or variant and starting quantity. |
| Visitor on public web, Organizer Website or embedded widget | Find the offering as a signed-out visitor. Choose the intended date and quantity. Compare the basket with the Organizer’s saved setup. | Entry page, selected item, basket total and stopping point. |
| Customer in checkout and My Orders | When the test includes payment, follow the same basket into one completed order. Reopen it as its buyer and check what was delivered and who can use it. | Order reference, amount paid and individual tickets, products or benefits. |
| Employee in Web Box Office or Dashboard Check-in | For a staff sale, identify both the employee and the customer on the new order. For admission, scan the selected issued ticket and reopen its history. | Employee role, buyer order, ticket and admission count. |
| Customer, recipient or Organizer after purchase | Use separate eligible orders for refund, void, exchange, transfer and resale. Check the old ticket and order as well as any new holder, replacement or adjustment. | Original and resulting references, who can now use the ticket, and any money or credit that moved. |
| Organizer in Transactions, Reports and Payouts | Find the sale and adjustments by reference. When eligible, follow the sale into its settlement period and compare the payout. | Transaction references, report period and Payout ID. Record a later settlement as pending while it is still due. |

When switching people, identify the new role, signed-in account alias and Organization before reusing a record reference. Continue with the [[03 Test Cases/Browser Test Report Template|same run report]] and use [[#Pause and return]] for a handoff. Keep customer details and access links out of the shared notes.

## Pause and return

At a sign-in, signature or other human step, tell the user the exact page and action. Record the last verified state, pending action, side effects and remaining cleanup under the test ID in the run note. For a local release run, save a short next step against its existing anchor. Example for a buyer who needs to sign in again before checking expiry:

```sh
node "05 Tooling/scripts/qa-session.mjs" dec19-a pause hold-13062 buyer-expiry verify-login "03 Test Cases/Holds/Hold jobs 13062 - Beta 2026-12-19.md#tc-04"
node "05 Tooling/scripts/manual-qa.mjs" resume dec19-a hold-13062
```

The second command only reads the handoff. After the user returns, verify the actual session and saved state. Check whether the last action already completed before repeating it. Acknowledge the old checkpoint in its original recorded context with `qa-session.mjs dec19-a resume hold-13062 buyer-expiry`. This only clears the reminder. Record changed context with `use` before further work. If the original session is gone, mark its outcome in the note and start fresh with a new session alias.

## Finish the run

Compare each planned handoff with the actual record, role, surface and observed result. Reconcile later evidence with earlier gaps. Confirm cleanup or name retained records. Resolve outstanding timers and pauses before closing the local run. Give the user the exact check, verdict, proof and any remaining action. Keep reusable lessons and verified record references in the directory with dated, shareable evidence. Keep session details local.

## Resume a release

Start with [[06 Prompts/Interactive Browser Release Testing#Choose the testing mode]]. Use the current conversation and the matching local run. Retrieve one record with `brief` instead of replaying the whole session. Reuse the existing exact-plan review. Recheck live state before acting. Record meaningful changes in the same tool call as other local work where practical.

Run from the vault root. These are examples for a new release. Replace each example label with an observed value. Use a unique run for each release candidate, environment and venue. If a deployed build is unknown, use a run-specific label such as `unknown-dec19-a` and never assume equivalence across deployments.

```sh
node "05 Tooling/scripts/qa-session.mjs" --list
node "05 Tooling/scripts/qa-session.mjs" dec19-a start beta 1859-qa-cad unknown-dec19-a America/Toronto
node "05 Tooling/scripts/qa-session.mjs" dec19-a use organizer dashboard organizer1 in iab
node "05 Tooling/scripts/qa-session.mjs" dec19-a fixture template-651825 package-ga-2x
node "05 Tooling/scripts/qa-session.mjs" dec19-a brief template-651825
```

- One writer owns a run. Use `use` after a handoff or role, surface, login or session change. Use neutral aliases like `buyer1` for session labels. Login states are `in`, `out` and `unknown`. Routes are `iab`, `playwright`, `physical` and `guided`. Never reuse an alias for a different session.
- Keep short labels, record IDs and safe vault evidence references only. No customer data, passwords, cookies, tokens, claim links or private URLs. Label validation cannot recognize every secret. Files live in the Git-ignored `.qa-sessions/` directory and persist locally after close. Times reflect when evidence was indexed. The run note owns the observation time.
- For decisions worth remembering, record `RUN scope REVISION RECORD ACTION LIMIT granted|declined|revoked|pending`. Only record an explicit decision. Check the original user instruction, latest revocation, exact scope, side effects and review before acting. Never transfer approval to another task, thread, actor or route. Apply a stop immediately. A saved decision alone never authorizes execution.
- `RUN status` gives the full run. `RUN close` makes the history read-only after all timers and pauses have a disposition. `--help` lists arguments. Do not generate new records merely to populate the index.

## Fixture lookup

Use [[05 Tooling/Manual QA directory]] for dated Beta records, linked reports and what to check before reuse. Search by feature, record or PR number. A missing match means the directory has no lead. Inspect the authorized venue before building anything.

## Timed checks

Use the observed expiry offset and the documented processing window. For example, after setting the correct buyer context, record `RUN watch hold-13062 buyer-expiry 2026-12-19T20:47:00-05:00`. Use a separate seller context and assertion for released stock. Check `status` for the earliest `secondsUntilCheck`. Work on another independent assertion or use the available sleep tool until due. The index calculates delays on read. It never polls, starts a background job or changes inventory.

Recheck the original record. Record an outcome, then `RUN finish hold-13062 buyer-expiry` in the same context. Record a blocker if the observation was impossible. Never ask the user to watch a countdown the tester can monitor.

## Reconcile results

Write the actual check into the canonical run note first. Use the same short assertion label across PRs only when the record, state, inputs and expected result match. Include variants like `widget-844x390` or `storage-denied` in the label. Keep job status, buyer messaging and inventory separate.

```sh
node "05 Tooling/scripts/qa-session.mjs" dec19-a use buyer public buyer1 in iab
node "05 Tooling/scripts/qa-session.mjs" dec19-a result web-13062 hold-13062 buyer-expiry blocked "03 Test Cases/Holds/Hold jobs 13062 - Beta 2026-12-19.md#tc-04"
node "05 Tooling/scripts/qa-session.mjs" dec19-a result frontend-8382 hold-13062 buyer-expiry passed "03 Test Cases/Holds/Hold link states 8382 - Beta 2026-12-19.md#tc-03"
node "05 Tooling/scripts/qa-session.mjs" dec19-a brief hold-13062
```

The index groups matching assertions within the run by actor, surface, session, login, route and record. It shows each PR and note, latest attempt, last observed pass or failure, prior failures, passes after failure and resolved gaps. The reference identifies a case within the note. Check its actual content. The tool checks for an explicit anchor such as `<a id="tc-01"></a>` or an exact simple heading and cannot judge proof. Use `passed`, `failed`, `blocked`, `inconclusive` or `unrun`. A failed check still needs investigation before calling it a confirmed bug.

When proof resolves a gap, update both notes with the original observation, later result, date and reference. The tool leaves authored Markdown intact. If scopes differ, cross-reference the evidence without carrying over a pass. Never infer release readiness from this index.

## Playwright handoff

Keep the authorized browser when it can do the check. If the requested route is blocked, explain why and obtain any missing permission before switching. For an authorized handoff, use `RUN handoff RECORD ASSERTION STOP` to prepare a limited Beta summary. It sends nothing. Include the reviewed action, expected proof, destination, allowed effects, cleanup and exclusions. Share only with the explicitly authorized destination. One tester controls each session.

Use the [Playwright workflow](<../../showpass-test-automation/playwright/docs/agent-workflows/playwright-team.md>) and [environment instructions](<../../showpass-test-automation/playwright/docs/handbook/running/environments.md>). Start with project configuration and its Beta Cloudflare helper before opening a blank session. Use visible, disposable contexts and verify Showpass sign-in separately. Never copy credentials from the everyday browser. If authentication is needed, pause at the exact page. Verify both normal and fault conditions for simulated storage denial. Confirm the actual error, result, destination and history.

Return the exact outcome, retry, evidence and cleanup to the original tester. Close disposable sessions, restore viewport changes and leave unrelated tabs untouched. Only the owner reconciles the final note.
