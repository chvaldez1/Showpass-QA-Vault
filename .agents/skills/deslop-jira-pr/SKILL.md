---
name: deslop-jira-pr
description: Explain or rewrite Jira issues, GitHub PRs, and manual QA checklists in plain language. Use when asked to de-slop a ticket or PR, explain a checklist, or give simple steps for what to do and expect.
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

When someone asks to de-slop QA steps, explain what the test checks and give a short walkthrough of the main scenario in chat. State what each person does and what they should see. Keep additional requested checks brief. Follow the [Executable Reproduction Handoff](<../../../00 Start Here/World-Class Software Quality Standard.md#executable-reproduction-handoff>) when a detailed reproduction is requested or required to run the check.

Use general instructions for interchangeable test data. Say “add a custom question,” “enter an answer,” or “add a different ticket type.” Keep an exact value, name, or record only when the request depends on it, it affects the result, or it helps the tester find the intended record. Omit sample names and answers that serve only as examples, even when they appear in the intake. Keep real screen, setting, and button labels when they help the tester act. Spell out a prerequisite when it changes whether the step works.

Apply the [visibility and tool choice rules](../../../AGENTS.md#visibility-and-tool-choice) before verifying a live route or fixture. Tell the user which tool, environment, and records you intend to check. If they request **Browser**, use the visible Browser session for those live checks. Ask before replacing that route with an API, connector, or another session. Keep any affected step unverified when the authorized route cannot establish it.

- Name the environment, role, and relevant site or Organization. Start web at its homepage and mobile at **Explore** by default. Group routine navigation and keep the meaningful menu or screen names. When the request names a different entry point, use it. Verify whether “mobile” means the app or the website in a mobile browser and give the supported route for that surface.
- Read the linked intake and candidate source, then use existing run evidence or permitted read-only deployment evidence where the route depends on saved site configuration. Verify the destination for each check. A similarly named section or a detail link proves only its own destination. Include a supported deep link as a shortcut when available. Flag an unverified route at the affected step and give the nearest confirmed screen and exact lookup.
- Use a named record when the request targets one. Otherwise, describe the test record by the conditions it needs, such as an editable event with two ticket types that are on sale. Give the smallest setup that supports the check, including any saved settings the next action depends on.
- Number the meaningful actions and put the expected result where the tester can check it. Make role changes and comparisons clear. Include data effects and evidence when the test needs them. Use separate web and mobile steps when navigation differs.
- Resolve ordinary route and fixture questions from permitted evidence before handing off. Name the exact unavailable link, saved value, access, or build at the first affected step. Give a supported lookup when one exists and continue with runnable checks. Leave new checks **Not run** until there is execution evidence.

Before handing off, read through the exact draft from the tester’s starting screen and have the reviewer read it the same way. Check that the reader can find each record, reach each screen, distinguish the expected result from a plausible false pass, and repeat on the requested surfaces.

Use candidate source and existing evidence to verify navigation and expectations. Label them as source-based when the deployed behavior has yet to be observed. Include request or saved-record details when the requested outcome depends on them. Keep material distinctions, such as a question being absent on one ticket and present but blank on another.

For a checkout form change, the buyer answers the existing custom question and leaves their cart open. The organizer adds a custom question that applies to both ticket types and saves the form. In the same cart, the buyer adds the second ticket type and reopens **Questions**. The first ticket keeps its original question and answer. The new question appears only on the added ticket and starts blank.
