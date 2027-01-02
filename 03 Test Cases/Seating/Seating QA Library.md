---
title: Seating QA Library
tags:
  - qa/test-cases
---

# Seating QA Library

Space and seat configuration determine what a buyer may select, what inventory is held and what is released after a sale adjustment. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Prepare the actual Event occurrence, space, section and known seat identifiers. Compare the selected assigned seat against a nearby control. Follow purchase, hold, release or exchange through the same seat map and order.

## From a reusable Space to a ticket for one seat

The Organization owns the Space and layout. The Organizer attaches it to an Event and assigns Ticket Types to seats or GA areas for that occurrence. A seat label can legitimately appear on multiple dates. Record the Event date and the seat permission alongside the seat label. The seat permission links that seat to a Ticket Type for that date. The **Best available** picker proposes eligible options. The basket reservation and issued ticket establish which seat the buyer actually received. [Spaces and Event assignments](https://help.showpass.com/hc/en-us/articles/44546809508887) · [Best Available Seating](https://help.showpass.com/hc/en-us/articles/40750025926167)

**Worked fixture.** Friday and Saturday use the same Space and each offers Row A, seats 1 and 2. Friday A1 has one eligible price type; A2 has two. In **Operations → Box Office → Sell**, open Friday’s map. Select A1 and verify its single type enters the cart. Select A2, choose one of the offered types, and verify the saved type and price. In a separate fixture, use **Best available** for the enabled channel. Record the actual suggested seats and match the accepted suggestion to the saved cart. Scoring and available alternatives can vary, so leave an exact preferred pair as an expectation only when the fixture establishes a unique eligible result. [Sell assigned seats](https://help.showpass.com/hc/en-us/articles/24012142024727)

| Handoff | Proof |
| --- | --- |
| Map → reservation | Use separate buyer sessions. Once Friday A1 is reserved, a second Friday basket cannot reserve the same seat. Saturday A1 remains eligible. For a released reservation, re-read Friday availability before checking it can be reserved again. |
| Reservation → order | On one clean Friday purchase, match Event ID, Ticket Type, seat label and issued ticket to the reservation. Reopen the sold seat through **Attendance View → Reserved** and open its linked transaction. An order for the right price but wrong date fails this check. |
| Order → door | Check the Friday ticket at Friday’s configured door. Verify one admission against its ID; Saturday’s seat should carry no Friday sale or scan. Use separate supported adjustment fixtures to test later seat release. |

**Source evidence.** In `web-app` at `ee602aa231cb`, `apps/tickets/services/best_available/public_best_available_seating.py:33–65` scopes suggestions by Event, available permissions, ticket types and selection criteria. `apps/tickets/api/serializers/general.py` validates seat permissions when saving selections and checking out. In `showpass-frontend` at `19ae62e87b5b`, `PublicAssignedSeating.web.tsx` and `BestAvailableBasketFooter.web.tsx` are the public selection and basket surfaces. Record buyer and staff rollout settings independently. **Worked example: Not run.**

## Connected features

- [[03 Test Cases/Events/02 Manage/04 Seating]]
- [[03 Test Cases/Assigned Seating/SPD-2635-full-table-partial-removal-qase-case]]
- [[03 Test Cases/Holds/Holds QA Library]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-4722](https://app.qase.io/case/SPT-4722) · Core - Assigned Seating - Verify real-time seat reservation and release updates
- [SPT-2873](https://app.qase.io/case/SPT-2873) · Core - Packages + Assigned Seating - Verify Seat Release on Custom Package Void/Refund/Hold Release
- [SPT-2876](https://app.qase.io/case/SPT-2876) · Core - Packages + Assigned Seating - Verify Seat Release on Preset Package Void/Refund/Hold Release
- [SPT-5265](https://app.qase.io/case/SPT-5265) · Core - Inventory - Keep package seats correct and prevent a second sale of occupied seats
