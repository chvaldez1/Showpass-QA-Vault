---
title: Pulse Room EDM Night Membership - Beta Draft
date: 2026-11-27
tags:
  - qa/browser-testing
  - memberships
---

# Pulse Room EDM Night Membership

## Overview

The Organizer Builder created and reopened **Pulse Room EDM Night Membership (QA)**, Group **20452**, in Showpass Beta **1859-qa-cad**. The one-time Draft expires when **Pulse Room EDM Night** ends at **2:00 a.m. Pacific on November 13, 2032**. Both Levels were reopened. The Plus Level’s saved discount applies only to General Admission on Event **651182**. [Membership editor](https://beta.showpass.com/manage/memberships/20452/) · [Event editor](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/basic-info/)

## Confirmed bugs

No bugs were confirmed during the setup.

## Test index

- [TC-01 Verify the Organization and existing Event](#tc-01-verify-the-organization-and-existing-event)
- [TC-02 Save and reopen the Draft Membership and Levels](#tc-02-save-and-reopen-the-draft-membership-and-levels)
- [TC-03 Save and reopen the Plus ticket discount](#tc-03-save-and-reopen-the-plus-ticket-discount)

## Setup and review

The Organizer Builder ran Plan 2 on November 27, 2026 in the signed-in Codex in-app Beta Dashboard. The Release Engineer passed short review after the owner added the required one-time expiry. The independent QA Lead approved Plan 2 with a stop if the matching Event or ticket was unavailable in the benefit picker. The scoped saves created a new Draft Group, two Levels and one Level benefit. [[03 Test Cases/Memberships/K-pop Club Monthly Membership - QA City|Comparable Draft setup]] · [[03 Test Cases/Events/Pulse Room EDM Night - Beta Draft|Existing Pulse Room Event setup]]

## TC-01 Verify the Organization and existing Event

1. Open the Organization selector, then **Organization → Organization settings → General**.

   **Expected.** The active Organization is `1859-qa-cad`, Venue `1859`, with CAD currency.

   **Actual — Passed.** General showed Venue `1859`, Canadian Dollars, and `Canada/Eastern`. The signed-in Organizer could open **Build → All memberships → Create membership**. [Organization settings](https://beta.showpass.com/manage/organization/settings/)

2. Read **Basic info** and **Tickets** on the existing Pulse Room Event. Review the **Published** and **Draft** lists under **Build → All memberships** for the exact proposed Group name.

   **Expected.** Event `651182` at The Pearl ends at 2:00 a.m. Pacific on November 13, 2032. General Admission is Ticket Type `1631544`. Neither membership list has an exact name match.

   **Actual — Passed.** The Event header, location, timezone and end time matched. The General Admission action identified ticket `1631544`. The loaded membership lists showed no exact match before creation. [Event editor](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/ticket-types/)

## TC-02 Save and reopen the Draft Membership and Levels

1. In **Create membership**, enter `Pulse Room EDM Night Membership (QA)`. Set **Renewal Frequency** to **One Time**, **Expiry Date & Time** to November 13, 2032 at **5:00 a.m. EST**, and **Membership Description** to `For Pulse Room EDM Night at The Pearl in Vancouver, November 12–13, 2032. Choose Standard or Plus.` Select **Create membership**.

   **Expected.** A Draft saves with the expiry at the show’s end, equivalent to 10:00 UTC.

   **Actual — Passed.** **Membership created successfully** opened Group `20452`. After both Level saves and the benefit save, **Build → All memberships → Draft** showed the Group with two Levels and zero Members. **Edit Membership** reopened showing **One Time**, November 13, 2032, **5:00 AM EST**, and the exact description. The saved editor screenshot is in the run chat. [Membership editor](https://beta.showpass.com/manage/memberships/20452/)

2. Under **Membership Levels → Add Level**, create **Pulse Room Standard** at CAD 19.00 with inventory 20 and **Pulse Room Plus** at CAD 29.00 with inventory 10. Keep **Purchase Limit** at 1 and **Visibility** at **Public** on each Level. Reopen each row with **Edit membership level**.

   **Expected.** Each editor shows its saved name, price, inventory, purchase limit and visibility.

   **Actual — Passed.** Both editors displayed the exact values. [Standard Level 9843](https://beta.showpass.com/manage/memberships/20452/levels/9843/) · [Plus Level 9844](https://beta.showpass.com/manage/memberships/20452/levels/9844/)

## TC-03 Save and reopen the Plus ticket discount

1. Open **Pulse Room Plus → Level Benefits → Add Benefit → Discount**. In **Single Event**, search `Pulse Room EDM Night`. Select the exact show on November 12–13, 2032. Set **Discount Percent** to 10 and **Per Member Limit** to 2. Clear the five other ticket switches and leave **General Admission** checked. Confirm the form shows **1 Event selected** and **1 Ticket type selected**, then select **Save**.

   **Expected.** The existing Event `651182` and ticket `1631544` are available. The Plus discount saves for that ticket alone.

   **Actual — Passed.** The picker result identified Event `651182`. The selected **General Admission** switch identified ticket `1631544`. The six switches started checked, and only General Admission was checked at save. Showpass displayed **Membership Benefit Created**. [Plus Level Benefits](https://beta.showpass.com/manage/memberships/20452/levels/9844/benefits/)

2. Reload **Level Benefits** and open **Edit membership benefit**.

   **Expected.** The saved Plus benefit still shows 10%, two uses per Member and only General Admission on the exact Event.

   **Actual — Passed.** The reopened benefit showed **10%**, **Per Member Limit 2**, **1 Event selected**, **1 Ticket type selected**, and **General Admission** `1631544` checked. The five other switches were off. The Dashboard identifies the saved benefit by its row in Plus Level `9844`. [Plus Level Benefits](https://beta.showpass.com/manage/memberships/20452/levels/9844/benefits/)

## Continuation handoff

> On November 27, 2026, Showpass Beta `1859-qa-cad` retained one-time Draft Membership Group **20452**, Standard Level **9843** and Plus Level **9844**. The Group expires at the Pulse Room Event’s end at **2:00 a.m. Pacific on November 13, 2032**. Plus has a verified **10%** discount for **General Admission 1631544** on Event **651182** with **2 uses per Member**. The Group editor was left open. The new test records are retained and no cleanup is pending. Publication, purchase and redemption are **Not run**. For a separately authorized Customer Tester assignment, first confirm a purchasable Beta fixture and approved test payment setup. Compare a Plus Member and a Standard Member with one General Admission ticket in separate baskets. Expect the benefit on the Plus basket only. Stop before payment. [Group](https://beta.showpass.com/manage/memberships/20452/) · [Plus benefit](https://beta.showpass.com/manage/memberships/20452/levels/9844/benefits/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Organization and Event](#tc-01-verify-the-organization-and-existing-event) | Passed | Venue 1859, CAD, Event 651182, General Admission 1631544 and duplicate check. |
| [TC-02 Draft Membership and Levels](#tc-02-save-and-reopen-the-draft-membership-and-levels) | Passed | Group 20452 reopened from Draft with the exact expiry, both Levels and zero Members. |
| [TC-03 Plus ticket discount](#tc-03-save-and-reopen-the-plus-ticket-discount) | Passed | Reopened 10% discount, limit of two per Member, and General Admission alone. |
| Publication, purchase and redemption | Not run | Setup finished at saved Draft configuration. |
