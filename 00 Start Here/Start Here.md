# Start Here

**New laptop or first manual test?** Open [[05 Tooling/Manual QA sessions#New laptop|New laptop setup]]. The vault includes the testing workflow, skills, reusable examples and playbooks. A blank session history is normal.

This vault is the local source of truth for Showpass QA standards, test design, browser execution, Qase workflows, and automation planning. Product requirements establish expected behavior. Application source establishes implementation, and the Playwright repository owns its test assertions and automation workflow.

## Put the goals into practice

Our goals are to help the team release with more confidence, automate useful repeatable work, and keep improving how QA works.

- [[00 Start Here/QA Operating Workflow#From request to evidence|Start a QA assignment and choose what to read]].
- [[02 Feature QA/Domain/Showpass Product Domain|Find Showpass records, rules and cross-feature checks]].
- [[01 Repositories/Showpass QA Source Map|Locate product source, verified revisions, and official documentation]].
- [[00 Start Here/Showpass QA City|See how the City UI, agents, and review layers fit together]]. [[00 Start Here/Showpass QA City#Codex skill directory|Find a Showpass Codex skill by name]].
- [[06 Prompts/Release Coverage Review|Gather and compare actual Qase, Playwright and browser coverage for a change]].
- [[03 Test Cases/Release Decision Template|See Qase, Playwright and browser coverage, actual results and remaining release checks in one note]].
- [Start Playwright work in the automation repo](../../showpass-test-automation/playwright/docs/agent-workflows/playwright-team.md) or [[00 Start Here/Showpass QA City#Playwright handoffs|prepare the repo handoff from City]]. Use [[04 Automation/00 Index]] to select candidates and track protection.
- [[00 Start Here/QA Improvement Log|Measure results and trial better ways of working]].
- [[06 Prompts/Escaped Bug To Regression|Turn a confirmed escaped bug into a verified regression check]].

The [[02 Feature QA/QA Process/Vault Review - 2026-10-31|October 31 vault review]] explains the findings, changes and remaining limits.

## Quality Standard

Read [[00 Start Here/World-Class Software Quality Standard]] before creating QA coverage, executing browser tests, planning automation, triaging a defect, or making a release recommendation.

Use [[00 Start Here/Showpass QA Handbook/00 Index|Showpass QA Master Handbook]] for hands-on Showpass testing: choose the Venue and configuration, create the offering as Organizer, purchase as Customer, verify Attendee/Member fulfillment, and follow Venue Employee post-purchase actions through Inventory and money. Add its senior-QA integration passes and right-layer automation/device checks to catch risks early.

## Main Folders

- [[01 Repositories/Backend - web-app|Backend - web-app]]
- [[01 Repositories/Frontend - showpass-frontend|Frontend - showpass-frontend]]
- [[01 Repositories/QA Automation - showpass-test-automation|QA Automation - showpass-test-automation]]
- [[02 Feature QA/00 Index|Feature QA]]
- [[03 Test Cases/Test Cases by Feature|Test Cases and connected feature journeys]]
- [[04 Automation/00 Index|Automation]]
- [[05 Tooling/qasectl|Tooling]]
- [[06 Prompts/Showpass QA Test Case Generator|Prompts]]
- [[09 Appium/Appium|Native/mobile and Safari automation]]

## Basic Workflow

1. Declare the scope, testing intent, proof targets, and data-safety boundaries.
2. Identify the documented expectation and trace the relevant backend rules at the inspected revision.
3. Confirm how the frontend exposes the behavior and its state-distinct entry paths.
4. Build the coverage contract and account for controls, states, validation, mutations, outcomes, and cleanup.
5. Write focused cases or execute authorized tests under the [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|shared review policy]]. Keep the coverage ledger current.
6. Promote stable high-value coverage into automation.
7. Make one evidence-backed release recommendation.

Flow: Quality standard → Backend behavior → Frontend entry paths → Coverage contract → Applicable review → Test execution → Automation → Release decision.
