---
title: Insane Concert - Beta Draft
date: 2026-12-15
tags: [qa/event, beta, browser-testing]
---

# Insane Concert - Beta Draft

**Saved and verified December 15, 2026.** Insane Concert **651587** remains a Showpass Beta Draft. It now has five ticket types, including three additions in Build 3A. **Advance Admission** has a December 23 sales cutoff, **Crew Admission (4–8)** has an online order limit of four to eight, and **Midnight Set Admission** covers only the closing set on December 25. All three survived reopening. The listing was verified in Draft Preview and the optional arrival question still applies only to **Early Entry**.

**Seating expanded and verified.** The attached **TA Event for Very Large Seat Map** now has **20,700 saved seats** across **18 sections and 414 rows**. The 14 new sections are labeled **SECTION 5** through **SECTION 18** in reading order and sit one fine grid interval apart wherever their edges adjoin. The four originals retain their saved identifiers and positions. [Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

[Basic info](https://beta.showpass.com/manage/events/insane-concert/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/insane-concert/ticket-types/) · [Order form](https://beta.showpass.com/manage/events/insane-concert/order-form/) · [Draft Preview](https://beta.showpass.com/preview/insane-concert/)

## Test index

- [TC-01 Listing](#tc-01-listing)
- [TC-02 Ticket choices](#tc-02-ticket-choices)
- [TC-03 Arrival times](#tc-03-arrival-times)
- [TC-04 Early Entry arrival question](#tc-04-early-entry-arrival-question)
- [TC-05 Draft Preview](#tc-05-draft-preview)
- [TC-06 Three distinctive ticket types](#tc-06-three-distinctive-ticket-types)
- [TC-07 Preserve Early Entry question scope](#tc-07-preserve-early-entry-question-scope)
- [TC-08 Updated listing and Draft Preview](#tc-08-updated-listing-and-draft-preview)
- [TC-09 Saved seat count](#tc-09-saved-seat-count)
- [TC-10 Section spacing and map ownership](#tc-10-section-spacing-and-map-ownership)
- [TC-11 Corrected 20,000-seat target](#tc-11-corrected-20000-seat-target)
- [TC-12 Expand and space the seating map](#tc-12-expand-and-space-the-seating-map)
- [TC-13 Sequential numbers on new sections](#tc-13-sequential-numbers-on-new-sections)
- [TC-14 Bare numeric names on originals](#tc-14-bare-numeric-names-on-originals)
- [TC-15 Restore the SECTION prefix](#tc-15-restore-the-section-prefix)

## Starting state

The Organizer Builder opened Beta Event **651587** in the existing Codex in-app browser as an Organizer in **Organization For System Gateway Payment Intent**. The existing fixture identifies this Organization as Venue **1547**. On December 15, **Organization → Organization settings → General** showed **Canadian Dollars**. The deployed revision is unknown. The independent QA Lead approved **Preflight 1** after Release Engineer review. [Music Festival Day 1 fixture](Afterglow%20Pop%20Festival%20-%20Beta%20Automation%20Fixture.md)

The editor showed **Draft**, **Music**, the saved location at **155 Wellington St W, Toronto**, and **America/Toronto**. The schedule is Friday, December 24, 2032, doors at 8:00 p.m. and show at 9:00 p.m., through Saturday, December 25 at 2:00 a.m. The existing description and artwork were blank. Tickets showed no existing ticket types or shared pools. The Order form showed **Collect guest information per ticket** and **Collect information after payment** off.

**Before publication.** The blank event refund-policy field inherits the Organization's FAN EXPO Cleveland 2027 refund policy. That text describes a different event. Review the event-specific refund policy before using this Draft for an actual on-sale.

## Build 2 plan

Build 2 keeps the arrival question on the order. The Backend Master's follow-up found that enabling **Collect guest information per ticket** would change attendee collection on both tiers. Leaving it off keeps General Admission's ordinary checkout and allows the question to apply once to an order with Early Entry.

Stay in Event 651587 and retain the setup for review. Stop if the Dashboard switches Organization or Event, the Event stops showing Draft, a record with either proposed ticket name appears unexpectedly, or a save cannot be reconciled after reopening. Check currency from the authorized Dashboard if the ticket editor shows a different or ambiguous currency. Complete independent saves if a field is unavailable, and report the specific gap. Keep the same Event, schedule, location, category, discovery, policies, and blank optional artwork. Use the same Draft only.

**Save order.** Save and reopen the two ticket types and their timing fields before saving the listing's ticket and arrival paragraph. Add the Early Entry question only after both distinct ticket types have saved IDs and the Early Entry arrival windows are verified. If either ticket or a promised arrival time cannot be verified, use only the first and last description paragraphs so the listing contains the verified show schedule and no unsupported ticket promise. Save and reopen the listing, then use its Draft Preview.

| Check | Exact configuration | Saved proof |
| --- | --- | --- |
| TC-01 Listing | Set **Subtitle** to `Christmas Eve live music in Toronto` and enter the description below. | Reopen **Basic info** and compare the subtitle, description, schedule, location, Music category and Draft badge. |
| TC-02 Ticket choices | Add **General Admission**, CAD 35.00, inventory 100, and **Early Entry**, CAD 49.00, inventory 20. Both Public visibility within the Draft. Save both rows, then edit both. Set **Maximum purchase limit** to 6 for General Admission and 2 for Early Entry. Leave each minimum blank. | Reopen **Tickets** and both editors. Verify each row's identity, price, inventory, visibility, zero sold, maximum and blank minimum. |
| TC-03 Arrival times | General Admission inherits 8:00 p.m. doors and has a custom scan start of 8:00 p.m. Early Entry has custom doors and scan start at 7:30 p.m. All overrides are on December 24, 2032 in America/Toronto. Both use Event show times and default sale windows and scan ends. | Verify both editors show the intended door and scan values independently. Read each saved ticket description and confirm blank custom show times and blank overrides for sale start, sale end and scan end. |
| TC-04 Early Entry arrival question | On **Order form**, add an optional Dropdown titled `When do you expect to arrive for Early Entry?`. Use options `7:30–7:45 p.m. ET` and `7:45–8:00 p.m. ET`, with applicability set to **Early Entry** only. Keep **Collect guest information per ticket** and **Collect information after payment** off. | Reopen **Order form** and verify both switches are still off, with one optional question, both options and exactly one checked Ticket Type. |
| TC-05 Draft Preview | Use the Event header's **Preview** after saves. View the matching Draft and return to the editor. | Verify the Preview matches Insane Concert and presents the saved story. Browse only the read-only Preview. |

**Event description**

> Spend Christmas Eve at Insane Concert, a late-night live music show in Toronto. The show starts at 9:00 p.m. on December 24 and wraps at 2:00 a.m. on December 25. All times are Eastern.
>
> General Admission doors open at 8:00 p.m. Early Entry doors open at 7:30 p.m. Both ticket types include the full show.
>
> Have your Showpass ticket ready at the door. This is a fictional Showpass Beta QA event.

**General Admission description:** `Includes the full Insane Concert show. Doors open at 8:00 p.m. ET on December 24.`

**Early Entry description:** `Includes the full Insane Concert show and admission starting at 7:30 p.m. ET on December 24.`

The existing Tickets cases SPT-5731 and SPT-5733/5734 guided the limits and timing checks. The prior Pulse Room run gave a useful comparison between standard doors and earlier entry. This Draft uses a question scoped to the order. [Tickets cases](02%20Manage/02%20Tickets.md) · [Pulse Room EDM Night](Pulse%20Room%20EDM%20Night%20-%20Beta%20Draft.md)

**Review decision.** The Backend and Frontend Masters reviewed the same Draft setup. The Backend Master found that the standard one-ticket minimum uses a blank field, and that the event-wide per-ticket switch would also change General Admission. The Frontend Master confirmed that **Continue** stages each ticket edit, that **Save** on Tickets persists it, and that a new question starts with both types selected. The Release Engineer reviewed Build 2 with these corrections. The independent QA Lead approved Build 2 before edits. The earlier Build 1 approval was superseded before any browser save.

## TC-01 Listing

1. In **Basic info → Advanced event details**, enter the approved subtitle and select **Done**. Enter the approved three paragraphs in **Event description**. Select **Save changes**, wait for **Event updated successfully**, reload, and reopen **Advanced event details**.

   **Expected.** The subtitle and description survive reload. The header, date, location and category describe the original Toronto Draft.

   **Actual — Passed.** The saved subtitle and all three paragraphs reopened. Event **651587** showed Draft, Music, **155 Wellington St W**, **America/Toronto**, 8:00 p.m. doors and the December 24 9:00 p.m. to December 25 2:00 a.m. schedule. [Saved Basic info](https://beta.showpass.com/manage/events/insane-concert/basic-info/)

## TC-02 Ticket choices

1. In **Tickets**, select **Add ticket type** twice and enter the two names, inventory and CAD prices in the plan. Save the page. Edit each saved ticket, set **Maximum purchase limit**, select **Continue**, and save the parent page again with the timing changes in TC-03. Reload and check the rows and editors.

   **Expected.** Two new Public ticket types within the Draft retain the separate prices, inventory and online maximums. Each editor has a blank minimum for the default of one.

   **Actual — Passed.** General Admission **1632194** reopened at CAD 35.00, inventory 100, zero sold and maximum 6. Early Entry **1632195** reopened at CAD 49.00, inventory 20, zero sold and maximum 2. Both rows showed Public and both minimums were blank. The Event remained Draft. The screenshot of the reopened ticket table is in the browser activity. [Saved Tickets](https://beta.showpass.com/manage/events/insane-concert/ticket-types/)

## TC-03 Arrival times

1. On **Tickets**, edit each ticket type. In **Ticket timing**, select Friday, December 24, 2032 for **Custom scan start time**. Set 8:00 p.m. for General Admission and 7:30 p.m. for Early Entry. For Early Entry only, also set **Custom door time** to December 24 at 7:30 p.m. Enter the ticket descriptions in **Details**. Select **Continue** in each editor and **Save** on the Tickets page. Reload and reopen both editors.

   **Expected.** Doors and scan starts persist independently. Both tiers cover the same show and keep the default sale window.

   **Actual — Passed.** General Admission showed the Event's 8:00 p.m. doors and its own December 24, 8:00 p.m. scan start. Early Entry showed December 24, 7:30 p.m. for both custom fields. Both descriptions matched. Custom show start, show end, sale start, sale end and scan end were blank. The editor displayed the shared default sale end as December 25 at 2:00 a.m. EST. [Saved Tickets](https://beta.showpass.com/manage/events/insane-concert/ticket-types/)

## TC-04 Early Entry arrival question

1. In **Order form**, select **Add field → Dropdown** and enter the approved title and two options. Open **Ticket type applicability** and clear **General Admission** while keeping **Early Entry** selected. Keep **Required** off and select **Save**. After reloading, reopen the field and applicability list.

   **Expected.** The optional order question shows 7:30–7:45 p.m. ET and 7:45–8:00 p.m. ET. Early Entry is the only selected type. **Collect guest information per ticket** and **Collect information after payment** stay off.

   **Actual — Passed.** The Dashboard briefly showed **The save outcome could not be confirmed** during reload. **Check save status** reconciled the existing save and displayed **Order form saved**. The question reopened with both options, Early Entry checked, General Admission clear, **Required** off and both collection switches off. The screenshot of the saved field is in the browser activity. [Saved Order form](https://beta.showpass.com/manage/events/insane-concert/order-form/)

## TC-05 Draft Preview

1. Open **Basic info** for Event 651587. Select **Preview** from the Event header and read the saved title, subtitle, schedule, location and description. Return to the editor.

   **Expected.** The matching preview displays the saved Draft and its two ways to enter the same show.

   **Actual — Passed.** The Preview banner identified the latest saved Draft. The title and subtitle, Toronto location, show schedule, and two door times in the description matched. The preview displayed a CAD 40.12–54.91 price range. The public-facing **Refund Policy** section showed the inherited FAN EXPO Cleveland text. The screenshot of the matching Preview is in the browser activity. [Draft Preview](https://beta.showpass.com/preview/insane-concert/)

## Findings and retained setup

The Preview confirms that a buyer would read a refund policy for another event if this Draft went on sale with the same policy. The event-specific blank field and the Organization default are visible in **Legal & important info**. Treat this as a configuration issue before publication. The completed changes are retained in Draft for review. Checkout, purchase, issuance, delivery and scanning were not run. Browser captures were shown in the activity. The workspace note uses the live record links and observed values for durable proof.

## Build 3A plan

The Build 3 preflight confirmed the same Organization and Draft, both original IDs, zero sold, and the original online limits and door and scan settings. The current General Admission **1632194** is **Hidden**, CAD 35.00, inventory **25000**. Early Entry **1632195** is **Public**, CAD 49.00, inventory **25000**. Total Event Inventory was blank with a combined default of 50000 and no shared pools. The Order form question was still Early Entry only. Build 3A uses this current baseline for the protected rows and omits the hidden type from the new listing paragraph. The approved Build 3 preflight made no saves.

The Organizer Builder will add three distinct options to the same Beta Draft **651587** at the user's request. Start in the existing Basic info tab. Verify the Draft, Organization For System Gateway Payment Intent, CAD, and the two original ticket IDs and sold counts. Record the current question selection as the control. If the Draft, Organization or expected starting ticket records differ, if the names already exist unexpectedly, or if a shared inventory limit prevents setup, stop the affected edit and reconcile the state. Preserve the two original ticket types, show schedule, location, and policies. Retain the new Draft settings for review.

| Ticket type | Base CAD / inventory | Online quantity | Show and doors | Scan start | Sale end |
| --- | --- | --- | --- | --- | --- |
| Advance Admission | 27.00 / 25 | Blank minimum, maximum 4 | Event show and December 24, 8:00 p.m. doors | December 24, 8:00 p.m. | December 23, 9:00 p.m. |
| Crew Admission (4–8) | 29.00 / 40 | Minimum 4 and maximum 8 | Event show and December 24, 8:00 p.m. doors | December 24, 8:00 p.m. | Event default |
| Midnight Set Admission | 22.00 / 25 | Blank minimum, maximum 4 | December 25, 12:00 a.m. doors and 12:15 a.m. ticket start, inherits 2:00 a.m. Event end | December 25, 12:00 a.m. | Event default |

All dates are in 2032 and use Toronto time. The three rows are **Public** inside the Draft. Custom sale starts and scan ends stay blank. Use existing delivery, transfers, fee, per-user and Box Office defaults. Add the three rows and save on **Tickets**. Edit each saved row with the relevant limits, timing overrides and description. Set the Midnight Set's custom start before setting its doors and scan start so the door picker can offer December 25. Select **Continue** in each editor and **Save** on Tickets. Reopen all new rows and check their exact IDs and settings. Read the inherited show end and default sale end separately for Midnight Set. Compare the saved price, inventory, visibility and sales count of the original two rows with the baseline. Reopen both original editors to confirm their online maximums, doors and scan start against TC-02 and TC-03. A duplicate or ambiguous save must be reconciled before retrying.

**Advance Admission description.** `Includes the full show at the advance price. Sales end December 23 at 9:00 p.m. ET. Doors open December 24 at 8:00 p.m. ET.`

**Crew Admission (4–8) description.** `Bring a crew of four to eight. Select four to eight individual tickets in one order. Each ticket includes the full show. Doors open December 24 at 8:00 p.m. ET.`

**Midnight Set Admission description.** `Includes the closing set only. Doors open at midnight on December 25. The set runs from 12:15 a.m. to 2:00 a.m. ET.`

After ticket creation, reopen **Order form**. New ticket types can be added to existing question applicability. If that occurred, clear only the three new types from the existing optional arrival question, leave **Early Entry** selected and **General Admission** clear, save and reopen. Confirm both collection switches remain off. If the question already lists Early Entry only, make no form edit.

Once the ticket terms match the saved editors, in **Basic info** replace only the middle description paragraph with the text below. Save and reopen, use the matching read-only **Preview**, and leave **Basic info** open. If a ticket feature cannot be verified, retain the verified ticket work and omit its unconfirmed claim from the description. Checkout, buying, scanning, publication and policy changes remain outside this build.

> Advance Admission and Crew Admission include the full show with 8:00 p.m. doors. Advance Admission sales end December 23 at 9:00 p.m. Crew Admission is for orders of four to eight tickets. Early Entry includes the full show with 7:30 p.m. doors. Midnight Set Admission covers only the closing set from 12:15 to 2:00 a.m. on December 25, with doors at midnight. All times are Eastern.

**Review decision.** The Backend and Frontend Masters verified the advance sale cutoff, Crew's per-order limits, Midnight's inherited end, and the ticket creation hook that adds each new ID to existing questions. The Release Engineer and independent QA Lead approved Build 3 for preflight and then Build 3A for saves using the fresh baseline. The review required the Midnight ticket start to be selected before its next-day doors, and the Early Entry applicability to be read before and after creation.

## TC-06 Three distinctive ticket types

1. In the Beta Draft's **Tickets** page, verify the two existing IDs and settings against the Build 3A baseline. Add three rows using the names, inventory and prices in the Build 3A table. Save, edit each saved ticket, enter its description, and set its **Purchase limits**, **Override sales times** and **Ticket timing** fields as specified. For Midnight Set, choose December 25 at 12:15 a.m. for **Custom ticket event start time** before choosing December 25 at 12:00 a.m. for doors and scan start. Select **Continue** in each editor and **Save** on Tickets, then reload and reopen all five editors.

   **Expected.** Three distinct new IDs persist with their descriptions, dates, prices, inventory, visibility and limits. The original two IDs retain their current settings and the manual Event inventory field remains blank.

   **Actual — Passed.** Advance Admission **1632196** reopened at CAD 27.00, inventory 25, maximum 4, with December 23 at 9:00 p.m. EST sale end and December 24 at 8:00 p.m. EST scan start. Crew Admission **1632197** reopened at CAD 29.00, inventory 40, online minimum 4 and maximum 8, with December 24 at 8:00 p.m. EST scan start. Midnight Set Admission **1632198** reopened at CAD 22.00, inventory 25, maximum 4, with December 25 at 12:00 a.m. EST doors and scan start and 12:15 a.m. EST ticket start. Its custom end was blank and its Event end and default sale end each displayed December 25 at 2:00 a.m. EST. All three had the approved descriptions, Public visibility and zero sold. The original IDs kept their 25,000 inventory each and their verified online maximums, door and scan starts. General Admission showed Hidden. The manual **Total Event Inventory** field was blank and its combined default was 50,090. The browser activity shows the fresh table after reload. [Saved Tickets](https://beta.showpass.com/manage/events/insane-concert/ticket-types/)

## TC-07 Preserve Early Entry question scope

1. In **Order form**, open **When do you expect to arrive for Early Entry?** and expand **Ticket type applicability**. If the new IDs are checked, clear **Advance Admission**, **Crew Admission (4–8)** and **Midnight Set Admission**. Select **Save**, wait for **Order form saved**, then reload and reopen the question picker.

   **Expected.** The optional dropdown and its two original time choices reopen with Early Entry as the single selected ticket type. Both information collection switches are off.

   **Actual — Passed.** The Dashboard automatically added all three new ticket types to the question. After clearing those selections and reopening, only Early Entry was checked. General Admission and all three new types were clear. Both answers, the optional setting and both collection switches matched the baseline. [Saved Order form](https://beta.showpass.com/manage/events/insane-concert/order-form/)

## TC-08 Updated listing and Draft Preview

1. In **Basic info**, replace the ticket and arrival paragraph in **Event description** with the Build 3A paragraph. Select **Save changes** and reload after the success message. Open **Preview** and compare the description, title and schedule, then return to **Basic info**.

   **Expected.** The saved paragraph describes the advance cutoff, crew minimum and maximum, and closing-set admission, alongside Early Entry. Draft Preview shows the same terms on the same Event.

   **Actual — Passed.** All three listing paragraphs reopened and the Preview showed the exact new ticket text for Insane Concert. The Draft had the same Toronto show schedule and Preview displayed CAD 26.36–54.91. The inherited unrelated FAN EXPO Cleveland refund policy was still visible. The editor was left open on the Draft. Checkout enforcement and scanner behavior were not run. [Saved Basic info](https://beta.showpass.com/manage/events/insane-concert/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/insane-concert/)

## TC-09 Saved seat count

1. In Showpass Beta as the Organizer in **Organization For System Gateway Payment Intent**, open **Basic info** and confirm **Insane Concert**, Event **651587**, Draft. Open **Seating → Edit shared map** and read **Inspector → Map summary** after the editor has loaded.

   **Expected.** The attached layout reports a count of individual seats. Duplicate a section only if the saved total is 2,000 or fewer and the layout is safe to edit.

   **Actual — Passed.** Before and after reopening the editor, **TA Event for Very Large Seat Map** showed **4,600 Total seats**, four sections, 92 rows, zero tables and zero general admission areas. The editor was **Saved** with **Save changes** disabled. The seat count already exceeded the target by 2,600. The Dashboard did not expose the map's numeric ID on this inspection path. The browser activity shows the saved map summary. [Event Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

## TC-10 Section spacing and map ownership

1. With **Show grid** enabled in the map editor, observe the horizontal and vertical gap between the four sections. Use **Zoom in** to inspect the edges and **Reset view** to return to the full map. In **Seating**, inspect **Edit shared map** and **Map actions** before considering a placement change.

   **Expected.** Adjacent sections have a one-grid interval edge-to-edge gap. Any placement edit affects only the named Event's layout.

   **Actual — Placement change blocked.** The 2 × 2 layout has similar horizontal and vertical gaps. At 746% the screenshot showed approximately three fine grid intervals in each direction, or one and a half bold grid intervals. The inspector exposed rotation and labels, with no numeric section placement fields, so the gap is a visual estimate. The **Edit shared map** dialog says edits apply to every event using the map. **Remove map from event** was disabled in the settled assignment view, consistent with existing permissions on this Event. Other attached events were not identifiable in the inspected Dashboard. A copied map gets new seat IDs and requires its own assignments. The shared layout and current assignments were preserved. [Event Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

**Review and proof.** The Release Engineer and independent QA Lead approved Seating Preflight 1 and reviewed the observed result. The Backend Master traced the event-to-map attachment and the persisted discrete seat count. The Frontend Master confirmed that the grid snap is seven map units, that a duplicate begins 40 units right and down, and that section coordinates are hidden in this editor. The QA Lead confirmed the capacity passed and exact one-grid placement was blocked. A standalone map copy would add a record without changing this Event's attached layout. [Assigned seating handbook](../../00%20Start%20Here/Showpass%20QA%20Handbook/Playbooks/04%20Assigned%20Seats%20and%20Inventory.md)

## TC-11 Corrected 20,000-seat target

1. Reopen Insane Concert **651587 → Seating** in Beta and read **Map summary** in **Edit shared map**. Inspect one section's displayed settings and return to **Seating → Map actions** to verify the attachment controls.

   **Expected.** A layout with at least 20,001 actual seats is attached to the specified Draft. Adjacent section edges are one fine grid interval apart, and the event's existing seat assignments are protected.

   **Actual — Blocked.** The saved editor still showed 4,600 seats, four sections and 92 rows. The individual section inspector showed its name and rotation, without a seat count. The additional minimum is **15,401 physical seats**. In the Event's assignment view, the **Map actions** tooltip said to remove all seat and general admission assignments before removing the map. **Remove map from event** was disabled. The Organizer map card and attachment controls do not show all Events using the layout. A standalone duplicate cannot inherit the current assignments. The number of other map consumers remains unknown. No geometry, map attachment or assignment changes were made. The Release Engineer and independent QA Lead reviewed this disposition against the corrected target. [Event Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

**If the map owner confirms exclusive use.** Review a build against the current saved counts. Use the first saved copy's seat-count increase to verify the template count. If it adds 1,150 seats, 14 copies will produce **20,700 seats**. Use the verified smallest copy count that crosses the threshold. Place and measure one fine grid interval between neighboring section edges. Include the original gaps in the placement check and keep existing seat IDs and assignments on the Event. Save in bounded batches, reconcile each from a fresh map view and finish when both the count and spacing pass.

## Seating Build 1 plan

The user directed the Organizer Builder to proceed on the exact Insane Concert Beta Seating URL after the shared-map behavior was explained. Use the attached **TA Event for Very Large Seat Map** in Draft Event **651587**, **Organization For System Gateway Payment Intent**, and the original 4,600 seats, four sections, 92 rows and zero general admission areas. The editor's **Always show seats** is already off. Add section copies to that layout and preserve the four existing section names and outlines, current seat assignments, Event status and attachment. The attached map can be used by multiple Events, and its other users remain unknown. Keep ticket permissions, sales, map replacement and publication outside this edit.

The selected outlines give section width **714** and height **490** in map units. The current sections are **Section 1** at `(378,105)`, **SECTION 2** at `(378,616)`, **SECTION 3** at `(1113,105)` and **SECTION 4** at `(1113,616)`. Preserve the old spacing between those four. Duplicate **SECTION 2** as the first template and move the copy directly below to `(378,1113)`. Verify its unique added name, outline and saved seat-count increase. Move each following duplicate to the next compact grid position below the originals. The column origins are `378`, `1099`, `1820`, `2541` and the row origins start at `1113` with step `497`. Traverse one row left to right and the next right to left to copy a neighboring section. This is a seven-unit edge-to-edge gap between new neighboring sections and places the first new section one fine grid interval below the original. The two upper new sections that meet the original footprint are seven units below the original bottom edges. Leave the original gaps between the four prior sections as found.

Use **Editable elements → Sections** and **Snap to grid**. **Duplicate** creates a copy offset right and down. The editor can autosave that intermediate placement before the copy is moved. Identify the new section and move it promptly, then inspect its dashed outline and confirm the gap. **Save** flushes pending work. If placement fails, use the supported Undo for the most recent move or new duplicate only, and reconcile the saved map before continuing. Never undo an original section or repeat an ambiguous create. A top-row copy whose horizontal span overlaps an original is seven units below its bottom edge. Verify the first save, reopen the map and reconcile the actual seat delta before batching additional work. Use one copy per save initially, then at most two per save after the first successful readback. On any ambiguity or stale revision, reopen and reconcile the named copies and saved totals before retry. Stop at the first confirmed count above 20,000. If the first copy adds 1,150 seats, the expected finish is **20,700 seats across 18 sections**. Reopen the map at the finish, verify the final total, named copies, exact outline gaps and original outlines. Return to the same Event's Seating page and confirm the existing assignment protection is still present.

## Section Numbering plan

The user asked for consecutive numeric section names from **1** through the final section count. Number the unassigned new sections left to right by row, beginning at **5**, using each section's **Inspector → Name** field. Sections in later placement rows may have been copied right to left. Match each selection to its verified outline before naming. Set the exact numeric name, press Enter and verify the name in the remounted field. Confirm **Saved** between bounded groups and reopen the editor to verify every new label, the same geometry and count. Keep all original identifiers while their seat-use status across the map remains unknown. If a supported read establishes that no existing sold or held seats use the four original labels, the planned original mappings are **Section 1 → 1**, **SECTION 2 → 2**, **SECTION 3 → 3**, **SECTION 4 → 4**. Apply an original rename only after that prerequisite is reviewed.

The backend's existing-label update also updates section text on child seat records. Regenerated PDFs and Will Call use that current label. New copies have no seat assignments, so numbering them leaves the original issued-seat and hold labels protected. Keep the live map attachment and all seat and ticket assignments.

## TC-12 Expand and space the seating map

1. In **Insane Concert → Seating → Edit shared map**, select **Editable elements → Sections**, then select **SECTION 2** in the original block. Use **Duplicate**, drag the copy one grid interval below the original, and allow autosave to finish. Reopen the editor and read **Map summary** and the copy outline. Duplicate and move a previously placed section into each next row position from Seating Build 1. Stop after the reopened total exceeds 20,000. Confirm the four original outlines and the Event's assignment protection after the last save.

   **Expected.** The first copy adds its actual discrete seats, and the full map reopens above 20,000 with each new adjoining edge seven map units from its neighbor. The four original sections and Event attachment retain their saved positions and settings.

   **Actual — Passed.** The first copy reopened at `(378,1113)`, seven units below SECTION 2, and raised the saved count to **5,750**. Fourteen copies added **16,100 seats**, each with 23 rows and 1,150 seats. The final editor reopened with **20,700 seats**, **18 sections**, **414 rows**, and zero GA areas. The selected outlines established ten horizontal, ten vertical and three original-to-new neighboring edges with exactly seven units between them. All four originals reopened at their baseline coordinates. **Remove map from event** stayed disabled in the Event's seating assignment view. This check establishes the saved physical map and the continued attachment guard. [Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

   **Save recovery.** The first copy persisted at the default offset before placement. Its outline identified the same copy, and the supported drag moved it to the exact planned point. At two later checkpoints the editor took longer than the initial wait to settle. Waiting for the live **Saved** state and checking the count reconciled the copies before further duplicates. The final map screenshot and selected outline measurements are in the browser activity.

## TC-13 Sequential numbers on new sections

1. On the same saved map, select the four upper new sections left to right, then repeat for each lower row. Match the selected outline to the verified coordinates. In **Inspector → Name**, enter **5** through **18** in order and press Enter for each. After **Saved**, reopen and select each new section to verify its name and outline.

   **Expected.** The fourteen new sections have unique numeric labels 5–18 in physical row order. Their positions, dimensions and seat count stay as saved in TC-12.

   **Actual — Passed.** Reloaded names showed **5–8**, **9–12**, **13–16**, and **17–18** by row. Each reopened on its exact saved outline. The map summary remained **20,700 seats**. [Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

## TC-14 Bare numeric names on originals

1. Compare the first four section names against the requested exact numeric labels and confirm whether existing seats can safely take the new name across every Event using the attached layout.

   **Expected.** The original four can use labels 1–4 without changing existing sold or held seat labels on any Event.

   **Actual — Blocked.** The saved originals display **Section 1**, **SECTION 2**, **SECTION 3**, and **SECTION 4**. The app propagates renames to their seat and row records, which feed ticket and Will Call displays. The inspected Organizer screens could not establish sale and hold history across all consumers of those original seats. The exact names 1–4 are pending that evidence. [Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

**Review decisions.** The Backend and Frontend Masters reviewed the layout operations and section rename effects. The Release Engineer and independent QA Lead approved Seating Build 1 with autosave recovery after the user instructed the Builder to proceed on the exact Beta URL. They independently cleared numbering for the new unassigned sections and held the four original renames. The draft attachment review showed existing protection, while new-seat ticket allocation and sellability were outside this build.

## TC-15 Restore the SECTION prefix

1. In the exact Beta Draft's editor, start from the saved **TA Event for Very Large Seat Map** with 20,700 seats. With **Editable elements → Sections**, select each new section at its verified outline, match the current bare number, and enter `SECTION` followed by the existing number in **Inspector → Name**. Press Enter and wait for **Saved**. Reopen the editor and check every original and new outline and name.

   **Expected.** The fourteen new names run from **SECTION 5** through **SECTION 18** in reading order. All outlines and the 20,700-seat count match the prior saved map.

   **Actual — Passed.** The reopened map showed every exact new label and verified outline. The original labels remained **Section 1**, **SECTION 2**, **SECTION 3**, and **SECTION 4**. Event **651587** remained Draft, **Remove map from event** was disabled, and **Map summary** showed **18 sections**, **414 rows** and **20,700 seats**. The Release Engineer and independent QA Lead approved the Prefix 1 edit. The prefix correction supersedes the earlier bare-name request. [Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

## Concert Rows 1 plan

The user asked for a concert layout and offered organized rows. Use the open Beta editor for **Insane Concert**, Draft Event **651587**, and the attached **TA Event for Very Large Seat Map**. The saved baseline is 18 sections, 414 seating rows, 20,700 seats, zero tables and zero GA. Keep the existing labels and all 18 seat collections. Use a centered end-stage layout with a clear open front, four sections in front, six in the middle, and eight at the back. The map editor has no native stage marker. The plan uses the existing geometry and requires no new record or artwork.

| Band | Left to right | First x | Shared y | Width |
| --- | --- | ---: | ---: | ---: |
| Front | Section 1, SECTION 2–4 | 378 | 105 | 2,877 |
| Middle | SECTION 5–10 | −343 | 602 | 4,319 |
| Rear | SECTION 11–18 | −1,064 | 1,099 | 5,761 |

All coordinates are in map units. Sections are 714 wide and 490 tall. The horizontal pitch is 721 and vertical pitch 497, for one seven-unit fine-grid gap. The three centerlines share x = 1816.5. Use **Editable elements → Sections** and **Snap to grid**. Drag in the interior only. Keep the legacy mixed-case **Section 1** at `(378,105)` because a transform save resubmits the identifier and could normalize its capitalization. Move only the 17 other sections after confirming their current names, original outlines and zero rotation. The live preflight found **SECTION 2** already saved at `(1855,91)`. The other 17 outlines matched the previous record. First move **SECTION 2** to the empty staging rectangle at `(1099,−392)` and verify its child rows after reopening. Then move **SECTION 3** to its final grid position, **SECTION 2** from staging to its final grid position, then **SECTION 4** through **SECTION 18** in order. Immediately before each drag, confirm the complete target rectangle has no intersection with any other current outline. The moved section's own old outline can intersect the destination.

The editor can autosave after each move. For the first move, wait for **Saved**, reopen the map and confirm the outline, its child seating rows and the 20,700-seat total before continuing. Move **SECTION 3** and place **SECTION 2** back in the front row in the next group. If access is interrupted while SECTION 2 is staged, reconcile all three front-row outlines before resuming. After that, verify each moved outline and settle **Saved** between groups of up to three sections. Undo only the latest unexpected transform if needed and reconcile the saved map before moving another section. Stop for assignment or identity drift, stale save state or unresolved movement. At the end, reopen the map, verify each section's name, size and outline, measure the three rows and one-grid gaps, read the unchanged totals, and verify the Event's existing attachment protection. The map is an Organization layout whose other consumers remain unknown. The user previously instructed proceeding on the exact attached layout after the shared scope was explained, and now explicitly requests rearrangement. The move updates existing section and child-row transforms. Ticket allocations, seat identity, labels, pricing, publication and attachment remain outside this edit.

## Continuation handoff

> **Seating.** Use Beta Event **651587**, **Insane Concert** in **Organization For System Gateway Payment Intent**. Open **Seating → Edit shared map → Inspector → Map summary** and expect **TA Event for Very Large Seat Map**, **20,700 physical seats**, **18 sections**, and **414 rows**, last verified December 15, 2026. **SECTION 5** through **SECTION 18** are the new copies and are one fine grid interval apart where adjoining. The original **Section 1**, **SECTION 2**, **SECTION 3**, and **SECTION 4** kept their positions and labels. The assignment view still protects the existing attachment. For later sellability testing, start on this Event's **Seating** screen with a separately reviewed assignment plan for a named new section. [Event Seating](https://beta.showpass.com/manage/events/insane-concert/seating/)

> Use Showpass Beta, **Organization For System Gateway Payment Intent** (Venue 1547), and Draft **Insane Concert** (Event 651587), last verified December 15, 2026. The show is December 24, 2032, 9:00 p.m. ET through December 25 at 2:00 a.m. ET. General Admission `1632194` is Hidden, CAD 35.00, inventory 25,000, maximum 6, doors and scan start 8:00 p.m. ET. Early Entry `1632195` is Public, CAD 49.00, inventory 25,000, maximum 2, doors and scan start 7:30 p.m. ET. New Public types are Advance Admission `1632196` (CAD 27.00, inventory 25, maximum 4, sales end December 23 at 9:00 p.m. ET), Crew Admission (4–8) `1632197` (CAD 29.00 each, inventory 40, online 4–8), and Midnight Set Admission `1632198` (CAD 22.00, inventory 25, maximum 4, doors and scan start at 12:00 a.m. December 25, closing set 12:15–2:00 a.m. ET). All five showed zero sold. The manual inventory limit is blank, with a 50,090 combined default. The optional order dropdown applies to Early Entry only. The listing, Tickets, Order form and Draft Preview were verified. **First next action for the Organizer before any on-sale.** Open **Legal & important info** for this Draft and compare **Organization default refund policy** with the **Refund Policy** section in Preview. Expect FAN EXPO Cleveland 2027 wording until an approved concert-specific policy is supplied. Stop before changing policy or publishing. For a later authorized checkout test in an eligible Beta fixture, compare four Crew Admission tickets alone with a basket containing four Crew Admission tickets and one Early Entry. Expect no arrival question in the first basket and one optional arrival dropdown in the second. Stop before payment. [Draft editor](https://beta.showpass.com/manage/events/insane-concert/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/insane-concert/ticket-types/) · [Legal & important info](https://beta.showpass.com/manage/events/insane-concert/legal/) · [Draft Preview](https://beta.showpass.com/preview/insane-concert/)

## Results

| Check and step | Status | Bug | What happened |
| --- | --- | --- | --- |
| [TC-01 Listing](#tc-01-listing) | Passed | — | Subtitle and listing copy reopened on the original Draft. |
| [TC-02 Ticket choices](#tc-02-ticket-choices) | Passed | — | Both types reopened with distinct prices, inventory and online limits. |
| [TC-03 Arrival times](#tc-03-arrival-times) | Passed | — | Both ticket editors retained the selected doors and scan starts. |
| [TC-04 Early Entry arrival question](#tc-04-early-entry-arrival-question) | Passed | — | The saved question reopened with Early Entry selected and GA clear. |
| [TC-05 Draft Preview](#tc-05-draft-preview) | Passed | — | The matching Preview showed the saved listing and inherited refund text. |
| [TC-06 Three distinctive ticket types](#tc-06-three-distinctive-ticket-types) | Passed | — | All five editors reopened with the expected values. Three new IDs were saved. |
| [TC-07 Preserve Early Entry question scope](#tc-07-preserve-early-entry-question-scope) | Passed | — | Cleared the automatic assignments and verified the saved question is Early Entry only. |
| [TC-08 Updated listing and Draft Preview](#tc-08-updated-listing-and-draft-preview) | Passed | — | The listing and its Draft Preview showed the three new ticket details. |
| [TC-09 Saved seat count](#tc-09-saved-seat-count) | Passed | — | The existing attached map reopened with 4,600 seats, above the requested 2,000. |
| [TC-10 Section spacing and map ownership](#tc-10-section-spacing-and-map-ownership) | Blocked | — | The observed gaps were wider than one minor grid interval. Moving sections would edit a shared layout whose other users were unverified. |
| [TC-11 Corrected 20,000-seat target](#tc-11-corrected-20000-seat-target) | Blocked | — | The attached map still has 4,600 seats. Ownership is unverified and existing assignments prevent swapping the layout through Seating. |
| [TC-12 Expand and space the seating map](#tc-12-expand-and-space-the-seating-map) | Passed | — | The map reopened at 20,700 seats. Fourteen copies had seven-unit gaps along adjoining edges. |
| [TC-13 Sequential numbers on new sections](#tc-13-sequential-numbers-on-new-sections) | Passed | — | The new sections reopened with unique numeric labels 5–18 and the verified positions. |
| [TC-14 Bare numeric names on originals](#tc-14-bare-numeric-names-on-originals) | Blocked | — | The original four identifiers still have their prefixes while downstream seat-label use is unverified. |
| [TC-15 Restore the SECTION prefix](#tc-15-restore-the-section-prefix) | Passed | — | The saved names are SECTION 5 through SECTION 18. Outlines and the 20,700-seat total matched. |
