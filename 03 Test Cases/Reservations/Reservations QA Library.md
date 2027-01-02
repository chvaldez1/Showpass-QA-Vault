---
title: Reservations QA Library
tags:
  - qa/test-cases
---

# Reservations QA Library

In Showpass Guestlists, a request creates a reservation for a date and party size. Approval and guest check-in change that same booking. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Use an enabled Guestlist configuration, controlled contact details, requested date and independently known party size. Match the new pending row in staff view, then check approval and saved arrived count when assigned.

## From guest request to arrival at the door

A public Guestlist widget collects one request for a party. With Event selection enabled, the chosen eligible Event supplies the booking date in the Venue’s time zone. The widget supplies the arrival time and maximum party size. An accepted submission creates a **Pending** reservation tied to the Venue, widget and Event. A staff decision updates that reservation. At the door, staff record individual arrivals against the approved party. Party size and arrived count answer different questions. This journey requires no paid order or organizer payout. [Guestlist setup](https://help.showpass.com/hc/en-us/articles/360023664174) · [Guestlist check-in on the web](https://help.showpass.com/hc/en-us/articles/5554877318551)

**Worked example · Not run.** Use an event-enabled widget with a maximum party of three and a configured arrival time of 6 p.m. Submit a party of three for an eligible Saturday Event. In **Operations → Guestlists**, find the pending party by contact and date. Capture its reservation ID, verify Saturday at 6 p.m. local time, and approve it. Check that the same reservation now shows three expected and zero arrived. At the door, press plus twice and wait for the saves. After refreshing, expect two arrived. Press minus once and reload. Expect the display to show one checked in out of three. Two guests still have to arrive. A separate Sunday booking for the same contact keeps its original count.

For integration proof, assert the widget origin, Venue, Event, party size and review decision on the same reservation. Verify that reversing one arrival removes the selected check-in record. Submit a party of four to the same widget in a separate validation check and expect rejection without a new reservation. The client queues arrival changes, so final counts must survive a fresh read.

**Source anchors.** In `web-app` at `ee602aa231cb`, see `apps/reservations/services/booking/submit_public_guestlist.py:36` (submission and arrival date) and `apps/reservations/services/booking/reservation_decision.py:16` (staff review). In `showpass-frontend` at `19ae62e87b5b`, `packages/core/src/app-contexts/dashboard/features/reservations/hooks/useGuestlistCheckInActionQueue.ts:79` distinguishes adding an arrival from deleting a particular check-in.

## Connected features

- [[03 Test Cases/Check-In/Check-In QA Library]]
- [[03 Test Cases/Widget/Widget QA Library]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-3769](https://app.qase.io/case/SPT-3769) · Widget - Guest List - Submission - Submit a guestlist request via public widget
- [SPT-3776](https://app.qase.io/case/SPT-3776) · Dashboard - Guestlists - Approval - Approve a pending widget submission
- [SPT-3775](https://app.qase.io/case/SPT-3775) · Dashboard - Guestlists - Check in guests using plus/minus controls
- [SPT-4805](https://app.qase.io/case/SPT-4805) · Core - Guestlists - Update Arrival Date and Time for Approved Guestlists Entry
