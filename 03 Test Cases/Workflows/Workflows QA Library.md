---
title: Workflows QA Library
tags:
  - qa/test-cases
---

# Workflows QA Library

An Event approval workflow links a saved Event Draft, request, review decision and later publish eligibility. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Use the Beta Dashboard in separate parent and child sessions. This guide prepares [SPT-4702](https://app.qase.io/case/SPT-4702), [SPT-4706](https://app.qase.io/case/SPT-4706) and [SPT-4712](https://app.qase.io/case/SPT-4712). Execution is **Not run**.

| What must already exist | What to confirm before making a change |
| --- | --- |
| Test parent Organization and direct suborganization | Ask the setup owner to confirm that `enable_workflows` is **ON** for the parent and the child belongs directly to that parent. In the parent Dashboard, confirm **Operations → Workflows → Workflows** is visible. Use the same child for both matched Events. |
| Parent workflow manager | **Manage Workflows** on the parent. This person verifies the definition and prepares a new one only if needed. |
| Parent reviewer | **Approve/Deny Workflows** on the parent. If the workflow's approval slot lists a **Role**, verify that this account holds that role. Use a different account from the child organizer. This reviewer only needs **Submissions**. |
| Child organizer | **Manage Events** on the child. Confirm the organizer can create and edit both Events and is allowed to use the test publication path if that part of the run is in scope. |
| One active parent definition | Under **Operations → Workflows → Workflows**, open the active **Event Publish Approval** workflow. On **Form**, identify one required field and record its exact label. Under **Settings → Required approvals**, verify one approval slot and its role. Confirm the workflow applies to all direct suborganizations. Record its name and reference. |
| Two matched Event Drafts | The child organizer prepares new, otherwise publication-ready single-day Events named `QA approval A <run suffix>` and `QA approval B <run suffix>`. Use the same future date, location, prepared images, ticket requirement and other publication details. Record the child Organization and both Event links. Use the create and readiness checks in [[03 Test Cases/Events/00 Create and shared checks/Create event#SPT-764: Dashboard - Events - Create and publish a single-day event\|Create event]] to prepare the Drafts, stopping before publication. |

### If the workflow needs to be prepared first

Prefer an existing one-slot test workflow and leave its form and permissions as saved. Activation can attach the workflow to existing unpublished Events in all direct suborganizations. Use an isolated parent and its test children if you need to activate a new definition. If another active Event Publish Approval definition already exists and is unsuitable, use a different approved test parent.

1. As the parent manager, open **Operations → Workflows → Workflows → Create workflow**. Enter `QA Event Publish Approval <run suffix>` in **Name**, choose **Event Publish Approval** under **Workflow type** and select **Create**. Reopen the newly created Draft definition.
2. Open **Form** in **Design**. Set **Form title** to `QA publication review`. If the form has no page, select **Add page**. On that page, choose **Add field → Short text**, select the new field, set **Title** to `QA review note` and turn on **Required**. Wait for **Saved at** and reopen **Form** to verify it.
3. Open **Settings → Required approvals**. Keep exactly one slot, type `QA publishing reviewer` in **Label** and leave **Role** blank for this test fixture. A blank role lets any eligible parent reviewer approve the slot. Leave additional notification recipients empty. Select **Save**, reopen **Settings**, and verify the slot. Return to **Form** and select **Activate**. Reopen the workflow from the list and confirm **Active** before creating either Event.

### Follow the two Events through approval

| Who and where to start | Action | Expected proof |
| --- | --- | --- |
| Child organizer in **Build → Events → All events** | Open Event A and Event B separately and check **Overview** after a fresh reload. | Both Events are **Draft**, publication requirements are otherwise met, and **Request approval** is available in place of **Publish or schedule**. Each Event has its own request. |
| Child organizer on each Event | Select **Request approval**. Complete the known required field and any other required answers on the prepared form. Use `Approve A <run suffix>` for A and `Keep B pending <run suffix>` for B in the `QA review note` field, or record equally distinct values for the existing form. Select **Submit for Review** once per Event. | Each request shows it is under review. Reload the two request pages and confirm the corresponding answers are read-only. **Withdraw** is available for a pending request. Neither Event is published. |
| Parent reviewer on **Operations → Workflows → Workflows** | Open the recorded workflow, then **Submissions → Pending Review**. Open A by its exact Event name and match its organizer, answer and submission time before choosing **Approve**. In **Approve Submission**, choose **Cancel**. | A stays in **Pending Review**, with no approval recorded. B stays a separate pending request. |
| Parent reviewer on the same request | Reopen A, choose **Approve**, then choose **Approve** in **Approve Submission**. Open **Approved** and reopen A. Then open **Pending Review** and check B. | A has one completed approval and no longer offers review actions. B remains pending for its own Event and shows its original submitted answer. |
| Child organizer back in the child Dashboard | Reopen A and B from **Build → Events → All events** and compare their **Overview** and request states. | A is still a Draft and now offers **Publish or schedule**. B remains a Draft and awaits approval, with no enabled immediate or scheduled publication action. |
| Child organizer on A, when publication is authorized | Choose **Publish or schedule → Publish now**. In **Publish this event now?**, confirm **Publish now** once. Reopen A and B from the Event list. Open A’s exact public Event URL in a signed-out session. Stop before any purchase. | A is **Published** and the public page matches A’s name and date. B remains Draft and unapproved. If publication was outside the assignment, record A’s verified eligibility and mark actual publication **Not run**. |

The paired UI checks prove the controls and saved states. The direct server rejection in SPT-4712 is a separate check when the UI offers no Publish control to invoke. For its **Denied** variation, start from an independent pending request, use **Deny** and enter the required **Reason for denial**, then confirm that publication stays blocked while the organizer can revise and **Resubmit**. For **NoWorkflow**, use a matched Event in an approved fixture where no active parent workflow applies. Keep the active shared definition in place. [[06 Prompts/Showpass Release Engineering Handoff#Apply the review layer|Review and authorization for live work]]

### Handoff and cleanup

Record the parent and child Organization references, workflow name, reviewer slot, both Event names and links, each request URL, the separately identifiable form answers, and the exact approval and publication results. If a request changed after another tab or Event edit, reopen it and use its current state before deciding. Capture when you observed each state. Keep **Approved**, **Published**, and **Not run** distinct.

Use **Withdraw** on B only if the run authorizes clearing its pending request. Reopen it and verify it is editable again. Leave approved records in the agreed test state. If the run requires removal of a test Event, verify it is the exact owned fixture, has no orders, and is authorized for that cleanup. A newly created workflow may be deactivated only in the isolated parent and when that cleanup was included. Under **Settings**, choose **Deactivate** and confirm, then reopen the definition and verify **Inactive**. Deactivation preserves the existing submissions.

## Connected features

- [[03 Test Cases/Events/00 Create and shared checks/Create event]]
- [[03 Test Cases/Settings/Settings QA Library]]
- [[03 Test Cases/Venues/Venues QA Library]]

## Existing cases

The read-only SPT snapshot retrieved 2,492 case definitions on 2026-11-26, including 33 direct cases in [Workflow Approval - V1, suite 949](https://app.qase.io/project/SPT?suite=949). The cases below are the starting set for this recipe and its neighboring branches. Open the saved case for current prerequisites, parameters and expected results.

| When to use it | Saved cases |
| --- | --- |
| Create or activate a test definition. Verify manager access, reviewer-only access, or the parent flag. | [SPT-4699](https://app.qase.io/case/SPT-4699), [SPT-4700](https://app.qase.io/case/SPT-4700), [SPT-4701](https://app.qase.io/case/SPT-4701), [SPT-4750](https://app.qase.io/case/SPT-4750), [SPT-4754](https://app.qase.io/case/SPT-4754) |
| Create a governed Event and follow the request entry and queue. | [SPT-4702](https://app.qase.io/case/SPT-4702), [SPT-4705](https://app.qase.io/case/SPT-4705), [SPT-4716](https://app.qase.io/case/SPT-4716). SPT-4705 also needs controlled save and submit failures for its complete saved steps. |
| Approve one slot and compare publication across saved states. | [SPT-4706](https://app.qase.io/case/SPT-4706), [SPT-4712](https://app.qase.io/case/SPT-4712). SPT-4712 has **NoWorkflow**, **PendingSubmission**, **PendingReview**, **Denied** and **Approved** parameter values. |
| Deny, resubmit, withdraw, or invalidate a pending review after a real Event change. | [SPT-4707](https://app.qase.io/case/SPT-4707), [SPT-4708](https://app.qase.io/case/SPT-4708), [SPT-4709](https://app.qase.io/case/SPT-4709), [SPT-4711](https://app.qase.io/case/SPT-4711), [SPT-5892](https://app.qase.io/case/SPT-5892) |
| Prove stale-page recovery, outdated actions, or a failed submission retry with developer-supported setup. | [SPT-5888](https://app.qase.io/case/SPT-5888), [SPT-5890](https://app.qase.io/case/SPT-5890), [SPT-5893](https://app.qase.io/case/SPT-5893) |

## Sources

- Backend `b8dcfa8726db` resolves the active direct-parent definition and creates or reuses the Event’s request. The parent reviewer decides the current submitted round, and the Event write checks approval before changing to Active. [Parent scope and Draft rule](<../../../web-app/apps/venues/services/workflows/trigger.py#L35>) · [Activation and deactivation](<../../../web-app/apps/venues/services/workflows/activation.py#L49>) · [Approval decision](<../../../web-app/apps/venues/services/workflows/approval.py#L23>) · [Publication validation](<../../../web-app/apps/tickets/api/venue_based/serializers/events.py#L1124>)
- Frontend `5867dd39dcde` checks the parent flag and role for Workflows and maps the same Event’s publication state to its visible controls. [Workflows menu](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/operations-routes.ts#L63>) · [Required approvals settings](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/workflow-definitions/hooks/useWorkflowSettingsForm.ts#L86>) · [Request state and actions](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/workflow-definitions/constants/workflow-status-ui.ts#L28>) · [Overview actions](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/overview/ui/components/EventOverviewReadinessCard/EventOverviewReadinessCard.web.tsx#L299>) · [Publish confirmation](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/publication/ui/pages/EventPublicationPage.web.tsx#L251>)
