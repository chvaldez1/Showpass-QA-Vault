---
title: SPD-2764 Connected Rows - Beta Run
date: 2026-11-30
tags:
  - qa/browser-testing
  - assigned-seating
---

# SPD-2764 Connected Rows Beta Run

## Overview

Public checkout **Review** cleared B6–8 twice after the map changed during an open removal confirmation. The cart was still active when the Customer confirmed. The expected reload instruction was missing. [BUG-01 Jira draft](#bug-01-jira-draft)

The Organizer Tester created Space **2292** and two test Events in Beta Venue **1859** and published the Events as **Sellers only**. The A/B connection and both Events’ eight seat assignments survived reopening. Public checkout and Web Box Office accepted B7–8 and identified B7 when B6 and B8 were selected. Both test carts were cleared.

The Beta build revision was unavailable in the Dashboard. The local frontend revision `b73f94c397` contains the PR #7931 merge commit. The corresponding backend change is PR #12441. [SPD-2764](https://showpass.atlassian.net/browse/SPD-2764) · [Frontend PR #7931](https://github.com/showpass/showpass-frontend/pull/7931) · [Backend PR #12441](https://bitbucket.org/showpass/web-app/pull-requests/12441)

[Test index](#test-index) · [Qase coverage and draft](#qase-coverage-and-draft) · [Results](#results)

## Confirmed bugs

| Bug | Where | Customer impact |
| --- | --- | --- |
| [BUG-01](#bug-01-jira-draft) | Public checkout **Review → Additional Actions Required → Remove** | Confirming after a seating-map change removes the Event’s seats from the cart. The shopper has to choose seats again and could lose access to the original seats. |

Map creation briefly displayed “The map was created, but it could not be assigned to this event. Try assigning it again.” The attachment appeared on the same page and survived reload. The warning occurred once during setup.

## Test index

- [TC-01 Save the connection and verify the inspector](#tc-01-save-the-connection-and-verify-the-inspector)
- [TC-02 Rename and compare equal row names](#tc-02-rename-and-compare-equal-row-names)
- [TC-03 Expand, disconnect, undo, and duplicate](#tc-03-expand-disconnect-undo-and-duplicate)
- [TC-04 Reject incompatible rows and invalidating edits](#tc-04-reject-incompatible-rows-and-invalidating-edits)
- [TC-05 Prevent only real isolated seats](#tc-05-prevent-only-real-isolated-seats)
- [TC-06 Load a Best Available recommendation across a seam](#tc-06-load-a-best-available-recommendation-across-a-seam)
- [TC-07 Discard stale native work and apply current work once](#tc-07-discard-stale-native-work-and-apply-current-work-once)
- [TC-08 Recheck a changed map after web confirmation](#tc-08-recheck-a-changed-map-after-web-confirmation)
- [BUG-01 Jira draft](#bug-01-jira-draft)
- [TC-09 Select waitlist section and quantity](#tc-09-select-waitlist-section-and-quantity)
- [TC-10 Read and disconnect with authoring disabled](#tc-10-read-and-disconnect-with-authoring-disabled)

## Setup and prerequisites

**Session.** Showpass Beta, Codex in-app browser, signed-in Organizer in **1859-qa-cad**. Organizer Tester owns the run, with Public, Customer, and Box Office Tester coverage by actor. The Release Engineer reviewed the plans. The independent QA Lead approved fixture setup, builder checks and restoration, then reviewed the scoped flag check, publication, checkout, waitlist, staff hold, stale dialog and hidden-seat preflight.

| Test record | Saved setup |
| --- | --- |
| [Space 2292](https://beta.showpass.com/manage/build/spaces/2292/) | **QA SPD-2764 Row Connections**. Main has A1–5 and B6–8 connected. C9–10 is independent. One section, three rows, ten seats. |
| [Control 651207](https://beta.showpass.com/manage/events/qa-spd-2764-seating-control/seating/) | **QA SPD-2764 Seating Control**, Feb 10, 2027, 7–9 p.m. Mountain. |
| [Variants 651208](https://beta.showpass.com/manage/events/qa-spd-2764-seating-variants/seating/) | **QA SPD-2764 Seating Variants**, Feb 11, 2027, 7–9 p.m. Mountain. |

Both Events use the saved Calgary location **QA 8010 Basic full address** (ID **16144**), share Space **2292**, and have a CA$10 **QA Reserved Seat** ticket type with capacity 10 and A1–B8 assigned. **Prevent isolated seats** was checked on both after fresh Dashboard reads. C9–10 was unassigned. Initial builder proof was collected with both Events in Draft. After the user's publication approval, **Basic info → Visibility** was saved as **Sellers only** and verified before and after publishing. [Control public link](https://beta.showpass.com/qa-spd-2764-seating-control/) · [Variants public link](https://beta.showpass.com/qa-spd-2764-seating-variants/)

The browser run displayed the saved connector, staff map, hold comparison, and the empty checkout after the failed removal. Browser images were shown in the run chat. The report preserves the observed text and values. Local screenshot files are unavailable.

## TC-01 Save the connection and verify the inspector

**What this tests.** The Organizer can create a connection that survives reopening, and independent rows show no connection card.

**Start here.** In the Venue 1859 Dashboard, use **Build → Seating maps → All maps**, then **Edit** on **QA SPD-2764 Row Connections**. To see row pieces, choose **Editable elements → Rows, tables, and GA**, then double-click **Main**.

1. Select row A, Shift-select row B, choose **Connect rows**, save, and reload. Open **Main** again and select A.
   - **Expected.** The canvas shows the seam from 5 to 6. The **Connected rows** card lists both pieces.
   - **Actual — Passed.** The dashed connector was visible between 5 and 6, and the card listed **Row A: 1–5** and **Row B: 6–8** after reload.
2. Select row C on the same map.
   - **Expected.** C's inspector has no **Connected rows** card.
   - **Actual — Passed.** The inspector showed C independently.

## TC-02 Rename and compare equal row names

**What this tests.** A row name is a display label. Changing it preserves the saved group, and an equal name does not join another row to the group.

**Start here.** Space 2292 with the connection saved and the **Main** section open.

1. Select B, enter `B Test` in **Name**, commit the edit, save and reload. Select the renamed row.
   - **Expected.** The inspector still lists the original A and the renamed B with its original seat range.
   - **Actual — Passed.** The saved name normalized to **B TEST**. The inspector still listed A1–5 and B TEST6–8. B was restored and saved.
2. Select unconnected C and enter `A` in **Name**. Select that physical row and inspect the card. Restore C.
   - **Expected.** The second A has no **Connected rows** card.
   - **Actual — Passed in the editor.** The C piece showed **Name A** and no connection card. The saved fixture was verified with the original names after cleanup.

## TC-03 Expand, disconnect, undo, and duplicate

**What this tests.** Selection expansion preserves extra rows, disconnect clears all members, and copying respects group membership.

**Start here.** Space 2292, Main open, A and B connected and C independent.

1. Select A and Shift-select C. Choose **Select connected rows**.
   - **Expected.** The inspector shows three selected items, including A, B, and C.
   - **Actual — Passed.** The selection grew from two to three and the group still listed A/B.
2. Select a connected member and use **Select connected rows → Disconnect rows**. Use **Undo**, then **Redo**, then **Undo** to restore.
   - **Expected.** Disconnect clears the group. Undo restores both members and Redo clears them again.
   - **Actual — Passed in the editor.** The card disappeared after Disconnect, returned with A/B after Undo, and disappeared again after Redo.
3. Clear selection on empty canvas. Select A, choose **Select connected rows → Duplicate**, and inspect the copies. Undo. Then select only A and choose **Duplicate**.
   - **Expected.** The complete copy shows its two copied members and the partial copy has no connection card.
   - **Actual — Passed in the editor.** The full copy listed **A Copy: 1–5** and **B Copy: 6–8**. The single **A Copy** had no card. Both copies were removed through Undo.
4. In **Main**, add an ordinary row D with **Capacity 2**, **Offset 10**, and **Step 1**. Select D with saved C and choose **Connect rows**.
   - **Expected.** The group lists C9–10 and newcomer D11–12.
   - **Actual — Passed in the editor.** Both pieces appeared in the card. The run ended with C independent and D removed. The existing local builder suite also asserted that a saved and a new row can go through one save without replacing saved seats.

## TC-04 Reject incompatible rows and invalidating edits

**What this tests.** An incompatible selection explains the blocked action. Changes that break an existing connection require disconnecting first.

**Start here.** Use only the dedicated test map. For a reusable run, work from an isolated copy or remove the temporary additions through the editor afterward. The editor can autosave.

1. Compare C and an ordinary second row using these settings. Select both after each change.

   | Comparison | Expected and observed Beta message |
   | --- | --- |
   | C9–10 and D10–11 | “Connected rows cannot contain duplicate seat numbers.” |
   | C9–10 and D12–13 | “Seat numbers must be consecutive between every selected row.” |
   | C at step 1 and D at step 2 | “Rows must use the same positive numbering step.” |
   | C10,12 and D11,13, both at step 2 | “The selected seat ranges overlap.” |
   | An ordinary row plus a square table, with the table’s **Full purchase required** switch both off and on | “Only ordinary rows with seats can be connected.” |

   **Actual — Passed.** **Connect rows** stayed disabled in all five comparisons. The cross-section and nonnumeric cases were verified separately against the local validator. In Beta, opening another section replaced the active row selection, and the seat inspector exposed no label editor.
2. Connect the unassigned C9–10 and D11–12. Change D’s **Offset** from 10 to 11, then try **Delete** on D.
   - **Expected.** Both actions explain that the user must disconnect first, leaving C/D connected.
   - **Actual — Passed.** Both showed “Disconnect these rows before making this change.” D remained in the group with range 11–12.

## TC-05 Prevent only real isolated seats

**What this tests.** Isolated-seat prevention crosses a real seam, and unavailable seats stop it.

**Start here.** On Control 651207, confirm A1–B8 are available. Use the direct public event page → **Buy Tickets**. For staff, use **Box Office → Sell → Search**, choose the Control event, then **Select seats** with **Your cart is empty** visible. Use Variants 651208 for unavailable-seat comparisons.

1. In the seat picker, select B8, then B7. Inspect the exact cart or review seats.
   - **Expected.** The two seats can proceed to review without adding or requiring B6.
   - **Actual — Passed in public checkout and Web Box Office.** Both staged exactly B7 and B8. Public **Review** and staff **Cart** each listed those two seats. Checkout stopped before payment. The test cart was removed and verified empty in each channel. Widget and native live clients were not exercised.
2. Clear the test selection. Select B8, then B6 with A1–5 still available. Compare with Variants using A5 unavailable in the tested channel, then select B8 and B7 again.
   - **Expected.** The first action flags B7. With A5 unavailable, the second action flags B6. Run hidden, sold, held by another basket, and ineligible states independently. A seat hidden from the public may remain available to eligible staff.
   - **Actual — Passed for public and staff selection and the public ineligible comparison.** Public checkout and Web Box Office each showed **Additional seat selection required** for B7 while attempting B6 with B8 already staged. On Variants, removing only A5’s ticket assignment made it unavailable in the public map, and B8 then B7 flagged B6. The assignment was restored and reopened at **8 / 10 assigned**.
3. With two tabs in the existing Beta session, reserve only A5 in the clean staff **Cart**. Reload the public Control picker in the other tab. Try B8, then B7. Cancel and clear the public selection, then clear the staff cart and reload both.
   - **Expected.** A5 is unavailable to the public shopper during the staff hold. B7 triggers an isolated B6 warning. After cleanup, A5 is available again.
   - **Actual — Partial.** A5 became unavailable while visible in the staff cart and available again after release. Selecting B8 then B7 opened **Additional seat selection required**. The dialog text captured during the hold did not identify the additional seat. The public selection and staff cart were cleared.
4. In the builder on Space 2292, use **Seats** and select A5. Check for **Hidden from public**.
   - **Expected.** The control can set up an otherwise eligible seat as hidden from public sales.
   - **Actual — Blocked at setup.** The seat inspector showed **Accessible Seating**, **Limited Visibility**, and **Seat score**. The **Hidden from public** control was absent. No flag or seat setting changed. A sold-seat fixture was unavailable under the run’s no-order scope.

## TC-06 Load a Best Available recommendation across a seam

**What this tests.** Staff can open a recommendation for both physical rows before their section is loaded, and an incomplete load preserves the previous selection.

**Start here.** Web Box Office with an authorized map of at least 4,500 total seats, connected A/B pieces, and filler seats outside the tested inventory. Keep **Always show seats and areas to customers** off and confirm the target section has yet to load.

1. Open **Best Available** with quantity 4 in a setup that favors A5 with B6–8. Open the recommendation. Repeat with a controlled response missing one requested seat and a known draft already selected.
   - **Expected.** All four exact seats load, including the A and B physical row labels. With incomplete geometry, the known draft remains intact.
   - **Actual — Partial Beta.** From the unopened Control staff seat picker, selecting **6 tickets** produced a recommendation for A3–5 and B6–8. Clicking it staged all six exact labels, and the staged selection was cleared. The ten-seat map had its seats rendered already, so deferred geometry and incomplete live response are unverified. The focused web Jest suites passed.

## TC-07 Discard stale native work and apply current work once

**What this tests.** An obsolete request cannot write or navigate. A matching accepted first-cart result advances once. Two queued seat removals preserve other cart lines.

**Start here.** Use an assigned native QA build with controlled header and basket responses, a fresh cart, and a separate test cart with seats and a product.

1. Delay the header or basket response after **Continue**, then change selection, event/access/cart, leave and reenter, or double-tap **Continue**. Release each response in isolation. Repeat with the matching accepted first-cart response.
   - **Expected.** Obsolete work does not submit or navigate. The accepted current response advances once.
   - **Actual — Local only.** The mocked native component runs passed. A physical-device run was unavailable.
2. In review, queue two known seat removals behind delayed responses. Repeat with a missing response.
   - **Expected.** Other seats and products remain. Without a usable response, review remains open.
   - **Actual — Local only.** The mocked native runs passed.

## TC-08 Recheck a changed map after web confirmation

**What this tests.** A map revision change during an open seat add/remove confirmation cancels stale work and preserves the basket.

**Start here.** Use Beta Control 651207 and an empty public cart. Open Space 2292 through **Dashboard → Build → Seating maps → All maps → Edit** in a separate tab within the same authorized session. In the editor, use **Editable elements → Rows, tables, and GA** and double-click **Main**. C9–10 is a separate unassigned row and can be renamed for this test.

### TC-08A Stale add in the public seat picker

1. Open **Buy Tickets** on Control. Select B8, then B6. Leave **Additional seat selection required** open after it lists B7.
   - **Expected.** Only B8 is staged. The prompt lists the additional B7 required to select B6.
   - **Actual — Passed.** The modal had the expected B6 heading and B7 in the seat list.
2. In the editor tab, rename C to `C TEMP`, save, and reopen Space 2292. Verify the new name, switch back to the pending dialog, and choose **Continue**.
   - **Expected.** “The seat map changed. Reload the map before changing your seats.” B8 remains staged and the cart stays empty.
   - **Actual — Passed.** The exact reload message appeared, the public picker retained only B8, and fresh checkout showed an empty cart. C was restored and reopened. Browser request instrumentation was unavailable.

### TC-08B Stale grouped removal in public Review

1. On Control, use **Buy Tickets** to select B8, B7 and B6. In the picker choose **Continue | 3**. On **Add-ons**, choose **Continue** to open **Review**. Confirm the three seats and that time remains. Click the individual removal control beside B7.
   - **Expected.** **Additional Actions Required** opens for **Section Main, Row B, Seat 7**. Review still contains B6, B7 and B8.
   - **Actual — Passed.** Review listed the three seats. The dialog offered **Remove** for all Event tickets or the link to change seats. The rerun showed a fresh cart timer and three items.
2. Keep the dialog open. In the editor tab, rename C to `C TEMP`, save, and reload. Reopen **Main** and verify the saved C TEMP name. In the checkout tab, confirm the cart still holds three items and the timer is active. Click **Remove** once. Observe the first result within 11 seconds and reload checkout.
   - **Expected.** The reload message appears and fresh checkout retains B6, B7 and B8.
   - **Actual — Failed twice.** Checkout showed **Oops! Your cart is empty!** after **Remove**, with no reload guidance. On the rerun, Review showed all three items and an active timer immediately before **Remove**. Fresh checkout remained empty.
3. Restore C’s name, save it, and reopen Space 2292 and both Events.
   - **Expected.** C is independent with its original name, A/B remain connected, and both Event assignments remain intact.
   - **Actual — Passed.** C was restored. A1–5 and B6–8 still appeared in the connection card. Both Events reopened with eight assignments and **Prevent isolated seats** on.

### BUG-01 Jira draft

**Draft only. No Jira issue was created.**

**Title**  
fix (checkout) | Stale removal confirmation removes the Event’s seats after a map change

**GIVEN** In Showpass Beta, the Control test Event has Main rows A1–5 and B6–8 connected, and **Prevent isolated seats** is on. A signed-in Customer has B6, B7 and B8 in checkout **Review** with time left.

**WHEN** The Customer clicks the remove control beside B7 and leaves **Additional Actions Required** open. An Organizer renames the separate row C in the shared seating map and saves. The Customer clicks **Remove** in the original dialog.

**THEN** Checkout shows **Oops! Your cart is empty!**, and all three test seats are gone after refresh. Checkout should ask the Customer to reload the map and keep the three seats reserved in the cart.

Reproduced twice on November 30, 2026. The second run confirmed all three seats and an active timer immediately before **Remove**. The failure can force a Customer to start over and puts their chance of buying the original seats at risk. [Control Event](https://beta.showpass.com/qa-spd-2764-seating-control/) · [Space 2292](https://beta.showpass.com/manage/build/spaces/2292/)

**QA assessment.** Major and confirmed in Beta. The reproduction uses only a test cart and a reversible edit on the dedicated test map. Treat the stale public Review removal check as **No-Go**. The Beta build was unidentified, and the run did not establish production impact.

**Source.** In the frontend candidate, the Review remove-all confirmation awaits the dialog and calls the basket removal function without checking the Space revision again. The normal in-map removal has a separate post-confirmation check. Box Office drag with Best Available disabled also has a source-level gap. That separate branch was not exercised while a dialog waited. [Review removal source](https://github.com/showpass/showpass-frontend/blob/e4267db77793ec58187c948b0aafeef92c816f2d/packages/core/src/shared/modules/seating/contexts/useSeatingState.tsx#L1945) · [Box Office multi-select source](https://github.com/showpass/showpass-frontend/blob/e4267db77793ec58187c948b0aafeef92c816f2d/packages/core/src/shared/hooks/seating/useMultiSeatSelect/useMultiSeatSelect.ts#L143)

## TC-09 Select waitlist section and quantity

**What this tests.** Assigned-seating waitlist still collects section and quantity without allocating seat IDs.

**Start here.** Use Variants 651208 and ticket type **QA Reserved Seat** (1631590). In **Tickets → Edit ticket type → Waitlist**, enable the waitlist. In **Basic info → Inventory display**, check **Show as sold out publicly**, choose **Continue**, and save the Tickets page.

1. On the public Event page, choose **Join Waitlist** and click a reserved seat in **Main**. In **Waitlisted seat selection**, use **Increment item quantity** twice. Pause before **Continue**.
   - **Expected.** The dialog identifies Main, accepts quantity 2 and explains that it does not reserve a specific row or seat.
   - **Actual — Passed.** **Section Main** and quantity **2** were visible, and the dialog explained that it reserves no exact seat or row. It was closed without adding anything to the cart or enrolling.
2. Restore **Show as sold out publicly** to off and disable the ticket type’s waitlist. Reopen both sections.
   - **Expected.** Public sale override and waitlist are off again.
   - **Actual — Passed.** Fresh ticket editor reads confirmed the override unchecked and waitlist **Not enabled**.

## TC-10 Read and disconnect with authoring disabled

**What this tests.** The Organization can inspect and disconnect a saved group after its authoring flag turns off.

**Start here.** Venue 1859 and Space 2292 with A/B saved. This check was executed under the user's earlier one-time permission and completed before they withdrew Admin access. The standing Showpass Admin ban in [[AGENTS]] applies to future runs.

1. With user confirmation that authoring is off for Venue 1859, reopen Space 2292 in the Organizer Dashboard and select A.
   - **Expected.** The existing group still shows both pieces and the connector. New connection authoring is unavailable.
   - **Actual — Passed.** The flag originally applied to everyone. The approved temporary exclusion affected Venue 1859 only. On the reopened map, the saved connector and A/B card stayed visible. **Connect rows** was absent and **Disconnect rows** was available.
2. Disconnect and save, then reload. Wait for user confirmation that the flag is restored before reconnecting A/B in the Organizer Dashboard.
   - **Expected.** Both members clear with authoring off. After restoration, A/B reconnect with all Event assignments intact.
   - **Actual — Passed.** After saving and reopening the disconnected map, neither row had a card and new authoring was still absent. The Venue 1859 exclusion was removed, the original flag state was read back, and A/B was reconnected and verified after reload. Both Events still had eight assignments. The flag was on when the user asked to leave it on.

## Postconditions and cleanup

The builder autosaved D, a square table, and a second section with E during the validation comparisons. The run removed that geometry in the builder and restored C to step 1. The reopened map showed one section, three rows and ten seats. The A/B connector and C's independence were verified again. Both Events reopened with eight assignments and **Prevent isolated seats** checked.

Both Events remain **Sellers only**. The public checkout and Web Box Office test carts were empty. The Variants public sold-out override, waitlist state and A5 assignment were restored. C was restored after the stale tests and both Events’ eight assignments were verified again. No payment, order, or waitlist signup was submitted.

## Qase coverage and draft

The SPT search found no saved case for the row-connections flag or isolated seats across explicitly connected rows. [TC-11](#tc-11-prevent-isolated-seats-across-connected-rows) covers seat selection and the cart result. [TC-13](#tc-13-connect-eligible-rows-and-enforce-seat-numbering) covers saving and editing a connection in the Dashboard with authoring enabled. [TC-12](#tc-12-read-and-disconnect-saved-rows-with-authoring-off) covers the Organizer’s controls with authoring on and off. **Execution: Not run. Publication: Local drafts.**

### TC-11: Prevent isolated seats across connected rows

**Title:** Core - Assigned Seating - Prevent isolated seats across connected rows

**Description:**

Verify that two connected row pieces act as one continuous row for isolated-seat prevention. With seats 1–8 available, selecting 7 and 8 leaves seats 1–6 available together. Selecting 6 and 8 leaves a single seat between them and must identify seat 7.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebBoxOffice | Desktop |

Run once per **Channel**, using a fresh empty cart for each run.

| Channel | Starting point | Where to verify the reserved seats |
| --- | --- | --- |
| PublicCheckout | Sign in as the assigned Customer and open the Event’s direct public link. Choose **Buy Tickets**. | After **Continue** in the picker, choose **Continue** on **Add-ons** if it appears. Check **Review**. |
| WebBoxOffice | In the Event’s Organization, open **Box Office → Sell**, search for the recorded Event name, and select **Select seats** for that Event. | After **Continue** in the picker, check **Cart** on **Sell**. |

**Preconditions:**

**Organization and access**

* Use **Showpass Beta**. The Organizer who verifies the setup needs **Manage Events** and **Manage Seating Maps**.
* For **Web Box Office**, use an employee with **Box Office Sales** permission in that Organization.
* The setup owner confirms **Best Available** is already enabled for the Organization (`enable_best_assigned_seating`). The seat picker shows a ticket quantity selector and stages seats in **Selected seats** until **Continue**.

**Event and ticket**

* In the test Organization, open **Dashboard → Build → Events → All events**. Find one published assigned-seating test Event with tickets on sale through its public link and in Web Box Office. To get the public URL, use **Open event options → Copy event link** on the Event card.
* Record the Organization, Event name, direct public link, and reserved ticket type name.
* In the Event’s **Manage → Seating → Purchase settings**, verify **Prevent isolated seats** is on.
* In **Manage → Tickets**, verify the reserved ticket type is **Public**. In **Edit ticket type → Basic info → Purchase limits**, verify **Minimum purchase limit** is blank for the default of 1 and **Maximum purchase limit** is at least 3.
* In **Manage → Seating**, click the first seat and Shift-click the rest of A1–5 and B6–8. Under **Ticket types**, verify the recorded reserved ticket type is the only one assigned to those eight seats.
* All eight seats must be available to the selected Channel, including A5 and B6. Use seats with no sales, active holds, visibility restrictions, or access codes.

**Saved seating map**

* In the Event’s **Manage → Seating**, choose **Edit shared map**, then choose **Edit shared map** in the confirmation. Choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select the piece with seats 1–5.
* The Inspector’s **Connected rows** card lists exactly **Row A: 1–5** and **Row B: 6–8**. The two pieces are ordinary rows in the same section with numbering step 1.

**Cart**

* Start with an empty cart in the assigned session. For **Public Checkout**, open `/checkout/` on the same Showpass Beta host before opening the Event. Confirm the cart is empty. In **Web Box Office**, confirm **Your cart is empty** on **Sell** before opening the picker.

**Tags:** assigned-seating, checkout, box-office

**Parameters:**

Channel: PublicCheckout, WebBoxOffice

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event’s seat picker using the starting point for the selected **Channel**. Click **Main** if only the section is visible. Hover over seats to read the row and seat numbers. | | The correct Event opens and A1–5 and B6–8 are available. |
| Click seat 8 in row B directly on the map. | | Main, row B, seat 8 is the only seat in **Selected seats**. |
| Click seat 6 in row B while B8 is selected. | | **Additional seat selection required** opens for B6 and lists only **Section Main, Row B, Seat 7** as the additional seat. |
| Choose **Cancel** in the dialog. | | The dialog closes and B8 is still the only selected seat. |
| Click seat 7 in row B directly on the map. | | The picker accepts B7 without an additional-seat prompt. **Selected seats** lists exactly B7 and B8. |
| Select **Continue** with two seats selected. Open the reserved-seat view for the selected **Channel**. Stop at **Review** or **Cart** before payment. | | The recorded Event and ticket type show exactly two reserved seats in Main, row B, seats 7 and 8. |

**Postconditions:**

* In **Public Checkout**, use **Remove** beside the Event’s ticket group in **Review** and confirm **Remove items from cart? → Remove**. Reopen checkout and verify the cart is empty.
* In **Web Box Office**, use the trash icon in the **Cart** header and confirm **Remove All Items**. Reload **Sell** and verify **Your cart is empty**.
* If a check stops before seats are reserved, use the trash icon beside **Selected seats** to clear that selection.

### TC-12: Read and disconnect saved rows with authoring off

**Title:** Dashboard - Seating - Read and disconnect saved row connections with authoring off

**Description:**

Verify that an Organizer can create a connection with row connection authoring enabled. After authoring is turned off, the Organizer can still see and disconnect the saved group. The Organizer can save a new connection for the same two rows after authoring is restored.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

**Organization and access**

* Use **Showpass Beta** and a test Organization on a plan other than Basic. The Organizer has **Manage Seating Maps**.
* The test setup owner confirms `enable_row_connections` is on for this Organization. Agree that the owner will turn it off and restore it for this Organization without affecting other Organizations. If the owner cannot confirm the state needed for a step, stop and record which state is unavailable.

**Saved seating map**

* Use one saved map with two independent ordinary rows in **Main**. Record its name. For a reused map, get confirmation from the setup owner that it has no attached Events. The test creates the connection on this existing map.
* To prepare a new map, use **Build → Seating maps → Create map**. Enter a unique **Map name**. In the **Build** panel, choose **Section**, name it `Main` in the Inspector, and press Enter.
* For each row below, choose **Editable elements → Sections** and click an empty area inside Main to select it. Choose **Row** in the **Build** panel. Set **Name**, **Capacity**, **Offset**, and **Step** in the Inspector and press Enter after each input. Switch to **Editable elements → Rows, tables, and GA** to move the row before adding the next.
* Place A to the left of B with a visible gap between seats 5 and 6. Save the map with both rows independent, record its saved name, and leave it unattached to Events.

| Row name | Capacity | Offset | Step | Seat labels |
| --- | --- | --- | --- | --- |
| A | 5 | 0 | 1 | 1–5 |
| B | 3 | 5 | 1 | 6–8 |

**Tags:** dashboard, assigned-seating

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| With authoring on, open **Build → Seating maps → All maps** and choose **Edit** for the recorded map. Choose **Editable elements → Rows, tables, and GA**, then double-click **Main**. Click row A at seat 2 and Shift-click row B at seat 7. | | The Inspector shows **2 items selected** and **Connect rows** is enabled for A1–5 and B6–8. |
| Choose **Connect rows**. Choose **Save** if enabled and wait for **Saved**. Reload the map, choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select A at seat 2. | | A connector joins seats 5 and 6. **Connected rows** lists exactly **Row A: 1–5** and **Row B: 6–8**. |
| Ask the test setup owner to turn authoring off for this Organization and confirm it is off. Fully reload the browser page for the same map, choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select A at seat 2. | | The connector still joins seats 5 and 6. **Connected rows** lists exactly **Row A: 1–5** and **Row B: 6–8**. **Disconnect rows** is available. |
| With A selected, choose **Disconnect rows**. Choose **Save** if enabled and wait for **Saved**. Reload the map, choose **Editable elements → Rows, tables, and GA**, and double-click **Main**. Select A and B one at a time. | | Neither row has a **Connected rows** card or a connector. A still has seats 1–5 and B still has seats 6–8. |
| While authoring is off, click empty canvas to clear the selection. Click A at seat 2 and Shift-click B at seat 7. | | The Inspector shows **2 items selected**. **Connect rows** is absent for the same eligible pair. |
| Ask the test setup owner to restore authoring to on for this Organization and confirm it is on. Fully reload the browser page, choose **Editable elements → Rows, tables, and GA**, and double-click **Main**. Click A at seat 2 and Shift-click B at seat 7. | | The Inspector shows **2 items selected** and **Connect rows** is enabled. The two rows remain independent. |
| Choose **Connect rows**. Choose **Save** if enabled and wait for **Saved**. Reload the map, choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select A at seat 2. | | The connector joins seats 5 and 6 again. **Connected rows** lists exactly **Row A: 1–5** and **Row B: 6–8** after reopening. |

**Postconditions:**

* Even after an early stop, confirm with the test setup owner that the Organization’s original flag state is restored to on.
* Once the setup owner confirms authoring is on, reopen the recorded map through **Build → Seating maps → All maps → Edit**. Choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select A at seat 2. If **Connected rows** lists A and B, choose **Disconnect rows**, choose **Save** if enabled, and wait for **Saved**.
* Reload the map, choose **Editable elements → Rows, tables, and GA**, and double-click **Main**. Select A and B one at a time. Confirm the original seat labels and the absence of a connector and **Connected rows** card on both pieces.
* Keep the map unattached to Events for reuse.

### TC-13: Connect eligible rows and enforce seat numbering

**Title:** Dashboard - Seating - Connect eligible rows and enforce seat numbering

**Description:**

Save a connection between rows with consecutive seat numbers across a physical aisle. Verify that renaming a row preserves the group and that an offset change that would break the connection is blocked. After disconnecting, save the same offset change and verify that the resulting gap prevents reconnecting.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

**Organization and access**

* Open the assigned Dashboard host and use the Organization selector to choose the test Organization recorded in the run setup.
* Use an Organizer with **Manage Seating Maps** on a plan other than Basic. **Build → Seating maps → Create map** must be available.
* Open **Organization → Organization settings → General** and compare the displayed **Venue ID** with the run setup. If the Organizer cannot open **General**, match the browser host and selected Organization name to the run setup's recorded host, Organization name, and Venue ID from **General**.
* Check that the run setup includes an effective `enable_row_connections` result of **ON** for the same host and Venue ID. If the result is missing or mismatched, record **Blocked** before creating or editing a map. Leave the flag on throughout the case.

**Saved seating map**

* In **Build → Seating maps → Create map**, enter a unique **Map name** and record it. Keep this map unattached to Events so the seat numbering changes affect only this map.
* In the **Build** panel, choose **Section**. Set **Name** to `Main` in the Inspector and press Enter.
* For each row in the table, choose **Editable elements → Sections**, click inside **Main**, then choose **Row** in the **Build** panel. Set **Name**, **Capacity**, **Offset**, and **Step** in the Inspector. Press Enter after each value.
* After adding A, choose **Editable elements → Rows, tables, and GA** and drag A by a seat to the left before adding B. After adding B, switch back to **Rows, tables, and GA** and drag B to the right of A. Leave a visible aisle between seats 5 and 6.
* Choose **Save** if enabled and wait for **Saved**. From **Build → Seating maps → All maps**, choose **Edit** for the recorded map. Choose **Editable elements → Rows, tables, and GA**, then double-click **Main**. Select A and B individually and check their original seat ranges and that neither has a **Connected rows** card.

| Row name | Capacity | Offset | Step | Seat labels |
| --- | --- | --- | --- | --- |
| A | 5 | 0 | 1 | 1–5 |
| B | 3 | 5 | 1 | 6–8 |

**Tags:** dashboard, assigned-seating

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Click empty canvas in **Main** to clear the selection. Click A at seat 2, then Shift-click B at seat 7. | | The Inspector shows **2 items selected** and **Connect rows** is enabled. |
| Choose **Connect rows**. Choose **Save** if enabled and wait for **Saved**. Reload the map, choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select A at seat 2. | | A connector joins seats 5 and 6. The **Connected rows** card lists exactly **Row A: 1–5** and **Row B: 6–8**. |
| Select B at seat 7. Enter the new **Name** in the Inspector and press Enter. Choose **Save** if enabled and wait for **Saved**. Reload the map, reopen **Main** in **Rows, tables, and GA** mode, and select the renamed row at seat 7. | Name: `B TEST` | The connector still joins seats 5 and 6. **Connected rows** lists exactly **Row A: 1–5** and **Row B TEST: 6–8**. |
| With **B TEST** selected, type the new **Offset** in the Inspector and press Enter. | Offset: `6` | **“Disconnect these rows before making this change.”** appears below **Offset**. The connector and the two ranges in **Connected rows** stay the same. |
| Reload the map. Choose **Editable elements → Rows, tables, and GA**, double-click **Main**, and select **B TEST** at seat 7. | | The saved **Offset** is `5`. The connector joins seats 5 and 6, and **Connected rows** still lists **Row A: 1–5** and **Row B TEST: 6–8**. |
| With **B TEST** selected, choose **Disconnect rows**. Choose **Save** if enabled and wait for **Saved**. Reload the map, reopen **Main** in **Rows, tables, and GA** mode, and select each row separately. | | The connector is gone. Neither row has a **Connected rows** card. The ranges are still A1–5 and B TEST6–8. |
| Select **B TEST** at seat 7. Enter the same **Offset** and press Enter. Choose **Save** if enabled and wait for **Saved**. Reload the map, reopen **Main** in **Rows, tables, and GA** mode, and select **B TEST** at seat 8. | Offset: `6` | A still has seats 1–5. B TEST has seats 7–9 and the Inspector shows **Offset** `6`. |
| Click empty canvas to clear the selection. Click A at seat 2, then Shift-click **B TEST** at seat 8. | | The Inspector shows **2 items selected**. **Connect rows** is disabled with **“Seat numbers must be consecutive between every selected row.”** |

**Postconditions:**

* Reopen the recorded map from **Build → Seating maps → All maps → Edit**. Choose **Editable elements → Rows, tables, and GA** and double-click **Main**.
* If the rows are still connected, select a member and choose **Disconnect rows** before restoring any row settings.
* If changed, set the second row’s **Name** back to `B` and **Offset** back to `5`. Press Enter after each change.
* Choose **Save** if enabled and wait for **Saved**.
* Reload the map and reopen **Main** in **Rows, tables, and GA** mode. Select each row in turn and confirm the original ranges, A1–5 and B6–8. Neither row should have a connector or a **Connected rows** card. Keep the map unattached to Events.

## Qase search evidence

SPT read completed on November 30, 2026, at 12:49 p.m. Mountain. The bulk read returned **2,492 unique cases across 25 pages** and matched the stable API total. Searched titles, descriptions, preconditions, postconditions, tags, parameters, and steps for the ticket, explicit row connections, and variants of linking, joining, grouping, split rows, and seam or adjacency. No saved definition matched the ticket or explicit connection terms. Compared near matches by saved setup, actions, and expected results.

| Closest saved case | Saved coverage |
| --- | --- |
| [SPT-5586](https://app.qase.io/case/SPT-5586) | Renames a map element and checks it after reopening. The mapped new name is unused and the case has no row connection. |
| [SPT-5588](https://app.qase.io/case/SPT-5588) | Rejects equal names when the rows also share seat numbers. |
| [SPT-5594](https://app.qase.io/case/SPT-5594) | Selects two rows and checks that an assignment prevents deleting them. The group is a multi-selection. |
| [SPT-2929](https://app.qase.io/case/SPT-2929) | Checks that Best Available and seat removal respect isolated-seat rules on a configured map. The setup does not include an explicit row connection. |
| [SPT-1449](https://app.qase.io/case/SPT-1449) | Checks removal that would create an isolated seat. It does not start with connected rows or try 7–8 across the row boundary. |
| [SPT-3187](https://app.qase.io/case/SPT-3187) | Checks the appearance and spacing of curved rows. |

Proposed placement for TC-11 is **Assigned Seating**, suite 596. It uses the saved connection as setup and checks the allowed selection and the actual isolated-seat warning in each Channel. Proposed placement for TC-12 and TC-13 is **Seating → Create Map**, suite 82. TC-12 uses the same row pair with authoring on, off, and restored. TC-13 keeps authoring enabled and checks how the builder handles the same offset change before and after disconnecting. [Qase suite 596](https://app.qase.io/project/SPT?suite=596) · [Qase suite 82](https://app.qase.io/project/SPT?suite=82) · [Beta checkout observations](#tc-05-prevent-only-real-isolated-seats) · [Beta flag-off observations](#tc-10-read-and-disconnect-with-authoring-disabled)

The Customer Tester updated the draft with Box Office and Organizer setup evidence. The Backend and Frontend Masters verified the rule and controls. The Release Engineer reconciled the coverage, Qase Police approved the standalone fields, and the independent QA Lead marked TC-11 revision 4 **Ready to use**. The local Qase parser verified six steps and the two Channel values.

The Organizer Tester drafted TC-12. The Backend and Frontend Masters verified the scoped flag and builder controls, the Release Engineer checked the proof, and Qase Police and the independent QA Lead marked the seven-step draft **Ready to use**. The local Qase parser verified both drafts in their proposed suites.

The Organizer Tester drafted TC-13. The Backend and Frontend Masters verified saved membership, the offset guard, and the gap message. The Release Engineer confirmed the case proves that the same offset change is blocked before disconnecting and saved afterward. Qase Police approved the standalone fields, and the independent QA Lead marked revision `d0c4f031` **Ready to use**. The local Qase dry run parsed eight steps, no parameters, and suite 82. **Execution: Not run. Publication: Local draft.**

## Coverage of the row-connections flag

`enable_row_connections` controls whether an Organizer can create a connection. Saved connections remain usable after authoring is disabled. The checkout checks also depend on the Event’s **Prevent isolated seats** setting. [Backend rollout and rollback behavior](</Users/christianvaldez/Documents/Showpass/repos/web-app/docs/systems/assigned_seating_and_permissions.md:83>)

The November 30, 2026, 20:44 UTC read returned all **2,492** SPT cases. The exact flag, connection terms, and SPD-2764 returned zero matching saved definitions. Related Qase cases were checked against their saved setup and results. TC-11, TC-12, and TC-13 are local drafts. The standalone Playwright checkout `5c9e319e` and local `origin/master` ref `ead7e9bf` had no targeted connected-row assertion. The coverage review did not rerun tests.

| Behavior | Overall coverage | Saved Qase | Standalone Playwright | Latest execution and evidence | Missing proof |
| --- | --- | --- | --- | --- | --- |
| Authoring on. Connect ordinary rows, save, reopen, and rename. | Full for the basic Organizer flow | None. [TC-13 draft](#tc-13-connect-eligible-rows-and-enforce-seat-numbering) | None | **Passed in Beta** for save, reopen and rename. Builder Jest also checks connection and identity. [TC-01](#tc-01-save-the-connection-and-verify-the-inspector) · [TC-02](#tc-02-rename-and-compare-equal-row-names) · [Builder tests](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/assigned-seating-builder/application/session/row-connections.test.ts:105>) | Reopening two identically named independent pieces was outside the recorded Beta check. |
| Group selection, disconnect and history, duplication, and validation. | Partial across inputs and saved copy states | None. [TC-13 draft](#tc-13-connect-eligible-rows-and-enforce-seat-numbering) covers saved disconnect, the offset guard, and a gap between pieces. | None | **Passed in the Beta editor** for selection expansion, undo and redo, full and partial copies, and five incompatible selections. Local tests cover group updates and the cross-section and nonnumeric input rules. [TC-03](#tc-03-expand-disconnect-undo-and-duplicate) · [TC-04](#tc-04-reject-incompatible-rows-and-invalidating-edits) | Fresh Beta readback of copied groups and live validation for cross-section and nonnumeric inputs. |
| Authoring off. Keep the existing connector and inspector, hide **Connect rows**, and allow a saved disconnect. | Full for the tested Venue’s Organizer flow | None. [TC-12 draft](#tc-12-read-and-disconnect-saved-rows-with-authoring-off) | None | **Passed in Beta**. A/B and both Events’ assignments were verified after restoring the flag. The Django test defines the server-side rejection of new connections. [TC-10](#tc-10-read-and-disconnect-with-authoring-disabled) · [Django flag-off test](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/tests/spaces/test_row_connections.py:338>) | Django flag-off test had no local execution. The Beta check exercised the builder. |
| Venue scoping, including a superuser and missing flag. | Partial across layers | None | None | **Not run locally**. The backend tests assert that the flag is on only for the included Venue and that an absent flag rejects connected-map creation. [Venue test](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/tests/spaces/test_row_connections.py:111>) · [Missing-flag test](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/tests/spaces/test_row_connections.py:345>) | Local Django environment was blocked. A two-Venue live comparison was not run. |
| Seat isolation across the join. Accept B7–8 while A1–B6 are available and flag B7 for B6+B8. | Partial across clients | Related [SPT-1449](https://app.qase.io/case/SPT-1449) and [SPT-2929](https://app.qase.io/case/SPT-2929) use general isolation. [TC-11 draft](#tc-11-prevent-isolated-seats-across-connected-rows) covers explicit connections. | Generic seating flows lack a connected join. | **Passed in Beta** for public web and Web Box Office. Local seating assertions cover a connected join and unavailable neighbors. [TC-05](#tc-05-prevent-only-real-isolated-seats) · [Seating service tests](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/shared/modules/seating/services/SeatingService.test.tsx:747>) | Widget and native isolation, buyer behavior while saved connections remain active with authoring off, and full unavailable-seat comparisons. |
| Best Available recommends seats from both physical rows and preserves a draft if a seat is missing. | Partial | General recommendations in [SPT-2929](https://app.qase.io/case/SPT-2929) | Best Available purchase flows lack a connected join or forced incomplete geometry. | The **six-seat recommendation passed in Beta** on a ten-seat map. Local tests cover deferred loading and incomplete results. [TC-06](#tc-06-load-a-best-available-recommendation-across-a-seam) · [Stage tests](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/shared/modules/seating/services/StageService.best-available.test.tsx:125>) | Live deferred load on a staff map with an unopened section and at least 4,500 seats. Live draft preservation with an incomplete response. |
| Stop stale add or removal after the map changes while a confirmation is open. | Partial | None | None | **Stale add passed in Beta UI. Stale Review removal failed twice.** Existing local checks cover a stale map before some writes. [TC-08A](#tc-08a-stale-add-in-the-public-seat-picker) · [TC-08B](#tc-08b-stale-grouped-removal-in-public-review) · [BUG-01](#bug-01-jira-draft) | Specific regression assertion for grouped removal, separate Box Office drag confirmation, and request evidence for zero writes on stale add. |
| Native delayed or duplicate Continue and queued removals. | Partial | None | None for native timing | **76 mocked native tests passed** in the earlier run. [TC-07](#tc-07-discard-stale-native-work-and-apply-current-work-once) | Live native build with controlled responses. |
| Waitlist selection on a connected map. | Partial | [SPT-3809](https://app.qase.io/case/SPT-3809) covers a generic assigned-seating waitlist. | Generic waitlist checks saved entry and Event identity. | **Passed in Beta** for Main and quantity 2 in the section-only dialog. [TC-09](#tc-09-select-waitlist-section-and-quantity) | Verify saved waitlist section and quantity without concrete seat allocation on the connected map if enrollment is in scope. |

## Local execution and review

- Frontend Jest at `b73f94c397`. **215 passed, 14 skipped** across 11 web suites. **76 passed** across three mocked native suites. The reported CI check contexts **React Doctor** and **Vercel** passed for the PR merge commit.
- Four additional direct assertions on the current builder validator passed for a same-section control, different sections, a nonnumeric label, and a full-purchase row.
- Backend legacy seating Node suite at `b8dcfa8726`. **9 passed**. The Django/PostGIS tests could not start because the sandbox denied the sibling log write and local PostGIS/Redis access. Docker was left untouched.

## Results

| Check | Status | Observed result or exact gap |
| --- | --- | --- |
| [TC-01 Save the connection and verify the inspector](#tc-01-save-the-connection-and-verify-the-inspector) | Passed in Beta | Connector and both pieces survived reopen. C had no card. |
| [TC-02 Rename and compare equal row names](#tc-02-rename-and-compare-equal-row-names) | Passed in Beta | B TEST persisted. Independently named A stayed separate in the editor. |
| [TC-03 Expand, disconnect, undo, and duplicate](#tc-03-expand-disconnect-undo-and-duplicate) | Passed in the Beta editor | Expansion, disconnect, history, complete and partial copies, and existing-plus-new all produced the expected editor result. |
| [TC-04 Reject incompatible rows and invalidating edits](#tc-04-reject-incompatible-rows-and-invalidating-edits) | Partial Beta, local validation passed | Five invalid combinations plus edit/delete observed in Beta. Cross-section and nonnumeric assertions passed locally. |
| [TC-05 Prevent only real isolated seats](#tc-05-prevent-only-real-isolated-seats) | Partial Beta | Public and Web Box Office pass. Ineligible barrier passed in public. A staff hold made A5 unavailable and triggered a prompt without a captured seat label. Hidden and sold setup, widget host and device proof remain open. |
| [TC-06 Load a Best Available recommendation across a seam](#tc-06-load-a-best-available-recommendation-across-a-seam) | Partial Beta | Six-seat staff recommendation crossed the seam. Deferred geometry needs a large fixture. Local reservation and data suites passed. |
| [TC-07 Discard stale native work and apply current work once](#tc-07-discard-stale-native-work-and-apply-current-work-once) | Local only | Native mocked components passed. Physical-device timing not run. |
| [TC-08A Stale add in the public seat picker](#tc-08a-stale-add-in-the-public-seat-picker) | Passed in Beta UI | Reload message shown, B8 stayed staged, fresh public checkout empty. Request capture unavailable. |
| [TC-08B Stale grouped removal in public Review](#tc-08b-stale-grouped-removal-in-public-review) | Failed in Beta | Stale confirmation cleared all three test seats twice. [BUG-01](#bug-01-jira-draft) |
| [TC-09 Select waitlist section and quantity](#tc-09-select-waitlist-section-and-quantity) | Passed in Beta | Main and quantity 2 accepted in the section-only dialog. Signup not submitted. Both settings restored. |
| [TC-10 Read and disconnect with authoring disabled](#tc-10-read-and-disconnect-with-authoring-disabled) | Passed in Beta | Saved group rendered and disconnected with authoring off. The scoped flag and A/B group were restored before Admin access was withdrawn. |
