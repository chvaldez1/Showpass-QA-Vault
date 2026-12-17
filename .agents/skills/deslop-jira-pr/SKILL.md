---
name: deslop-jira-pr
description: Explain or rewrite Jira issue and GitHub PR descriptions in plain language, and turn their manual QA checklists into runnable walkthroughs. Use when asked to de-slop a ticket or PR, explain what a checklist means, or show what to set up, click, and expect. For a link alone, use the surrounding request.
---

# De-slop Jira and PR descriptions

Use the pasted text or read the linked item with the available connector when context is needed. Match the requested scope. For “what does this mean?”, explain the change and its practical effect first. For a rewrite, return copy-ready text for the requested section or description. Keep existing template headings when they matter. Publish changes only when the user explicitly requests a live edit.

## Showpass review

Consult the [Showpass Release Engineering Handoff](<../../../06 Prompts/Showpass Release Engineering Handoff.md>) for Showpass Jira and PR work. Follow **Release Engineer → Backend Master + Frontend Master → Release Engineer handoff → QA Lead sign-off**.

1. Have [Release Engineer](../showpass-release-engineer/SKILL.md) scope the question or draft to the exact candidate, affected workflow, and evidence needed.
2. Consult [Backend Master](../showpass-backend-master/SKILL.md) for business rules and saved outcomes, and [Frontend Master](../showpass-frontend-master/SKILL.md) for entry points, controls, and visible behavior. Use the same scope in separate reviewer contexts and share the backend findings with Frontend Master where relevant.
3. Have Release Engineer combine the findings, evidence, and open questions in the handoff. Have [QA Lead](../showpass-qa-lead/SKILL.md) independently review that exact revision. Sign-off for a draft applies to the draft or handoff.

Reuse findings and sign-off that already cover the same revision, scope, and evidence. If a review is unavailable, name what is missing and mark sign-off pending. You can still explain what the source text says or provide a provisional draft. Keep this review scoped to the writing request and distinguish its decision from release approval, permission to run tests, or permission to publish.

## Editing

- Lead with who is affected, what they do, and what goes wrong or changes. Say “While accepting a ticket transfer, the recipient can see a required follow-up from the wrong form” before discussing condition evaluation.
- Replace vague labels with the action or setting they represent. For example, “answer the attendance question” is clearer than “select the controller.” Keep exact button and option labels, flag names, issue links, and API values when readers need them. Put implementation detail where reviewers or testers can use it.
- Preserve the facts, including conditions, exceptions, affected records, and verification status. Keep reported behavior, intended behavior, completed checks, and proposed checks distinct. A merged PR does not establish that manual QA ran. If a detail is missing, identify the gap instead of making up a label, path, or result.
- In Jira, lead with the reported behavior, who it affects, and what should happen. For a bug, preserve the setup and expected and actual results. In a PR, lead with what the change does and why, then keep the implementation detail and verification the reviewer needs.

## Manual QA walkthroughs

When someone asks to de-slop QA steps, give the complete requested walkthrough in chat. Begin with the simplest check that proves the change and give enough detail to run the remaining checks in order. Follow the [Executable Reproduction Handoff](<../../../00 Start Here/World-Class Software Quality Standard.md#executable-reproduction-handoff>).

Apply the [visibility and tool choice rules](../../../AGENTS.md#visibility-and-tool-choice) before verifying a live route or fixture. Tell the user which tool, environment, and records you intend to check. If they request **Browser**, use the visible Browser session for those live checks. Ask before replacing that route with an API, connector, or another session. Keep any affected step unverified when the authorized route cannot establish it.

- Name the environment, surface, role, and relevant site or Organization. Start web at its homepage and mobile at **Explore** by default. List each visible menu, tab, or link from there to the exact screen. When the request names a different entry point, use it. Verify whether “mobile” means the app or the website in a mobile browser and give the supported route for that surface.
- Read the linked intake and candidate source, then use existing run evidence or permitted read-only deployment evidence where the route depends on saved site configuration. Verify the destination for each check. A similarly named section or a detail link proves only its own destination. Include a supported deep link as a shortcut when available. Flag an unverified route at the affected step and give the nearest confirmed screen and exact lookup.
- Prefer a named existing record with confirmed saved values. Give the exact lookup path, search text or record reference, and fields to inspect. If a fixture still needs to be prepared, give the smallest supported setup with field names, values, order, and save or reopen checks. Label examples. Identify the access, publication state, and flags that must already be in place. Specify which fixture values the tester changes and which must be saved before another action uses them.
- Number the clicks or taps and put the visible expected result beneath its action. Give the exact control names, values, role changes, and return paths for comparisons. Label data effects and specify what evidence to keep. Use separate web and mobile steps when navigation differs.
- Resolve ordinary route and fixture questions from permitted evidence before handing off. Name the exact unavailable link, saved value, access, or build at the first affected step. Give a supported lookup when one exists and continue with runnable checks. Leave new checks **Not run** until there is execution evidence.

Before handing off, read through the exact draft from the tester’s starting screen and have the reviewer read it the same way. Check that the reader can find each record, reach each screen, distinguish the expected result from a plausible false pass, and repeat on the requested surfaces.

Use candidate source and existing evidence to verify navigation and expectations. Label them as source-based when the deployed behavior has yet to be observed. If a single action has UI, request payload, and saved-record results, identify where each can be checked. Preserve distinctions such as a submitted `null`, an omitted field, an empty input, and a cleared saved answer. Give a text preview of the expected screen when that makes the next action clearer.

For a ticket transfer, a runnable first check can use one test ticket and a required **Pickup note** question created using **Order Form → Add field → Short text** and saved before purchase. The sender enters `Sender pickup note` at checkout and transfers the ticket. The recipient opens the emailed link and sees **A few details are needed** with a blank **Pickup note**. **Continue** shows **This field is required**. Enter `Recipient pickup note`, continue to **Accept transfer**, and verify the recipient's answer on the transferred order. A separate check that needs two purchase versions may require a prepared transfer if the applicable order picker only shows one order. Use the applicable source to confirm the actual controls, prerequisites, and records before giving steps.
