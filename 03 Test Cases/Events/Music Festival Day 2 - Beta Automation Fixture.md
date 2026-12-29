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
- [TC-06 Check Soundcheck in public checkout with one Day 2 GA](#tc-06-check-soundcheck-in-public-checkout-with-one-day-2-ga)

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

## TC-06 Check Soundcheck in public checkout with one Day 2 GA

**December 28, 2026 · Quick QA.** Signed-in Organizer Dashboard and public checkout in the visible Codex in-app browser on Beta. Event `651321`, **Music Festival Day 2**, in **Organization For System Gateway Payment Intent**. Beta build unknown. The independent QA Lead approved the plan to read the settings, add one General Admission to an empty test selection, and stop at Add-ons with the ticket still in the cart.

1. Open the [Day 2 Upsells tab](https://beta.showpass.com/manage/events/music-festival-day-2/upgrade-paths/?tab=upsell) and inspect both saved rows and their **Edit** dialogs without saving. Open the [Day 2 Tickets page](https://beta.showpass.com/manage/events/music-festival-day-2/ticket-types/) and inspect **Edit ticket type Soundcheck Add-on (QA)**.

   **Expected** · General Admission `1631767` and GA+ Priority Entry `1631768` both point to Soundcheck Add-on (QA) `1631770` on Day 2. The Soundcheck ticket is **Sellers only**.

   **Actual — Passed.** Day 2 showed **Live**. Both source and target IDs matched. **Match source quantity** was on for GA and off for GA+. Tickets showed **Sellers only**, CAD 25.00, 40 remaining, and a purchase maximum of four. The ticket had no custom sale-start or sale-end override. The editor showed the event default sale end as July 18, 2035 at 10:30 p.m. EDT.

2. Open the [public Day 2 event](https://beta.showpass.com/music-festival-day-2/) in a signed-in Beta test session with an empty cart. Select **BUY TICKETS**. Verify all quantities are zero and **Checkout** is disabled. Increase **General Admission** to one and select **Checkout 1**. Stop at **Add-ons**.

   **Expected** · **Add-ons → Complete your experience** offers **Soundcheck Add-on (QA)** alongside any other available add-ons.

   **Actual — Failed.** At approximately 17:45 UTC, **Add-ons** loaded with three merchandise items and event recommendations. The cart showed one item and a CAD 69.00 subtotal, matching the selected Day 2 GA. **Complete your experience** and **Soundcheck Add-on (QA)** were absent from the loaded page. The decisive screenshot is in the Codex browser activity for the run.

**Diagnosis.** The GA source, destination and quantity setting matched the saved path. **Sellers only** is supported for a qualified ticket upsell. The client loads ticket offers separately from merchandise. The visible run establishes the missing card without exposing the offer response. Check `ticket_upsell_options` for target `1631770` in the basket's `upsell-options` response, or in the basket response if Beta serves inline offers. A request error points to the lookup. A successful response without the target calls for checking the server's payment Venue flag decision, path loading and eligibility. If the response contains `1631770`, check the client’s payment Venue flag decision and card display. If deferred offers are active and the request never starts, check the same flag decision and the step’s request trigger. Source anchors are `web-app` `1d8585af41`, `apps/tickets/api/user_based/ticket_upsells.py` and `apps/tickets/services/item_upgrades/ticket_upsell_eligibility.py`, and `showpass-frontend` `c7511258f8`, `packages/core/src/app-contexts/public/shared/checkout/hooks/useCheckoutTicketUpsells.ts`.

**Finish.** The browser was left at **Add-ons** with one General Admission reservation and its timer running, as requested. The Dashboard settings were read only and no order or payment was submitted. GA+ checkout was outside this run.

**Day 1 comparison.** The requester reports that Soundcheck appears on [Music Festival Day 1](https://beta.showpass.com/music-festival-day-1/) and is also **Sellers only**. The [earlier Day 1 checkout run](<Afterglow Pop Festival - Beta Automation Fixture.md#TC-06 Add Soundcheck in checkout and clear the test basket>) independently recorded one GA unlocking the Day 1 Soundcheck ticket `1631764`, with the same **Sellers only** visibility, **Match source quantity** on, and Venue `1547`. The current report strengthens the comparison against a general visibility or Venue-wide checkout problem. Day 1 and Day 2 use separate ticket and path records. A fresh paired offer-response comparison was not run.

**December 28 response diagnostic, first attempt.** The requester approved isolated Playwright and signed in through Cloudflare Access. The Day 1 guest event check timed out before the ticket picker and created no cart. Day 2 saved one General Admission `1631767` for payment Venue `1547` (HTTP 201) and returned `ticket_upsell_quantity_limits: {"1631770": 0}`. It marked offers as deferred and stopped at the guest **Log in** step, so the empty inline offer list was expected and no separate `upsell-options` response was captured. The zero maximum was calculated by the server. The basket response caps the qualifying-ticket allowance by remaining inventory, so zero can come from the allowance or from stock. The test context closed before any add-on selection, Review or payment. The disposable one-GA reservation was left to its normal expiry.

**December 28 paired response check · Passed for isolating the cause.** Around 18:01 UTC, isolated Playwright used the same Beta Access login in two fresh guest contexts. Each context selected one event-specific General Admission from an empty ticket picker, proceeded through **Continue as guest** with reserved test contact details, and stopped at **Add-ons**. Both carts saved in payment Venue `1547`. Only cart and offer fields were recorded.

| Check | Day 1 | Day 2 |
| --- | --- | --- |
| GA ticket and quantity in POST and PUT | `1631761` × 1 | `1631767` × 1 |
| Soundcheck qualifying allowance in GET `upsell-options` | `1631764`: 1 | `1631770`: 1 |
| Soundcheck purchasable quantity in POST and PUT | `1631764`: 1 | `1631770`: 0 |
| HTTP 200 `upsell-options` response | Soundcheck `1631764` and Pit Access `1632355`, both available | Empty ordinary and booking offer lists |
| Visible Add-ons | **Complete your experience** with Soundcheck and Pit Access | Soundcheck and **Complete your experience** absent |

**Why the card is missing.** The offer endpoint returned one qualifying unit for the Day 2 GA. The basket response caps that same allowance by effective inventory, so its zero maximum shows that the inventory calculation allowed zero units to be sold. The offer list excludes targets with no effective inventory. This explains the empty response and missing card even though the Tickets page showed 40 remaining. The exact stock input behind the discrepancy was outside the captured responses. The stock calculation uses ticket-level inventory and can also account for event capacity, reservations, or distributed inventory. See `web-app` `1d8585af41`, `ticket_upsells.py` lines 403–414 and `ticket_upsell_eligibility.py` lines 280–294 and 1206–1255.

**Paired run finish.** Both test checkouts stopped at **Add-ons** without adding an add-on or submitting payment. The isolated browser contexts were closed and their GA reservations left to the normal expiry timer. Earlier diagnostic reservations may have overlapped with the comparison. The freshly saved, temporary Beta-only Cloudflare Access file was removed after the check.

### BUG-01 — Day 2 Soundcheck upsell missing for General Admission

**Draft only**

**Title** · fix (checkout) | Show the configured Day 2 Soundcheck add-on for General Admission

**GIVEN** Music Festival Day 2 in Beta has a saved Upsell from **General Admission** to **Soundcheck Add-on (QA)**. The add-on is **Sellers only** and shows 40 remaining in the Dashboard.

**WHEN** I open the [public Day 2 event](https://beta.showpass.com/music-festival-day-2/), select **BUY TICKETS**, choose one **General Admission** from an empty cart, and select **Checkout 1**.

**THEN** Checkout opens **Add-ons** and shows merchandise and suggested events, but **Soundcheck Add-on (QA)** is missing. Checkout should offer Soundcheck under **Complete your experience** so the buyer can add it to their GA ticket.

## Copy-ready continuation handoff

> Use Showpass Beta Venue `1547` and **Music Festival Day 2**, Event `651321`, slug `music-festival-day-2`. The December 2, 2026 fixture build showed **Unlisted** at publication. The six Day 2 ticket IDs are General Admission `1631767`, GA+ Priority Entry `1631768`, VIP Soundcheck `1631769`, Soundcheck Add-on `1631770`, Group Admission `1631771`, and Daytime Entry `1631772`. Both GA and GA+ replace to VIP. GA is configured to unlock the Sellers-only Soundcheck Add-on at one per qualifying ticket. Bruno Mars appears as a fictional sample headliner in the original build. That build ended at Dashboard configuration. The December 28 buyer check reached Add-ons and found Soundcheck missing. [TC-06](#tc-06-check-soundcheck-in-public-checkout-with-one-day-2-ga)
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
| [TC-06 Check Soundcheck in public checkout with one Day 2 GA](#tc-06-check-soundcheck-in-public-checkout-with-one-day-2-ga) | Failed | December 28 checkout opened Add-ons with one GA but omitted Soundcheck. [BUG-01 draft](#bug-01--day-2-soundcheck-upsell-missing-for-general-admission) |
| Payment, scanning and automation | Not run | The fixture build ended at Dashboard configuration. The December 28 checkout check stopped at Add-ons. |
