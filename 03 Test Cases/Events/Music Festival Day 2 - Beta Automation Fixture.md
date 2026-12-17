---
title: Music Festival Day 2 - Beta Automation Fixture
date: 2026-12-02
tags:
  - qa/events
  - qa/automation-fixture
---

# Music Festival Day 2

The Organizer Builder used Showpass **Clone event** to create Beta Event **651321** from the existing Day 1 Event **651320** in Venue **1547**, **Organization For System Gateway Payment Intent**. Day 2 is published with **Hidden** visibility and shows the **Unlisted** badge. **Headliner(s)** contains Bruno Mars and the description labels the listing fictional QA data. Day 2 runs July 18, 2035, 3:00–10:30 p.m. Toronto time, with standard doors at 2:00 p.m. Two upgrades and one upsell were recreated using only the new Day 2 ticket IDs. [Basic info](https://beta.showpass.com/manage/events/music-festival-day-2/basic-info/) · [Direct Event link](https://beta.showpass.com/music-festival-day-2/)

On December 16, the Dashboard showed Day 2 as **Live** and **Public**. The Organizer Builder added a GA+ → Soundcheck path with **Match source quantity** off. The updated two-event configuration and checkout handoff are recorded in the [[03 Test Cases/Events/Afterglow Pop Festival - Beta Automation Fixture#Ticket Upsells fixture handoff for both days|shared Ticket Upsells handoff]].

## Test index

- [TC-01 Clone Day 1 and set Day 2 details](#tc-01-clone-day-1-and-set-day-2-details)
- [TC-02 Verify the six tickets and move the Daytime cutoffs](#tc-02-verify-the-six-tickets-and-move-the-daytime-cutoffs)
- [TC-03 Publish Day 2 with Hidden visibility](#tc-03-publish-day-2-with-hidden-visibility)
- [TC-04 Recreate and verify the two Day 2 upgrades](#tc-04-recreate-and-verify-the-two-day-2-upgrades)
- [TC-05 Recreate and verify the Day 2 Soundcheck upsell](#tc-05-recreate-and-verify-the-day-2-soundcheck-upsell)

## Setup and review

- The source is the existing Live Day 1 fixture. The request creates one new Event and its owned ticket types and promotion paths. The user's publication authorization names Day 2. [[03 Test Cases/Events/Afterglow Pop Festival - Beta Automation Fixture|Day 1 fixture and source ticket settings]]
- The check ran in the signed-in Codex in-app browser on December 2, 2026. **Organization → Hive** showed **Hive is not connected**. The Backend and Frontend Masters reviewed the clone, publication, artist association and promotion behavior. The Release Engineer and independent QA Lead approved the exact settings before the clone.
- The Dashboard's form, table and editor readbacks are the recorded proof. The final **Upgrades** tab was left open. No incidental saved records needed cleanup.

## TC-01 Clone Day 1 and set Day 2 details

1. Open the existing Day 1 Event `651320` in Beta and select **Clone event**. Enter **Music Festival Day 2** and set all three dates to July 18, 2035. Keep **Start time** 3:00 p.m., **End time** 10:30 p.m., and **Doors open time** 2:00 p.m. Toronto time. Submit **Clone event** once.

   **Expected** · The clone opens as a new Draft with the Day 2 dates and six copied ticket types.

   **Actual — Passed** · The Dashboard opened new Draft `651321` with July 18 on start, end and doors. The saved location was Scotiabank Arena, the timezone was `America/Toronto`, and the category was Music. [Day 1 clone control](https://beta.showpass.com/manage/events/music-festival-day-1/clone/) · [Day 2 Basic info](https://beta.showpass.com/manage/events/music-festival-day-2/basic-info/)

2. On Day 2 **Basic info**, replace the inherited description with the Day 2 QA copy, beginning with “Fictional Showpass QA event. Sample headliner: Bruno Mars.” Set **Visibility** to **Hidden**. In **Headliner(s)**, search **Bruno Mars** and select the result for **United States, Honolulu**. Select **Save changes** and reload.

   **Expected** · The QA copy, Hidden visibility and Bruno Mars selection survive reload.

   **Actual — Passed** · The reloaded form showed the exact selected **Bruno Mars** chip and **Hidden**. The separate Tribute result was left unselected. [Day 2 Basic info](https://beta.showpass.com/manage/events/music-festival-day-2/basic-info/) · [MusicBrainz artist record](https://musicbrainz.org/artist/afb680f2-b6eb-4cd7-a70b-a63b25c763d5)

## TC-02 Verify the six tickets and move the Daytime cutoffs

1. On Day 2, open **Manage → Tickets** and reopen each row through **Edit ticket type**. Compare the six new IDs and saved settings with the Day 1 fixture.

   **Expected** · The IDs are new, inventory, prices, quantity limits and visibility match, and sold counts are zero.

   **Actual — Passed** · All six matching rows were present with the IDs below and zero sold. VIP Soundcheck's custom doors automatically moved to July 18 at 1:00 p.m. EDT. The Daytime Entry sale and scan overrides still showed July 17.

| Ticket | Day 2 ID | CAD base price | Inventory | Online quantity | Visibility |
| --- | ---: | ---: | ---: | --- | --- |
| General Admission | 1631767 | $69 | 450 | 1–8 | Public |
| GA+ Priority Entry | 1631768 | $109 | 150 | 1–6 | Public |
| VIP Soundcheck | 1631769 | $169 | 60 | 1–4 | Public |
| Soundcheck Add-on (QA) | 1631770 | $25 | 40 | 1–4 | Sellers only |
| Group Admission (4–8) | 1631771 | $59 | 48 | 4–8 | Public |
| Daytime Entry (Before 6 PM) | 1631772 | $49 | 32 | 1–4 | Public |

2. In **Edit ticket type → Basic info** for Daytime Entry `1631772`, update the **Description** to say enter before 6:00 p.m. Toronto time on July 18. Set **Sale ends on** to July 18 at 5:30 p.m. and **Custom scan end time** to July 18 at 6:00 p.m. Select **Continue**, then **Save** on Tickets. Reload and reopen the ticket.

   **Expected** · Both cutoffs and the description point to July 18.

   **Actual — Passed** · The reopened editor showed the two July 18 EDT cutoffs and the updated English description. [Day 2 Tickets](https://beta.showpass.com/manage/events/music-festival-day-2/ticket-types/)

## TC-03 Publish Day 2 with Hidden visibility

1. Verify Day 2 `651321` is a Draft, **Basic info → Visibility** is **Hidden**, and the edited listing and ticket dates are saved. Open **Publish event**, select **Publish now**, then select **Publish now** in the confirmation. Reopen **Basic info**.

   **Expected** · The Event is published immediately with Hidden visibility and can be linked directly.

   **Actual — Passed** · Basic info showed **Unlisted**, **View event**, and **Hidden** after publication. The Publish screen supplied the direct URL. The buyer page and checkout were not exercised in this run. [Day 2 Basic info](https://beta.showpass.com/manage/events/music-festival-day-2/basic-info/) · [Direct Event link](https://beta.showpass.com/music-festival-day-2/)

## TC-04 Recreate and verify the two Day 2 upgrades

1. Open Day 2 **Promote → Upgrades → Upgrades**. Confirm the list starts empty. Use **Create**, the chosen **Upgrade from** ticket, and **Upgrade to → Events → Search events**. Select the exact July 18 Event `651321` and **VIP Soundcheck** `1631769`. Repeat for **General Admission** `1631767` and **GA+ Priority Entry** `1631768`, using **Upgrade to VIP Soundcheck** as the offer title for both. Reload and reopen each row through **Actions → Edit**.

   **Expected** · Two replacement paths use the Day 2 sources and destination, with the saved offer title.

   **Actual — Passed** · Both edited rows reopened with the exact source and destination IDs and offer title. [Day 2 Upgrades](https://beta.showpass.com/manage/events/music-festival-day-2/upgrade-paths/?tab=upgrade)

## TC-05 Recreate and verify the Day 2 Soundcheck upsell

1. On **Promote → Upgrades → Upsells**, confirm the list starts empty. Select **Create**, then **General Admission** `1631767` under **Upsell from**. Under **Upsell to → Search events**, select the July 18 Event `651321` and **Soundcheck Add-on (QA)** `1631770`. Turn on **Match source quantity** and select **Create**. Reload and reopen the row.

   **Expected** · One additive upsell uses the two Day 2 IDs and limits quantity to the qualifying GA ticket count.

   **Actual — Passed** · The editor reopened with the correct two ticket IDs and **Match source quantity** checked. [Day 2 Upsells](https://beta.showpass.com/manage/events/music-festival-day-2/upgrade-paths/?tab=upsell)

## Copy-ready continuation handoff

> Use Showpass Beta Venue `1547` and Unlisted **Music Festival Day 2**, Event `651321`, slug `music-festival-day-2`. Verified December 2, 2026. The six Day 2 ticket IDs are General Admission `1631767`, GA+ Priority Entry `1631768`, VIP Soundcheck `1631769`, Soundcheck Add-on `1631770`, Group Admission `1631771`, and Daytime Entry `1631772`. Both GA and GA+ replace to VIP. GA unlocks the Sellers-only Soundcheck Add-on at one per qualifying ticket. Bruno Mars appears as a fictional sample headliner. Checkout, payment, scanning and automation were not run.
>
> For the first separately authorized automation check, start in an empty disposable Beta basket and open the direct Day 2 link. Select one GA. In **Add-ons → Complete your experience**, add one Soundcheck Add-on and confirm Review shows one GA and one Soundcheck. Stop before payment, then remove the tested lines and verify the basket is empty. Use separate original-ticket baskets for each VIP replacement. [Direct Event link](https://beta.showpass.com/music-festival-day-2/) · [Tickets](https://beta.showpass.com/manage/events/music-festival-day-2/ticket-types/) · [Upgrades](https://beta.showpass.com/manage/events/music-festival-day-2/upgrade-paths/?tab=upgrade) · [Upsells](https://beta.showpass.com/manage/events/music-festival-day-2/upgrade-paths/?tab=upsell)

## Results

| Check | Result | Verified outcome |
| --- | --- | --- |
| [TC-01 Clone Day 1 and set Day 2 details](#tc-01-clone-day-1-and-set-day-2-details) | Passed | New Event `651321`, correct date, location, and exact Bruno Mars artist selection. |
| [TC-02 Verify the six tickets and move the Daytime cutoffs](#tc-02-verify-the-six-tickets-and-move-the-daytime-cutoffs) | Passed | Six new IDs, copied settings, July 18 VIP doors and both Daytime cutoffs. |
| [TC-03 Publish Day 2 with Hidden visibility](#tc-03-publish-day-2-with-hidden-visibility) | Passed | Published using Publish now and verified Unlisted/Hidden in the Dashboard. |
| [TC-04 Recreate and verify the two Day 2 upgrades](#tc-04-recreate-and-verify-the-two-day-2-upgrades) | Passed | Two same-Day 2 VIP replacements reopened with exact IDs and titles. |
| [TC-05 Recreate and verify the Day 2 Soundcheck upsell](#tc-05-recreate-and-verify-the-day-2-soundcheck-upsell) | Passed | Same-Day 2 GA-to-Soundcheck relationship and quantity matching reopened. |
| Checkout, payment, scanning and automation | Not run | The assignment ended at saved Dashboard configuration. |
