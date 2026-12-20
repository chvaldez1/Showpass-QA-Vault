# Manual QA sessions

The tester maintains this index during a release. The person requesting a check does not need to run commands. For a standalone Quick QA item, use the compact run note alone unless another check needs the fixture, approval boundary, timer or result.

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
- `RUN status` gives the full run. `RUN close` makes the history read-only after all timers have a disposition. `--help` lists arguments. Do not generate new records merely to populate the index.

## Fixture lookup

Start with the same venue and inspect the specific setting before building anything. These Beta examples from December 19, 2026 are historical hints for 1859-qa-cad. Check dates and availability again. Reuse fixtures only within the authorized scope.

| Need | Existing lead | Check before reuse |
| --- | --- | --- |
| Comedy package | [[03 Test Cases/Events/Comedy HAHA bulk templates 13069 - Beta 2026-12-19\|Comedy HAHA template 651825]] | Open Ticket Types and inspect GA 2x contents. Check passwords separately without storing their values. |
| Reserved seats | [[03 Test Cases/Assigned Seating/C3 Hockey Seazon - Beta 2026-12-19\|Hockey Seazon 651814]] | Verify the occurrence, sections, price bands and available seats. Retest the widget in short landscape. |
| Expired hold | [[03 Test Cases/Holds/Hold jobs 13062 - Beta 2026-12-19\|QA Hold 13062]] | Historical expiry evidence only. An active hold needs a separate record. |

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

Use the [Playwright workflow](<../../showpass-playwright/docs/agent-workflows/playwright-team.md>) and [environment instructions](<../../showpass-playwright/docs/playwright-handbook/running/environments.md>). Start with project configuration and its Beta Cloudflare helper before opening a blank session. Use visible, disposable contexts and verify Showpass sign-in separately. Never copy credentials from the everyday browser. If authentication is needed, pause at the exact page. Verify both normal and fault conditions for simulated storage denial. Confirm the actual error, result, destination and history.

Return the exact outcome, retry, evidence and cleanup to the original tester. Close disposable sessions, restore viewport changes and leave unrelated tabs untouched. Only the owner reconciles the final note.
