---
title: Insane Event - Beta Draft
date: 2026-12-15
tags: [qa/event, beta, browser-testing]
---

# Insane Event - Beta Draft

**Saved and verified December 15, 2026.** The recurring Draft now has the **30,000-seat** concert layout, five linked ticket types on each of its three dates, individual door, sale and scan settings, and an optional Early Entry arrival question. The saved listing appeared in Draft Preview. [Event editor](https://beta.showpass.com/manage/events/insane-event/basic-info/) · [Seating](https://beta.showpass.com/manage/events/insane-event/seating/) · [Draft Preview](https://beta.showpass.com/preview/insane-event/)

The Organizer Builder uses [Insane Concert](Insane%20Concert%20-%20Beta%20Draft.md) as the setup reference and enriches the existing [Insane Event](https://beta.showpass.com/manage/events/insane-event/basic-info/) Draft. Preflight Match 1 was reviewed by the Release Engineer and approved by the independent QA Lead. It made no changes.

## Starting state

Beta **Insane Event 651623**, **1859-qa-cad**, currency **Canadian Dollars**, is a Music Draft at the saved **CN Tower** location in **America/Toronto**. The three occurrences start January 29, 30 and 31, 2027, each at 9:00 p.m. ET and each ends at 2:00 a.m. the next day. Existing description, artwork, three door times, ticket rows, Order form fields and seating attachment were blank. The three primary Order form choices retained the existing Standard Info / collection defaults.

The destination Organization's [TA Event for Very Large Seat Map 2299](https://beta.showpass.com/manage/build/spaces/2299/) is saved with **20,700 seats**, **414 rows**, 18 numbered seating sections and one seatless **STAGE** section. It already has the concert layout. The same exact name was offered in the target Event's Seating map picker. The reference Event is in a separate Organization. Use the target Organization's map, ticket IDs, tax/fee defaults and policies.

## Match 1 plan

Preserve the exact target Draft, dates, location, category, visibility, identity, policies and blank artwork. Use the existing Organizer controls. Stop the dependent edit on unverified record identity, any sales/assignment conflict, a map match failure, or an ambiguous save until reconciled. Retain the verified target setup. Scope ends at saved setup and matching Draft Preview.

1. In **Seating**, attach the already saved 2299 map to the recurring parent through **Use this map**. Reopen the parent and the three dated Events to check the attachment. Leave the existing map's geometry and ticket allocations as found. Allocation on the target requires its own assignment evidence and does not carry across by attaching a layout.
2. On parent **Basic info**, set **Subtitle** to `Three nights of live music in Toronto`. Set each row's **Doors open** to 8:00 p.m. on its own start date using **Add Open Time**. Preserve each 9:00 p.m. start and 2:00 a.m. next-day end. Enter the description's first and last paragraphs. Add the ticket paragraph only once the dated ticket timings are verified.
3. Add five ordinary parent ticket rows and verify the five new parent IDs. Save their descriptions and quantity limits on the parent, leaving every absolute timing override blank there. Open the **Draft** list, expand **Insane Event → 3 events** and edit only the matching three dated children. Verify each new child's ticket IDs, prices, visibility and inventory. The saved parent configuration should generate linked ticket types for each occurrence.
4. On the parent **Order form**, add optional **Dropdown** `When do you expect to arrive for Early Entry?` with `7:30–7:45 p.m. ET` and `7:45–8:00 p.m. ET`. Check only the target parent **Early Entry** ticket. Leave per-ticket and after-payment switches off and verify the applicable linked Early Entry on each child where the UI exposes it.
5. Reopen each dated **Tickets** page after completing the parent writes. Apply the exact dates below using the occurrence ticket editors. Save the owning page after each staged modal **Continue** where needed. Reopen the same occurrence and ticket type before claiming saved. Update the parent listing to describe the confirmed ticket setup, then recheck the dated ticket overrides after the final parent save and reopen the matching Draft Preview. Confirm the target map by the unique chooser result and its reopened 19-section, 414-row, 20,700-seat stage layout. If the target chooser shows duplicate names, stop that action before attaching an ambiguous layout. Keep the manual inventory limit blank.

| Ticket | Price CAD | Inventory per occurrence | Visibility | Online purchase limit and dated ticket fields |
| --- | ---: | ---: | --- | --- |
| General Admission | 35.00 | 25,000 | Hidden | Default minimum, maximum 6, inherits 8:00 p.m. doors, custom scan start on show date at 8:00 p.m. |
| Early Entry | 49.00 | 25,000 | Public | Default minimum, maximum 2, custom doors and scan start on show date at 7:30 p.m. |
| Advance Admission | 27.00 | 25 | Public | Default minimum, maximum 4, custom sale end at 9:00 p.m. on preceding date, inherits 8:00 p.m. doors, custom scan start on show date at 8:00 p.m. |
| Crew Admission (4–8) | 29.00 | 40 | Public | Minimum 4, maximum 8, inherits 8:00 p.m. doors, custom scan start on show date at 8:00 p.m. |
| Midnight Set Admission | 22.00 | 25 | Public | Default minimum, maximum 4, later doors and scan start at midnight, custom ticket start at 12:15 a.m. on following date, inherits 2:00 a.m. Event end. |

The three show dates are January 29, 30 and 31. The matching preceding dates are January 28, 29 and 30, and the matching following dates are January 30, 31 and February 1, 2027. All times use **America/Toronto**. Scan end, sale start and additional purchase settings inherit defaults. Confirm these configuration values in saved editors, separate from actual entry, buyer availability and payment. The 50,090 type inventory figure is neither map capacity nor sellability.

**Parent ticket descriptions**

- General Admission. `Includes the full show on the date selected.`
- Early Entry. `Includes the full show on the date selected.` Add `Early Entry doors open at 7:30 p.m. ET.` only where the corresponding saved timing is verified.
- Advance Admission. `Includes the full show on the date selected at the advance price.`
- Crew Admission (4–8). `Select four to eight individual tickets for the same night. Each ticket includes the full show.`
- Midnight Set Admission. `For the closing set on the date selected.` Add the specific 12:15 a.m. time and midnight door claim to the event listing only after the dated fields are verified.

**Parent listing**

> Insane Event is three nights of live music at the CN Tower in Toronto, January 29–31, 2027. Choose one show date when you select tickets. Each show starts at 9:00 p.m. and ends at 2:00 a.m. the next morning. All times are Eastern.
>
> Advance Admission and Crew Admission include the full show, with doors at 8:00 p.m. Advance Admission sales end at 9:00 p.m. the night before your show. Crew Admission is for orders of four to eight. Early Entry includes the full show with doors at 7:30 p.m. Midnight Set Admission covers the closing set only, from 12:15 to 2:00 a.m. the next morning, with doors at midnight.
>
> Have your Showpass ticket ready at the door. This is a fictional Showpass Beta QA event.

If a timing control is unavailable for one or more Draft occurrences, finish the independent setup and include only verified common tickets and timing in the series description. Keep the Draft and distinguish saved layout and ticket settings from seat assignments and actual public sale. The [Recurring events cases](00%20Create%20and%20shared%20checks/Recurring%20events%20and%20templates.md) use separate occurrence proof in SPT-5082 and parent propagation in SPT-769.

The Backend and Frontend Masters traced the shared map link, recurring-ticket propagation and question applicability. Parent ticket date changes pass absolute timestamps to matching children. That finding moved all date-specific ticket settings into the individually dated editors. The Release Engineer reviewed the resulting Match 1 scope and the independent QA Lead approved it before saves.

## Saved records

| Event | Event ID | General Admission | Early Entry | Advance Admission | Crew Admission (4–8) | Midnight Set Admission |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Series parent](https://beta.showpass.com/manage/events/insane-event/ticket-types/) | 651623 | 1632235 | 1632236 | 1632237 | 1632238 | 1632239 |
| [January 29](https://beta.showpass.com/manage/events/insane-event-27-01-29-21-6930/ticket-types/) | 651624 | 1632240 | 1632241 | 1632242 | 1632243 | 1632244 |
| [January 30](https://beta.showpass.com/manage/events/insane-event-27-01-30-21-1874/ticket-types/) | 651625 | 1632245 | 1632246 | 1632247 | 1632248 | 1632249 |
| [January 31](https://beta.showpass.com/manage/events/insane-event-27-01-31-21-4811/ticket-types/) | 651626 | 1632250 | 1632251 | 1632252 | 1632253 | 1632254 |

## Verification

### TC-01 Map attachment

1. From the series Draft, open **Seating**, choose the unique **TA Event for Very Large Seat Map** option, and select **Use this map**. Open **Seating** from all three dated Event editors. After the final parent save, open **Seating → Edit shared map** on the parent to read the saved Map summary.

   **Expected.** The parent and three dated Drafts reopen with an attached map. The parent map matches the target Organization's card 2299 and its saved stage layout and count.

   **Actual — Passed.** The attachment view reopened on all three occurrence IDs. After the final Basic info save, the parent seating read briefly reported an inability to load assignments. A reload restored the attachment view and reopened the saved editor. It showed **TA Event for Very Large Seat Map**, **19 sections**, **414 rows**, and **20,700 seats**. The original map inspection showed the **STAGE** and 18 numbered seating sections. [Parent Seating](https://beta.showpass.com/manage/events/insane-event/seating/)

### TC-02 Parent tickets and three linked sets

1. Open the parent **Tickets**, add the five rows with the exact names, prices, inventory and visibility in Match 1, and select **Save**. Edit each ticket to add its common description and online quantity limit. Select **Continue** in each editor and **Save** on the page. Use **Build → All events → Draft → Insane Event → 3 events** to reopen each dated Event and select **Tickets**.

   **Expected.** The parent and all three dated Events show the five configured tiers. Each child uses its own Ticket Type IDs and keeps the parent prices, visibility and quantity rules.

   **Actual — Passed.** The four sets of ticket IDs are recorded above. All three children showed the intended prices, inventory, visibility and zero sold. Each dated modal showed its expected maximum, and Crew Admission showed minimum 4 and maximum 8. The parent ticket page displayed a blank manual inventory limit and the default total of 50,090. [Parent Tickets](https://beta.showpass.com/manage/events/insane-event/ticket-types/)

### TC-03 Early Entry arrival question

1. After the rows exist, open the parent **Order form** and select **Add field → Dropdown**. Enter the question and choices in Match 1, clear all ticket selections except **Early Entry**, leave **Required** off, and select **Save**. Reopen the form and field.

   **Expected.** The exact optional choices survive reopening, with **Early Entry** as the sole applicable Ticket Type. Both collection switches stay off.

   **Actual — Passed for the parent.** **Early Entry** was checked, the other four types were clear, and both choices and optional state survived reload. The dated form inspected shows the post-purchase confirmation editor without the inherited question settings. Buyer display and per-occurrence question behavior were not run. [Parent Order form](https://beta.showpass.com/manage/events/insane-event/order-form/)

### TC-04 Dated doors, cutoffs and scan settings

1. Use **Add Open Time** on the three rows in parent **Basic info** and save each row's same-date 8:00 p.m. default. On each dated **Tickets** page, use the occurrence's own date when setting the nine date-and-time overrides in the Match 1 table. After all settings are saved, update the parent listing and reopen the three dated ticket sets for final verification.

   **Expected.** Each date keeps its 9:00 p.m. start and 2:00 a.m. end the next morning. Each Advance cutoff is the day before its own show. Early Entry and standard scan opens use the show date. Midnight doors, scan opening and ticket start use the following date.

   **Actual — Passed.** All three Basic info doors reopened at 8:00 p.m. All 15 ticket editors were read after the final parent save. General Admission, Advance and Crew showed 8:00 p.m. scans on January 29, 30 and 31 respectively. Early Entry's doors and scan start showed 7:30 p.m. on each show date. Advance cutoffs reopened January 28, 29 and 30 at 9:00 p.m. Midnight doors and scan start reopened at 12:00 a.m. and its custom show start at 12:15 a.m. on January 30, January 31 and February 1. [January 29 Tickets](https://beta.showpass.com/manage/events/insane-event-27-01-29-21-6930/ticket-types/) · [January 30 Tickets](https://beta.showpass.com/manage/events/insane-event-27-01-30-21-1874/ticket-types/) · [January 31 Tickets](https://beta.showpass.com/manage/events/insane-event-27-01-31-21-4811/ticket-types/)

### TC-05 Draft listing

1. Open the saved parent **Basic info** and select **Preview**. Check the Event name, subtitle, location, date range and ticket description. Return to the same Draft editor.

   **Expected.** The saved recurring listing describes the verified dates, nightly schedule and ticket choices.

   **Actual — Passed.** The matching Preview showed Insane Event, `Three nights of live music in Toronto`, CN Tower, the January 29 to February 1 outer range, and the saved nightly timing and tier description. The Preview showed the target Organization's branding artwork and contact text. Event-specific artwork was not added. The editor was left open. [Draft Preview](https://beta.showpass.com/preview/insane-event/)

### TC-06 Extend the saved map to 30,000 seats

**Extend 1 plan.** In Beta as Organizer, open the supplied **Insane Event 651623 → Seating** in **1859-qa-cad**. Edit the attached **TA Event for Very Large Seat Map 2299** using Dashboard controls. The same shared map is attached to the three dated Drafts. Preflight reopened the saved map with 19 sections, 414 rows and 20,700 physical seats. The last existing row is **SECTION 17**, **SECTION 16**, **SECTION 18**, with a 14-unit gap between sections. Keep that row, all other existing seating, the stage and assignments intact. Build only the physical layout, leaving new seats unassigned, and retain the new blocks on the shared map.

1. In **Editable elements → Sections**, use **Duplicate** on **SECTION 17**. Move and rename the copy **SECTION 19** at `(364, 2632)` in the editor grid. Its expected footprint is 714 × 490. Verify the original remains and the first copy adds 23 rows and 1,150 seats. Wait for **Saved** and reopen at 20 sections including STAGE, 437 rows and 21,850 seats before the remaining copies.
2. Duplicate and move only newly created sections after the first. Extend the three columns at X positions 364, 1092 and 1820, with the three new section rows at Y positions 2632, 3136 and 3640. Label the eight full blocks **SECTION 19** through **SECTION 26** in display order. Check each selected outline and name, allow one copy per confirmed save, and verify the running count. At eight copies expect 27 total sections, 598 rows and 29,900 seats. Reconcile errors or ambiguous saves by reopening the last known record before retrying a copy.
3. Reserve the final right-hand position `(1820, 3640)` for **SECTION 27**, a new section sized to contain two parallel 50-seat rows. Select the new section, choose **Build → Row**, place the row and set **Capacity** to `50` in the Inspector. Duplicate that row once and move it to the next clear lane. If autosave captures the initial four-seat row, edit that row to 50 before duplicating it. Use the section handles and row move control to keep both rows clear of each other and nearby sections. Reconcile before retrying any ambiguous addition. If safe placement or the verified count fails, stop the dependent additions and record the last confirmed save.
4. After **Saved**, reload the supplied parent link, reopen **Edit shared map** and check **Map summary** for **28 sections including STAGE**, **600 rows** and **30,000 Total seats**. Confirm the new names, stage and saved section arrangement. Reopen **Seating** for the three dated Drafts and confirm their same shared map, then leave the parent Seating open. Buyer availability and ticket allocation are outside this layout check.

**Actual — Passed.** The Backend and Frontend Masters reviewed the save and editor controls, the Release Engineer marked Extend 1 ready, and the independent QA Lead approved the exact plan. The first copy reopened at **21,850 seats** and **437 rows**. Eight numbered copies brought the map to **29,900**. After reopening the finished parent editor, **Map summary** showed **30,000 seats, 600 rows and 28 sections**, including the original **STAGE**. **SECTION 19–26** continued the three-column grid, and **SECTION 27** reopened with two aligned 50-seat rows named `1` and `2`. The January 29, 30 and 31 Draft Seating pages each displayed the new numbered blocks through SECTION 27. No ticket allocation was performed. [Parent Seating](https://beta.showpass.com/manage/events/insane-event/seating/) · [January 29 Seating](https://beta.showpass.com/manage/events/insane-event-27-01-29-21-6930/seating/) · [January 30 Seating](https://beta.showpass.com/manage/events/insane-event-27-01-30-21-1874/seating/) · [January 31 Seating](https://beta.showpass.com/manage/events/insane-event-27-01-31-21-4811/seating/)

## Continuation handoff

> Use **Insane Event 651623** in **Showpass Beta**, Organization **1859-qa-cad**, CAD. The Draft series has January 29 (**651624**), January 30 (**651625**) and January 31 (**651626**) at CN Tower. Each show starts at 9:00 p.m. ET, ends 2:00 a.m. the next day, and has standard doors at 8:00 p.m. The five linked ticket types and each date's early, advance and midnight timing were saved and reopened on December 15, 2026. The parent optional arrival question applies to parent Early Entry **1632236** only. Map **2299** is attached with **30,000 physical seats**. The Organizer can start a separate seat allocation assignment from a dated Event's **Seating** editor with a specific ticket type and named seat sections. Verify the intended seats are assigned to the dated ticket ID and reopen them there before any buyer test. Keep the map geometry and other ticket permissions intact. Checkout, issuance, actual scanning and publication were not run. [Series editor](https://beta.showpass.com/manage/events/insane-event/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/insane-event/)

## Results

| Check | Status | Evidence |
| --- | --- | --- |
| [TC-01 Map attachment](#tc-01-map-attachment) | Passed | The existing stage layout reopened on the parent and seating loaded on the three dated Events. |
| [TC-02 Parent tickets and three linked sets](#tc-02-parent-tickets-and-three-linked-sets) | Passed | Five linked ticket types on each dated Draft retained prices, visibility, per-date inventory and purchase limits. |
| [TC-03 Early Entry arrival question](#tc-03-early-entry-arrival-question) | Passed on the parent | The optional question reopened with only the parent's Early Entry selected. |
| [TC-04 Dated doors, cutoffs and scan settings](#tc-04-dated-doors-cutoffs-and-scan-settings) | Passed | All 15 dated ticket records matched the planned times after the final parent save. |
| [TC-05 Draft listing](#tc-05-draft-listing) | Passed | The matching Preview showed the saved concert series listing. |
| [TC-06 Extend the saved map to 30,000 seats](#tc-06-extend-the-saved-map-to-30000-seats) | Passed | The reopened parent editor showed 30,000 seats and 600 rows. All three dated Drafts displayed the expanded layout. |
