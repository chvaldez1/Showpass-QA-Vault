---
title: Winter Classic Hockey Series - Beta Draft
date: 2026-11-30
tags:
  - qa/browser-testing
  - events
  - assigned-seating
---

# Winter Classic Hockey Series

**Winter Classic Hockey Series — QA** was saved as recurring Draft **651211** in Showpass Beta under **1859-qa-cad**. The three game drafts run January 8–10, 2027, from **7:00 to 9:30 p.m. Mountain time** each day. **Giants Stadium** was assigned on the parent and its layout reopened on all three dates. The event uses **Sports** and the existing Calgary location **QA 8010 Basic full address**. [Basic info](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/basic-info/) · [Parent seating](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/seating/)

**Realistic event setup.** The Calgary Ridgebacks host the Bow Valley Wolves for Opening Night, Rivalry Night, and the Series Finale. Doors open at 6:00 p.m. each day. The Organizer Builder added two reserved-seat ticket types, guest entry notes, and a post-purchase message. Both tiers were verified on every dated draft. The Organizer will assign seats to the tiers. [Tickets](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/ticket-types/)

## Setup and scope

The Organizer Tester verified the selected organization and recurring controls in the existing Codex in-app browser. The Release Engineer reviewed Plan 1 and the independent QA Lead approved it. For Plan 2, both Masters reviewed occurrence doors, ticket propagation and the relationship between capacity and seat assignments. The Release Engineer reviewed the full setup and the independent QA Lead approved it and reviewed the results. The four drafts were retained. No seat assignments, publication or checkout were performed. No bugs were confirmed. Evidence below is from the reopened Dashboard pages.

## TC-01 Save and reopen the recurring schedule

**Start here.** Showpass Beta → **Create event** in **1859-qa-cad**. Use **Several dates or showtimes**.

1. Set **Event Name** to **Winter Classic Hockey Series — QA**, choose the **QA 8010 Basic full address** saved location and `America/Edmonton` timezone, and select **Sports**. Under **Date and time → Generate dates → Repeat daily**, generate January 8–10 from **7:00 PM** to **9:30 PM** and select **Add dates**. Select **Create event** and reopen **Basic info**.

   **Expected.** One Draft opens with three distinct same-day games at those times in the selected timezone.

   **Actual — Passed.** **Basic info** reopened on Draft **651211** with **3 dates added**, the selected location and category, and the exact start and end time on each date. **Build → All events → Draft → 3 events** displayed three dated records with matching start and end times. [Reopened Basic info](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/basic-info/)

## TC-02 Attach Giants Stadium and verify the dated games

**Start here.** Open recurring Draft **651211** in the same Beta organization and select **Seating** from the event sections menu.

1. Enter **Giants Stadium** into **Search seating maps**, select the sole exact match, and select **Use this map**. Reopen the parent **Seating** page. From **Build → All events → Draft**, filter for the series, expand **3 events**, and open **Edit → Seating** for each dated game.

   **Expected.** The parent retains its assigned layout after reload and each of the three game drafts has the inherited layout.

   **Actual — Passed.** The selected map loaded after a fresh parent read. All three game records displayed **Draft** and reopened **Seating** with the same 23 suite labels as the parent, including **Suite 1**, **Suite 12**, and **Suite 24**. [Parent seating](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/seating/)

   | Game | Draft ID and seating page | Local time |
   | --- | --- | --- |
   | January 8, 2027 | [651212](https://beta.showpass.com/manage/events/winter-classic-hockey-series-q-27-01-08-20-8243/seating/) | 7:00–9:30 p.m. |
   | January 9, 2027 | [651213](https://beta.showpass.com/manage/events/winter-classic-hockey-series-q-27-01-09-20-7246/seating/) | 7:00–9:30 p.m. |
   | January 10, 2027 | [651214](https://beta.showpass.com/manage/events/winter-classic-hockey-series-q-27-01-10-20-6051/seating/) | 7:00–9:30 p.m. |

## TC-03 Save the matchup, game guide and doors

**Start here.** In **1859-qa-cad**, open **Basic info** on Draft **651211**. The three recurring games already appear in **Event Date & Time**.

1. Update **Event description** with Calgary Ridgebacks vs. Bow Valley Wolves, the three game labels, date-specific admission and mobile check-in guidance. Select **Add Open Time** on all three rows, confirm that each row has 6:00 p.m. doors on the same date, then select **Save changes**. Wait for the update confirmation and reopen the parent and the three dated drafts.

   **Expected.** The parent retains the listing and all three games retain their own dates with doors at 6:00 p.m. and game times of 7:00–9:30 p.m. Mountain.

   **Actual — Passed.** The fictional matchup and January 8 **Opening Night**, January 9 **Rivalry Night**, and January 10 **Series Finale** reopened in the listing. All three dated drafts reopened at the expected times. The original location and **Sports** category persisted. The tag picker offered no matching existing hockey or series tags. The fictional teams are named in the description. [Basic info](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/basic-info/)

## TC-04 Save and verify both ticket tiers per game

**Start here.** Open **Tickets** on Draft **651211**. The page displayed **Create first ticket type**.

1. Select **Add ticket type** twice and save the two public rows below. Open **Edit ticket type** on each row, set **Description** and **Maximum purchase limit**, select **Continue** and then **Save** on **Tickets**. Reopen the parent and dated **Tickets** pages.

   **Expected.** Both tiers appear on the parent and on games **651212–651214** with matching prices, per-game caps, limits and descriptions.

   **Actual — Passed.** Both tiers reopened on the parent and all three games with the values below. The capacities are per game. The number of seats available to sell will depend on the seat assignments. [Parent Tickets](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/ticket-types/)

   | Ticket type | Base price | Cap per game | Max per order | Description |
   | --- | ---: | ---: | ---: | --- |
   | Bowl Reserved | CA$28 | 60 | 8 | One reserved bowl seat for the game date selected. |
   | Club Reserved | CA$52 | 24 | 4 | One reserved club-section seat for the game date selected. |

## TC-05 Save entry notes and the buyer confirmation message

**Start here.** Open **Legal & important info** on Draft **651211**.

1. Add **Each ticket is valid for the date shown on it** and **Have your mobile ticket ready at the entrance** in **Important info & restrictions**, then select **Save changes**. Open **Order form**, enter the message in **Confirmation → Post-purchase message**, and select **Save**. Reopen both pages.

   **Expected.** Both entry notes and the message survive a fresh page load.

   **Actual — Passed.** Both notes reopened with the existing organization refund policy and terms checkbox. **Post-purchase message** reopened with `Check the date and seat on each mobile ticket before heading to the arena. Doors open at 6:00 p.m. Mountain time and puck drop is at 7:00 p.m.` [Legal & important info](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/legal/) · [Order form](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/order-form/)

## Continuation handoff

> Showpass Beta, **1859-qa-cad**. [Recurring Draft 651211](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/basic-info/) and game drafts **651212–651214** were checked on November 30, 2026. The games run January 8–10, 2027, from 7:00 to 9:30 p.m. Mountain, with doors at 6:00 p.m. [Tickets](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/ticket-types/) shows **Bowl Reserved** (CA$28, cap 60 per game, max 8) and **Club Reserved** (CA$52, cap 24 per game, max 4). Both tiers reopened on all three dates. The Organizer owns seat assignment on [parent Seating](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/seating/). Select the intended seat blocks and assign each to its ticket type, then reopen each game’s **Seating** page to check the inherited assignments. The drafts were retained. Publication, purchase, and check-in are **Not run**.

## Results

| Check | Result | Saved proof |
| --- | --- | --- |
| [TC-01](#tc-01-save-and-reopen-the-recurring-schedule) | Passed | Draft 651211, three same-day schedule rows, Sports, saved Calgary location and Mountain time. |
| [TC-02](#tc-02-attach-giants-stadium-and-verify-the-dated-games) | Passed | Giants Stadium selected on the parent, with the same layout reopened on all three Draft games. |
| [TC-03](#tc-03-save-the-matchup-game-guide-and-doors) | Passed | Listing saved and all three game drafts reopened with 6:00 p.m. doors and their original game times. |
| [TC-04](#tc-04-save-and-verify-both-ticket-tiers-per-game) | Passed | Both priced tiers, per-game capacity, purchase limits, descriptions and public visibility reopened on the parent and all three games. |
| [TC-05](#tc-05-save-entry-notes-and-the-buyer-confirmation-message) | Passed | Two entry notes and the post-purchase message survived reload. |
