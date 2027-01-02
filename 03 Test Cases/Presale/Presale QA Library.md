---
title: Presale QA Library
tags:
  - qa/test-cases
---

# Presale QA Library

A password-protected purchase path can offer specific ticket types and apply purchase limits before or during regular sales. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Prepare a protected Ticket Type plus a visible control on the same Event. Record sales window, exact code scope and limit. Compare the allowed selection and order before testing refund, transfer or exchange effects against the same policy.

## What an Event password unlocks

An Organizer can gate the Event and choose which Ticket Types an Event password reveals. A Ticket Type can also have its own password. The buyer’s access is scoped to the browser session and the saved Event or Ticket Type. Entering a valid password opens a purchase path; quantity, inventory, sale windows and price still determine which tickets the buyer can purchase. [Event and Ticket Type passwords](https://help.showpass.com/hc/en-us/articles/4563790120983)

**Example.** Use an on-sale Event with two in-stock Ticket Types, **Early GA** and **Early Balcony**, and an active Event password restricted to Early GA. Start at **Build → All events → Manage event → Advanced options** and reopen the password. Record the Event, selected Ticket Type IDs, effective start and end times, Event timezone and quantity limit. Use a normal Event URL in a fresh buyer session.

| Question | Evidence to collect |
| --- | --- |
| Did the right session receive the right access? | Before entry, the protected Event prompts for the password. A wrong entry leaves it protected. After the valid entry, verify Early GA appears among the authorized choices and Early Balcony remains outside that grant. A second fresh browser session must still satisfy the Event gate. |
| Did access produce the correct sale? | Choose one Early GA ticket. Verify its Event, Ticket Type and actual price at Review and in the completed order. If the authorized type has its own ticket password, use an independently configured fixture and verify the separate prompt and grant. |
| Did the grant follow the intended schedule? | For a new session after the password’s saved end time, check that the expired password cannot grant access. Record separately whether the Event is public or has another active password then. Opening the page alone cannot establish that the expired password succeeded. |

**Integration proof.** For the selected session, assert the saved grant and returned Ticket Type IDs before asserting the new basket group. An Event-level password must not silently satisfy a separate Ticket Type password. In `web-app` at `ee602aa231cb`, `apps/tickets/services/event_management/event_password_access.py` implements the session/scope lookup in `EventAccessQueryService` and the matched grant in `EventPasswordGrantService`. In `showpass-frontend` at `19ae62e87b5b`, `EventPasswordModal.web.tsx:183–200,263–280` submits the selected IDs and explains the blank all-types selection. **Worked example: Not run.**

## Connected features

- [[03 Test Cases/Events/02 Manage/09 Advanced options]]
- [[03 Test Cases/Event Discovery/Event Discovery Test Cases]]
- [[03 Test Cases/Exchanges/cash-other-exchanges]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-281](https://app.qase.io/case/SPT-281) · Core - Events - Event Password - Verify purchase quantity respects "Max item purchase limit"
- [SPT-283](https://app.qase.io/case/SPT-283) · Core - Events - Event Password - Verify re-purchase restriction with "Max item purchase limit" after partial refund (active tickets remain)
- [SPT-285](https://app.qase.io/case/SPT-285) · Core - Exchanges - Verify Exchange to Password-Protected Event or Item
- [SPT-3517](https://app.qase.io/case/SPT-3517) · Core - Calendar - Complete password-protected ticket purchase
- [SPT-3807](https://app.qase.io/case/SPT-3807) · Core - Events - Event Password - Verify access with password validation
