---
title: Check-In QA Library
tags:
  - qa/test-cases
---

# Check-In QA Library

The Dashboard Check-in entry and the older Check In cases cover admission and pickup on specific UI variants. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Start with the intended Event occurrence and an issued test ticket. Match the exact item, admission state and history after the action. Track the employee's role, and use an independent ticket for a transfer or void branch.

## Which purchase does a door scan admit?

A buyer’s **Universal QR Code** identifies their account. An order code identifies one invoice. Both can lead to more than one purchased ticket. Dashboard Check-in first applies the employee’s inventory selection. With exactly one matching ticket, the scanner attempts the action immediately. With several, the employee chooses an item. The ticket chosen and its admission history tell you who was admitted. The account or invoice lookup alone cannot answer that question. [Buyer guide to the Universal QR Code](https://help.showpass.com/hc/en-us/articles/360023832133) · [Organizer guide to Check-in](https://help.showpass.com/hc/en-us/articles/44546817472151)

**Worked example · Not run.** Give one buyer two unused Saturday General Admission tickets from separate orders and one unused Sunday ticket. Use ordinary single-entry tickets and record all three ticket IDs and their parent order IDs. At the Saturday door, select only Saturday General Admission in Dashboard Check-in and scan the buyer’s Universal QR Code. Expect the two Saturday tickets to be offered. Before choosing one, verify neither has an admission. Admit one and reopen the ticket histories. Expect one admission on that ticket, zero on its Saturday sibling and zero on Sunday. Scan the admitted ticket’s individual code again and verify the duplicate attempt adds no second admission. With the Sunday ticket type selected, scanning the account code now has one matching ticket and can admit it immediately.

For a separate order-code check, start with fresh unused tickets across two orders. Scan the first order’s code with both orders’ ticket types selected. Only eligible tickets on the first invoice should be reached. Save ticket IDs, invoice IDs and admission counts as proof. A successful admission updates ticket history on a fulfilled purchase. It does not create another sale or organizer payout.

**Source anchors.** In `web-app` at `ee602aa231cb`, `apps/tickets/services/scan/venue_ticket_item_check_in_search.py:31` distinguishes account and invoice codes, and `apps/tickets/models/ticket_lifecycle/ticket.py:1126` saves ticket history. In `showpass-frontend` at `19ae62e87b5b`, under `packages/core/src/app-contexts/dashboard/features/check-in/`, see `domain/check-in-query-builders.ts:310` for inventory filters and `hooks/useCheckInScannerInput.ts:266` for the single-match and multiple-match paths.

## Connected features

- [[03 Test Cases/Check In/check-in-qase-test-cases]]
- [[03 Test Cases/Box Office/Box Office Test Cases]]
- [[03 Test Cases/Group Sales and Transfers/spw-21449-required-ticket-transfer-question-test-cases]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-5497](https://app.qase.io/case/SPT-5497) · Dashboard - Check In - Use a package barcode for one selected included ticket
- [SPT-5498](https://app.qase.io/case/SPT-5498) · Dashboard - Check In - Reject a package barcode with multiple eligible child types
- [SPT-5759](https://app.qase.io/case/SPT-5759) · Dashboard - Check In - Pick up a product using its barcode without selecting an event
- [SPT-5760](https://app.qase.io/case/SPT-5760) · Dashboard - Check In - Reject access from an inactive member
