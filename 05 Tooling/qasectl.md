# qasectl

`qasectl` is the bridge between local QA analysis and Qase. Use it for requested Qase reads/gap analysis and later for signed-off writes. Ordinary source-backed case generation does not query Qase; select the flow in [[06 Prompts/Showpass QA Test Case Generator#Workflow Routing]].

## Intended Uses

- Read existing Qase cases for a feature, route, ticket, API, or keyword.
- Compare Qase coverage with backend and frontend source behavior.
- Identify missing, stale, or weak test coverage.
- Push approved Qase case updates after human sign-off.

## Required Writing Rules

Before generating, reviewing, or updating Qase-ready test cases through this workflow, read and apply [[05 Tooling/Qase Test Case Writing Rules]].

These rules define the Showpass Qase standard for user perspective, observable behavior, Qase step structure, platform/view parameterization, approved tags, description content, duplicate-case handling, and complete-case refinement.

## Read-First Workflow

Use this with [[06 Prompts/Showpass Qase Gap Analysis]], not ordinary new-case generation:

1. Check the installed CLI and explain the read path as described below, then query Qase for existing coverage. For a linked suite, complete the suite-content review before choosing cases to split or add.
2. Inspect backend source truth in `/Users/christianvaldez/Documents/Showpass/repos/web-app`.
3. Inspect frontend behavior in `/Users/christianvaldez/Documents/Showpass/repos/showpass-frontend`.
4. Apply [[05 Tooling/Qase Test Case Writing Rules]] to any suggested new or updated cases.
5. Deliver focused Qase-ready cases in the existing canonical note, with a brief coverage summary and supporting evidence afterward. Follow the dedicated gap-analysis workflow for layout and splitting.
6. Do not push to Qase until the output is reviewed and signed off.

### CLI And API Read Path

This note describes the Qase workflow; it does not mean the installed `qasectl` binary supports every operation shown here. Before the first Qase read in a task, run `qasectl --help` and `qasectl testops --help`. Use an applicable CLI read command when one exists. Do not assume a case or suite command exists.

If the installed CLI cannot read cases or suites, say so before using this note's read-only API workflow. Explain that it reads existing definitions and saves temporary local data without changing Qase. The documented API read is part of this workflow, not an additional write authorization. Prefer the documented command or an existing maintained reader; do not create a task-specific reader before checking those options. Honor an explicit CLI-only instruction, and do not bypass a rejected operation. Ask only when the user's constraint or an approval rejection requires a decision; do not request permission again after the user has authorized the read path.

### Linked Suite Review

When a gap-analysis link includes `suite=`, resolve its ID and name and read every direct case in that suite, including cases hidden by the link's search filter. A selected `case=` is the example or starting point, not the complete scope of a requested suite gap analysis. Identify child suites and read them when the requested feature includes them; state any exclusion. This does not broaden an exact-ID-only review.

Read each case's full description, prerequisites, parameters and their mappings, actions, expected results, postconditions, tags and suite. A fetched snapshot, title list, or matching-case count is not a completed content review. Read manageable batches so truncated tool output does not silently omit fields.

Before proposing splits or new cases, record the suite's reported count, cases retrieved, cases fully reviewed, and any unread IDs or fields. If content is unread, mark the comparison incomplete and any apparent absence Unknown. Then search the complete project snapshot locally for related coverage outside the suite, following the bulk workflow below. Keep existing cases, proposed changes and executed results distinct in progress updates.

## Exact-ID Review Workflow

Use this instead of keyword or bulk search when the user provides exact Qase case IDs and asks to review, enhance, or execute those cases. For browser execution, pass the saved fields to [[06 Prompts/Interactive Browser Release Testing#Run a named Qase case|the named-case workflow]].

1. Treat the named case IDs as the complete working scope.
2. Read only those Qase cases, the linked bug or specification, and the relevant source behavior.
3. Compare the named cases directly with the verified behavior.
4. Do not run a targeted or bulk Qase search unless the user asks for gap or duplicate analysis, or a new case is being considered.
5. Prefer enhancing a suitable named case over proposing another case when the regression fits its existing purpose.
6. If the named cases cannot cover the behavior without becoming unclear or overloaded, explain why before searching for or proposing another case.

## Read-Only Bulk Search Workflow

Use this before gap analysis when searching by feature, keyword, route, tag, or broad area. Prefer one bulk read plus local filtering instead of many small Qase requests. This reduces repeated permission prompts and makes the search reproducible.

Do not use this workflow for a review limited to exact case IDs. A duplicate search is required only when gap analysis or a possible new case is in scope.

1. Load credentials from the vault `.env`; do not echo tokens.
2. For broad gaps, prefer one complete project snapshot and local filtering. A targeted search is useful for a narrow lookup, but does not establish absence across aliases, tags or related suites.
3. Page through the API-reported total with no fixed page ceiling. Check each response and final unique-case count. A failed, truncated or changing scan is incomplete; do not classify coverage as Missing from it.
4. Reuse saved JSON only when project, retrieval time, scope and completeness are known; refresh after relevant Qase changes. Filter titles, tags, suites, descriptions, parameters and steps, not only the first keyword match.
5. Batch-read full case details only for final candidates when the snapshot lacks needed fields. Compare actual setup, parameter mappings and assertions; a title/tag match does not prove adequate coverage or an executed pass.
6. Save project, retrieval time, total scanned, match count, filter rule and reviewed IDs in the canonical gap note. Group Dashboard comparisons using [[03 Test Cases/Test Cases by Feature#Dashboard UI Organization]].

Targeted keyword search:

```bash
set -a
source .env
set +a
TOKEN="${QASE_TESTOPS_API_TOKEN:-$QASE_API_TOKEN}"

curl -sS -G -H "Token: $TOKEN" \
  --data-urlencode "search=<keyword>" \
  --data-urlencode "limit=100" \
  "https://api.qase.io/v1/case/${QASE_PROJECT_CODE}" \
  > /private/tmp/qase-search.json

jq '{status, total: .result.total, filtered: .result.filtered, count: (.result.entities // [] | length), cases: [.result.entities[]? | {id, title, suite_id, tags: [(.tags // [])[]?.title], params, step_count: ((.steps // []) | length)}]}' \
  /private/tmp/qase-search.json
```

Bulk scan all cases once, then filter locally:

```bash
set -a
source .env
set +a
TOKEN="${QASE_TESTOPS_API_TOKEN:-$QASE_API_TOKEN}"

# Keep failures inside this subshell; publish the cache only after validation.
(
  qase_scan_offset=0
  qase_scan_total=1
  : > /private/tmp/qase-cases-pages.jsonl
  rm -f /private/tmp/qase-cases-all.json
  while [ "$qase_scan_offset" -lt "$qase_scan_total" ]; do
    curl --fail --silent --show-error -G -H "Token: $TOKEN" \
      --data-urlencode "limit=100" \
      --data-urlencode "offset=$qase_scan_offset" \
      "https://api.qase.io/v1/case/${QASE_PROJECT_CODE}" \
      > /private/tmp/qase-cases-page.json || exit 1
    jq -e '.status == true and (.result.total | type == "number") and
      (.result.entities | type == "array")' \
      /private/tmp/qase-cases-page.json > /dev/null || exit 1
    qase_page_total=$(jq '.result.total' /private/tmp/qase-cases-page.json)
    qase_page_count=$(jq '.result.entities | length' /private/tmp/qase-cases-page.json)
    if [ "$qase_scan_offset" -gt 0 ] && [ "$qase_page_total" -ne "$qase_scan_total" ]; then
      echo 'Qase total changed; scan incomplete. Repeat before claiming absence.' >&2
      exit 1
    fi
    qase_scan_total=$qase_page_total
    if [ "$qase_page_count" -eq 0 ] && [ "$qase_scan_offset" -lt "$qase_scan_total" ]; then
      echo 'Empty page before reported total; scan incomplete.' >&2
      exit 1
    fi
    jq -c . /private/tmp/qase-cases-page.json >> /private/tmp/qase-cases-pages.jsonl
    qase_scan_offset=$((qase_scan_offset + qase_page_count))
  done
  jq -s '[.[].result.entities[]?]' /private/tmp/qase-cases-pages.jsonl \
    > /private/tmp/qase-cases-all.pending.json || exit 1
  jq -e --argjson expected "$qase_scan_total" \
    'length == $expected and ([.[].id] | unique | length) == $expected' \
    /private/tmp/qase-cases-all.pending.json > /dev/null || exit 1
  mv /private/tmp/qase-cases-all.pending.json /private/tmp/qase-cases-all.json
)

# Continue only after the scan succeeds. Record project and retrieval time.

jq '[.[] | select(((.title // "") | test("<keyword>"; "i")) or ((.tags // []) | any((.title // "") == "<tag>"))) | {id, title, suite_id, tags: [(.tags // [])[]?.title], params, step_count: ((.steps // []) | length)}] | sort_by(.id)' \
  /private/tmp/qase-cases-all.json
```

Batch-read details for selected case IDs:

```bash
set -a
source .env
set +a
TOKEN="${QASE_TESTOPS_API_TOKEN:-$QASE_API_TOKEN}"

for id in <case-id-1> <case-id-2> <case-id-3>; do
  curl -sS -H "Token: $TOKEN" \
    "https://api.qase.io/v1/case/${QASE_PROJECT_CODE}/$id"
done > /private/tmp/qase-case-details.jsonl

jq -s '[.[].result | {id, title, suite_id, tags: [(.tags // [])[]?.title], params, step_count: ((.steps // []) | length), steps: [(.steps // [])[] | {action, expected_result}]}]' \
  /private/tmp/qase-case-details.jsonl
```

When a future agent needs approval for network access, ask for the bulk scan or targeted search once, then work from `/private/tmp` for local comparison.

QA City reads one pinned case through the vault script when preparing a manual plan. From the vault root, the equivalent read-only command is:

```bash
node "05 Tooling/scripts/create-or-update-qase-case.mjs" --read-case 6025 --expected-project SPT
```

It returns the saved text fields, step order and parameter choices. If Qase does not expand a shared step, resolve the missing steps before preparing the plan. [[00 Start Here/Showpass QA City#Run a pinned case|Pin a case in City]]

## Qase Update Workflow

Use this when the user explicitly approves updating Qase cases.

## Exact-Case Test Run Workflow

When the user asks to create a manual Qase run from specific cases, use [[05 Tooling/Qase Test Run Workflow]] and `05 Tooling/scripts/create-qase-test-run.mjs`.

Do not use `qasectl testops run create` for an exact-case run because the installed command does not accept case IDs. The reusable script defaults to dry-run, creates only with `--apply`, forces `include_all_cases: false`, and verifies the unique case IDs after creation.

## Ambiguous Or Bulk Request Guard

Before running any Qase write command, stop and ask one targeted confirmation question when the request is ambiguous or broader than one clearly named case.

Ask for confirmation when any of these are true:

- The user says `push it`, `push this`, `send it`, `apply it`, `update Qase`, or similar wording while the current note contains multiple cases.
- The user names a suite but does not name the exact local draft labels, such as `TC-1`, or exact existing Qase case IDs.
- The user references a file, section, or feature but not the specific cases to create or update.
- The requested change would create, update, move, or delete more than one Qase case.
- The request sounds like a bulk operation, such as `all`, `bulk`, `everything`, `the file`, `these cases`, or `the suite`.

The confirmation must state the exact scope that will be written and wait for an explicit yes before any apply command. Example:

`Confirm scope: create only TC-1 from 03 Test Cases/Discounts/itemized-partial-apply-to-each-split-test-cases.md in suite 998. Do not create TC-2 through TC-14. Proceed?`

A clear “push” or “apply” directly following an exact-ID, exact-field preview confirms that preview; do not ask for the same approval again. First finish the concrete local revision and dry run. A later change outside the confirmed scope needs a new preview and confirmation. Preserve the last verified publication record and clearly label pending revisions until readback succeeds.

If the user confirms a bulk operation, dry-run every affected case and summarize the local draft label, real Qase case ID if updating, title, suite, tags, parameters, and step count before applying.

## Existing Case Change Classification

Classify requested work before drafting an update:

- `Enhance` - preserve the case's purpose, supported platforms and views, meaningful parameters, and useful assertions while adding missing coverage.
- `Refactor` - improve structure or wording without changing coverage scope.
- `Repurpose` - change the case's responsibility, supported surfaces, or primary scenario.

Default to `Enhance` for requests to improve, strengthen, or add regression coverage to an existing case. Do not refactor or repurpose a case unless the user explicitly requests it or approves the proposed scope change.

The surface where a bug was reported is evidence for reproduction, not automatic evidence that the behavior is surface-specific. Preserve existing platform and view coverage unless verified source behavior, different expected results, or the user establishes a narrower scope.

Before drafting an existing-case update, capture its preservation baseline:

- title and purpose
- supported Platform and View combinations
- behavioral coverage represented by parameters
- existing scenarios and useful assertions
- suite, tags, and step count

Identify and justify every proposed removal, replacement, or narrowing against that baseline. An unjustified loss of coverage must block the dry run.

## Pre-Dry-Run Checklist

Before running an update dry-run, confirm:

- [ ] Only the requested Qase case IDs are in scope.
- [ ] The change is classified as Enhance, Refactor, or Repurpose.
- [ ] Existing platform and view coverage is preserved unless a verified difference justifies a change.
- [ ] Existing parameterized coverage is preserved; any structural simplification keeps the same behavior clear.
- [ ] Existing useful assertions remain covered.
- [ ] No new case is proposed unless the named cases cannot hold the behavior clearly.
- [ ] Every removed or narrowed behavior is documented and explicitly approved.
- [ ] Parameters represent behavior-changing setup, not redundant execution context.
- [ ] The smallest clear parameter set is used; independent parameters are added only when they change the flow or expected result.
- [ ] Parameter names are short, every value maps to exact setup inside the case, and required combinations remain reachable after simplification.
- [ ] The claimed run count matches the selected combinations; form persistence, customer preview, completed returns, and financial proof are accounted for separately.
- [ ] Applied [[05 Tooling/Qase Test Case Writing Rules#Explain Showpass Terms And Where To Find Them]]: each necessary Showpass term has an ordinary explanation, exact Dashboard/UI or Admin location, correct control/record type and required value; result locations and necessary access are explicit.
- [ ] Readability feedback has been applied across all affected fields and the requested case set. The instructions do not rely on the chat, unexplained form counts, hidden controls without preparation, or a setup combination the named UI cannot save. Description mappings and location tables survive the maintained parser.

1. Confirm scope before writing: suite ID, whether cases are creates or updates, existing Qase case IDs only for updates, and exact field types to update.
2. Read and apply [[05 Tooling/Qase Test Case Writing Rules]] for any test case content changes.
3. Before creating more than one case, explicitly check whether the cases are duplicates that should be one parameterized case. If the behavior and expected result are the same across account, dashboard, Box Office, checkout entry points, platform, view, provider, or permission variants, prefer one case with a clear parameter.
4. Load credentials from the existing vault `.env`; do not ask for or echo tokens when `.env` is present.
5. Read the current case payloads from Qase and save the important before-state in command output or a short note.
6. Prefer the reusable script at `05 Tooling/scripts/create-or-update-qase-case.mjs` for case creation, updates, and verification.
   - For one case, use the single-case command.
   - For more than one approved write, use `--batch-plan` so dry-run, apply, and apply-time verification happen through one script process.
   - A batch update may set `onlyFields` to a comma-separated field list. Use it when enhancing selected fields while preserving unrelated live Qase metadata such as type, behavior, layer, or priority.
7. Before the dry run, confirm [[00 Start Here/Showpass QA City#Check feature coverage before publishing to Qase|the feature coverage check]] is recorded for the exact revision of any new case or change to the behavior a case proves. For a wording or metadata edit, check preservation of the named case’s existing proof. Then dry run before any write:
   - print each local draft label, such as `TC-1`
   - for creates, confirm no Qase case ID is supplied and Qase will assign the new ID
   - for updates, print the existing Qase case ID
   - print each field that would change
   - print before -> after for short fields like `title`
   - print a count or compact diff for long fields like `steps`
8. Review dry-run output against the confirmed request. If the change is broad, ambiguous, or destructive, pause for confirmation again.
9. Run the apply mode only after the dry run is clean and the confirmed scope still matches the request exactly.
10. Re-read Qase after applying and verify the requested text or field state is correct. An HTTP success response is not proof that Qase stored every field. Compare the readback with the intended payload, especially parameters, tags, and step count. When using `--batch-plan --apply`, use the returned `verified` payloads as the apply-time verification unless deeper field inspection is needed.
11. Delete temporary scripts unless they are intentionally useful for reuse.

The reusable script normalizes Qase's harmless response formatting during selected-field verification: surrounding whitespace on top-level text fields, tag ordering, and omitted versus empty parameter collections. When a selected `params` or `parameters` field is absent from the local case, the script sends an empty collection so an explicitly approved parameter removal is applied and verified instead of being silently omitted from the PATCH request.

Prefer `05 Tooling/scripts/create-or-update-qase-case.mjs` over fragile inline shell JSON for Qase writes. The script parses `.env`, constructs JSON payloads with structured objects, avoids shell interpolation for request bodies, dry-runs by default, and verifies cases by ID.

Local draft labels such as `TC-1` are not Qase case IDs. For new cases, do not pass `--update`; Qase assigns the new case ID during apply. Use `--update <case-id>` only when modifying an existing Qase case that already has a real Qase ID.

Parameter caveat: the reusable script sends Markdown `Parameters` as Qase `params`, which Qase stores as separate single parameters. Keep execution context in the Description table by default, and use Markdown `Parameters` for setup values that change the behavior being verified. Use the smallest parameter set that remains clear. If grouped parameters are explicitly required, use an explicit `parameters` payload with `type: "group"` and verify the readback contains the intended group. Treat parameter-structure changes as high-risk writes: dry-run them, apply the smallest safe change, and confirm the stored structure and values from Qase before continuing.

For a parameter review, enumerate every requested case ID. Compare the local Parameters block, every value's setup mapping inside Description, and Qase's saved `parameters` types/names/values (not only legacy `params`). State which cases have no parameters because they have one fixed setup. Do not answer a report that a named case has no Single parameters by checking only other parameterized cases. After an approved change, verify that each intended Single parameter is actually saved as `type: single`, every value survived, its Description mapping survived, and unrelated fields stayed unchanged. Do not introduce Platform/View parameters or new behavioral variations merely to populate an empty field.

When simplifying a long scenario parameter into independent parameters, apply [[05 Tooling/Qase Test Case Writing Rules#Readable Parameters And Combination Accounting]]. Verify the stored parameters are separate collections with the intended values, confirm the Description still contains both setup mappings, and preserve the case's original assertions. Record the exact write scope and successful readback in the canonical note and linked handbook status; do not label unpublished customer drafts as published or definitions as executed tests.

For copyable examples, see [[05 Tooling/Create Or Update Qase Case Examples]].

Reusable command pattern:

```bash
# Dry run a local TC-labeled case from a vault markdown file
node "05 Tooling/scripts/create-or-update-qase-case.mjs" \
  --suite-id 144 \
  --case-file "03 Test Cases/Transactions/invoice-breakdown-qase-test-cases.md" \
  --case-number 5 \
  --dry-run

# Create the case after the dry run is reviewed. Do not pass --update for new cases.
node "05 Tooling/scripts/create-or-update-qase-case.mjs" \
  --suite-id 144 \
  --case-file "03 Test Cases/Transactions/invoice-breakdown-qase-test-cases.md" \
  --case-number 5 \
  --apply

# Verify a created case
node "05 Tooling/scripts/create-or-update-qase-case.mjs" --verify 4817

# Dry run an update to an existing Qase case
node "05 Tooling/scripts/create-or-update-qase-case.mjs" \
  --suite-id 144 \
  --case-file "03 Test Cases/Transactions/invoice-breakdown-qase-test-cases.md" \
  --case-number 5 \
  --update 4817 \
  --dry-run

# Dry run multiple approved writes from one plan file
node "05 Tooling/scripts/create-or-update-qase-case.mjs" \
  --batch-plan "/private/tmp/qase-batch-plan.json" \
  --dry-run

# Apply and verify multiple approved writes from one plan file
node "05 Tooling/scripts/create-or-update-qase-case.mjs" \
  --batch-plan "/private/tmp/qase-batch-plan.json" \
  --apply
```

For wording updates, make replacements idempotent. Example: when changing `Guestlist` to `Guestlists`, use a boundary-aware replacement so existing `Guestlists` does not become `Guestlistss`, and verify both the old term and accidental double-plural forms are gone.

## Local Environment

Store Qase credentials in a local `.env` file at the vault root. This file is ignored and must not be committed.

Required variables:

```bash
QASE_TESTOPS_API_TOKEN=
QASE_PROJECT_CODE=
```

Load the variables before running read-only Qase commands:

```bash
set -a
source .env
set +a
```

For agent runs, prefer this pattern so tokens stay in the process environment and are never printed:

```bash
set -a
source .env
set +a
TOKEN="${QASE_TESTOPS_API_TOKEN:-$QASE_API_TOKEN}"
```

## Command Examples

```bash
# Show help
qasectl --help

# Installed local CLI shape
qasectl testops --help

# Read one suite through Qase API
curl -sS -H "Token: $TOKEN" \
  "https://api.qase.io/v1/suite/${QASE_PROJECT_CODE}/<suite-id>" | jq

# List cases in a suite through Qase API
curl -sS -G -H "Token: $TOKEN" \
  --data-urlencode "suite_id=<suite-id>" \
  --data-urlencode "limit=100" \
  "https://api.qase.io/v1/case/${QASE_PROJECT_CODE}" | jq

# Read one case through Qase API
curl -sS -H "Token: $TOKEN" \
  "https://api.qase.io/v1/case/${QASE_PROJECT_CODE}/<case-id>" | jq
```

## API And Docs Guidance

- Prefer the local `qasectl --help` output and known Qase API patterns already captured here before searching the web.
- Do not browse Qase docs by default for routine reads or small updates if the local command/API pattern is already known.
- Browse official Qase docs only when the endpoint, payload shape, or behavior is unknown after checking local examples.
- If docs are needed, use official Qase documentation or API reference only.

## Notes

- Confirm commands before relying on them.
- Read commands are safe for gap analysis.
- Push/update commands require human sign-off first.
- Write commands should always have a dry-run preview before apply.
