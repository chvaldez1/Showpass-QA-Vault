# Jira Card To Test Cases

Deliver the case draft and mark planned checks **Not run**. When the work moves to live execution or an engineering handoff, carry the case draft, reviewed source revisions, observed evidence, and open gaps forward in the same note. Apply the [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|shared review policy]].

Use this prompt when a user pastes a Jira card link or issue key and wants Qase-ready QA coverage generated from it.

```text
Deliver the case draft and mark planned checks Not run. When the work moves to live execution or an engineering handoff, carry the draft, reviewed source revisions, observed evidence, and open gaps forward in the same note. Apply the [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|shared review policy]].

Use 06 Prompts/Showpass QA Test Case Generator.md.

<paste Jira link or issue key>

Goal:
Generate Qase-ready manual test cases from this Jira card.

Jira:
- Use the connected Atlassian Rovo plugin to read the card, following the Jira Access rules in AGENTS.md.
- Include a short Jira Intake Summary with title, status, requested behavior, acceptance criteria or implied expected behavior, relevant comments or decisions, and open questions.
- Treat Jira as intake context only.

Source code:
- Start from the vault repo notes:
  [[01 Repositories/Backend - web-app]], [[01 Repositories/Frontend - showpass-frontend]], and [[01 Repositories/QA Automation - showpass-test-automation]]
- Verify backend behavior first:
  /Users/christianvaldez/Documents/Showpass/repos/web-app
- Verify the frontend user flow:
  /Users/christianvaldez/Documents/Showpass/repos/showpass-frontend
- Use Playwright only for existing automation patterns:
  /Users/christianvaldez/Documents/Showpass/repos/showpass-playwright
- Do not run git diff, branch comparison, or changed-file discovery unless explicitly asked for diff-based coverage. Inspect relevant source files directly from the Jira context, branch name, route, API, or feature terms.

Output:
- Write Qase-ready cases under the matching `03 Test Cases/<feature>/` folder.
- Use a filename based on the Jira key and feature, such as `03 Test Cases/Ticketing/SPW-12345-feature-name-test-cases.md`.
- Include Jira Intake Summary, Sources Reviewed, Assumptions and Unknowns, Source-backed Behavior, Risk Areas, State-space / setup matrix when useful, Recommended Test Data, Qase-ready Manual Test Cases, Minimum Execution Set, Suggested Automated Coverage, and Open Questions.

Constraints:
- Do not query Qase unless explicitly asked for a Qase gap analysis.
- Do not update Qase.
- Do not run git diff or branch comparison unless explicitly asked for diff-based coverage.
- Use [[05 Tooling/Qase Test Case Writing Rules]].
- Default to its Scannable Preconditions And Explicit Event Setup format: short sections and concise bullets, with Event/ticket and settings tables where useful. State the Event count, quantities and which tickets belong to each order.
- Use `TC-*` labels for local test-case drafts.
- Keep cases executable by a Showpass customer, organizer, venue employee, Box Office employee, dashboard user, attendee, or authenticated user.
- Do not write `the tester`.
- Reference source paths instead of copying large code snippets.

Do not treat Jira as source of truth for implementation behavior. After reading Jira, verify behavior against backend source first, then frontend and Playwright patterns as needed.
```
