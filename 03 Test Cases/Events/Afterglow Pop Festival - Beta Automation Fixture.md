---
title: Afterglow Pop Festival - Beta Automation Fixture
date: 2026-12-02
tags:
  - qa/events
  - qa/automation-fixture
---

# Music Festival Day 1 automation fixture

**Music Festival Day 1** is Showpass Beta Event **651320**, formerly Afterglow Pop Festival (QA). The event was already published and renamed, and Early Bird was absent at the start of this follow-up. The Organizer Builder added **Group Admission (4–8)** and **Daytime Entry (Before 6 PM)** and verified the two remaining VIP replacement upgrades and the one-per-GA Soundcheck upsell. The event is **Live** in **Organization For System Gateway Payment Intent**, Venue **1547** (CAD), for July 17, 2035, 3:00–10:30 p.m. Toronto time. The earlier setup and checkout results below record the Event under its original name. [Basic info](https://beta.showpass.com/manage/events/music-festival-day-1/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/music-festival-day-1/ticket-types/) · [Upgrades](https://beta.showpass.com/manage/events/music-festival-day-1/upgrade-paths/?tab=upgrade) · [Upsells](https://beta.showpass.com/manage/events/music-festival-day-1/upgrade-paths/?tab=upsell)

## Test index

- [TC-01 Reopen the festival listing](#tc-01-reopen-the-festival-listing)
- [TC-02 Verify the four ticket tiers](#tc-02-verify-the-four-ticket-tiers)
- [TC-03 Find the Draft in the upgrade destination picker](#tc-03-find-the-draft-in-the-upgrade-destination-picker)
- [TC-04 Save the three replacement upgrades](#tc-04-save-the-three-replacement-upgrades)
- [TC-05 Save the Soundcheck add-on upsell](#tc-05-save-the-soundcheck-add-on-upsell)
- [TC-06 Add Soundcheck in checkout and clear the test basket](#tc-06-add-soundcheck-in-checkout-and-clear-the-test-basket)
- [TC-07 Save and reopen Group Admission and Daytime Entry](#tc-07-save-and-reopen-group-admission-and-daytime-entry)

## Setup and review

- **Environment** · Signed-in Organizer Dashboard in the Codex in-app browser, `beta.showpass.com`, December 2, 2026. The user confirmed the selected Venue. Organization settings showed Venue `1547` and **Canadian Dollars**. Deployed build revision was unavailable.
- **Scope** · The Organizer Builder could create one standard Draft, its own ticket types and same-event replacement paths through the visible Dashboard. The user supplied the 2035 year and reserved both artwork fields. The Release Engineer and independent QA Lead approved the exact Draft and 2035 schedule. Both reviewers requested keeping artist names in the clearly labeled description because saving the dedicated artist fields can update shared artist records and can export structured names to an active Hive connection. The Venue's Hive connection was unverified.
- **References** · The tier design uses the general and premium admission pattern from the [VELD festival guide](https://veldmusicfestival.com/festival-guide/) and [VIP overview](https://veldmusicfestival.com/experience/). [[03 Test Cases/Events/03 Promote/04 Upgrades|Upgrade case library]] supplies the replacement-path readback and one-per-origin checks. [[03 Test Cases/Events/Pulse Room EDM Night - Beta Draft|Pulse Room setup]] records a prior Draft picker exclusion and a separate successful Live setup.
- **Live follow-up** · The user reported publishing Event `651320` and authorized replacement upgrades and a same-event upsell check. The Backend Master and Frontend Master independently reviewed the flows. The Release Engineer and QA Lead approved the exact replacement and upsell plans. The only retained changes were three replacement paths, one Sellers-only ticket type and its one upsell path. The Customer Tester used the existing signed-in Beta session after verifying an empty basket and stopped before payment.
- **Evidence** · Saved Dashboard forms, ticket and path editors, the Add-ons and Review screens, and an empty cart confirmed after reload. No screenshot files are attached. The **Upgrades** tab was left open.

## TC-01 Reopen the festival listing

1. In Showpass Beta, open **Build → Events → All events → Draft**, look up **Afterglow Pop Festival (QA)**, and open **Basic info**. Check the header and the saved listing fields.

   **Expected** · Event `651320` is a single Draft. **Location** shows the saved **Scotiabank Arena**, 40 Bay St., Toronto, as the QA location. **Timezone** is `America/Toronto`. **Event Starts** and **Event Ends** both show July 17, 2035, at 3:00 p.m. and 10:30 p.m. respectively. **Doors open** is 2:00 p.m. the same day. **Categories** contains only **Music**. **Tags** contains **Pop** and **Dance-pop**.

   **Actual — Passed** · The reopened **Basic info** showed the specified values and Draft status. The description has an explicitly fictional sample lineup of **Kesha**, **Carly Rae Jepsen**, and **Tove Lo**, with a line stating that no artist is booked or affiliated. The dedicated Artist fields were blank. **Banner Image** and **Square Image** displayed their empty upload controls. **Preview** opened the matching Beta Draft preview URL. Visitor behavior was not run. [Basic info](https://beta.showpass.com/manage/events/afterglow-pop-festival-qa/basic-info/) · [Draft preview](https://beta.showpass.com/preview/afterglow-pop-festival-qa/)

## TC-02 Verify the four ticket tiers

1. Open **Manage → Tickets** for Event `651320`. Reload **Tickets** and select **Edit ticket type** on each row. In **Basic info**, verify the ticket ID, **Maximum purchase limit**, and the applicable sale or door override. Leave **Minimum purchase limit** blank for the default of one.

   **Expected** · Four Public ticket types have the saved base prices, inventory and timing below. The default event sale end is July 17 at 10:30 p.m., and standard doors are July 17 at 2:00 p.m. in Toronto time.

   **Actual — Passed** · The four exact rows, prices and quantities survived reload. Each editor showed the listed IDs and maximum per online transaction. Early Bird's cutoff and VIP's custom doors survived reload. The other rows showed blank overrides, which use the displayed event defaults. No checkout, payment, timed scan or automation execution was performed. [Tickets](https://beta.showpass.com/manage/events/afterglow-pop-festival-qa/ticket-types/)

| Ticket | Ticket type ID | CAD base price | Inventory | Max per online transaction | Timing |
| --- | ---: | ---: | ---: | ---: | --- |
| Early Bird | 1631760 | $49.00 | 100 | 4 | Sale ends July 1, 2035 at 11:59 p.m. EDT |
| General Admission | 1631761 | $69.00 | 450 | 8 | Inherits event doors and sale end |
| GA+ Priority Entry | 1631762 | $109.00 | 150 | 6 | Inherits event doors and sale end. Priority lane is in the event description. |
| VIP Soundcheck | 1631763 | $169.00 | 60 | 4 | Doors July 17, 2035 at 1:00 p.m. EDT. The sample soundcheck is 1:30 p.m. in the description. |

## TC-03 Find the Draft in the upgrade destination picker

1. In Event `651320`, open **Promote → Upgrades → Create**. Under **Upgrade to**, keep **Events** selected. Enter `Afterglow Pop Festival (QA)` in **Search events**, then try `Afterglow Pop Festival`.

   **Expected** · To configure the requested same-event upgrades, the picker must return the exact Event `651320` and allow its target ticket type to be selected. The planned paths were **Early Bird → GA+ Priority Entry**, **General Admission → VIP Soundcheck**, and **GA+ Priority Entry → VIP Soundcheck**.

   **Actual — Blocked** · Both searches displayed **No results found**, and **Create** was disabled. The origin showed the correct festival and all four saved ticket types. The Builder canceled, reopened **Upgrades**, and saw **No event upgrade paths found**. The Event stayed Draft. [Upgrades](https://beta.showpass.com/manage/events/afterglow-pop-festival-qa/upgrade-paths/)

   The local frontend's event picker requests upcoming Events without a status, and the backend's default Venue Event filter returns viewable Events, excluding Drafts. The current record's Dashboard behavior matched that source and the prior Beta run. [Backend event filter](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/venue_based/filters/events.py:135)

## TC-04 Save the three replacement upgrades

1. After the user publishes Event `651320`, reopen **Basic info** and **Tickets**. Confirm **Live**, **Public**, the four original ticket IDs, and zero sold. In **Order form → Information collection**, check **Collect guest information per ticket** is off. Open **Promote → Upgrades → Upgrades**.

   **Expected** · The Event is selectable as its own destination. All three planned source tickets have no existing replacement.

   **Actual — Passed** · The Dashboard confirmed the Live/Public Event, four zero-sale tiers and the unchecked guest information setting. The replacement list was empty, and **Search events** returned Event `651320` with the July 17, 2035 schedule.

2. For each mapping below, select **Create**. Under **Upgrade from**, select the source ticket. Under **Upgrade to → Events → Search events**, select the exact Afterglow listing and target. Enter the **Upgrade offer title**, select **Create**, then reload the list and reopen each saved row with **Actions → Edit**.

   **Expected** · Exactly three **Upgrade** rows survive reload with their source, destination and offer titles.

   **Actual — Passed** · All three rows were saved and reopened with the stated ticket IDs and titles. Replacement acceptance in checkout was not run. VIP's four-ticket limit still applies. Use a separate one-ticket basket for each first acceptance check and a separate five-ticket source basket to verify the rejection leaves the original tickets in place. [Upgrades](https://beta.showpass.com/manage/events/afterglow-pop-festival-qa/upgrade-paths/?tab=upgrade)

| Source ticket | Destination ticket | Offer title |
| --- | --- | --- |
| Early Bird `1631760` | GA+ Priority Entry `1631762` | Upgrade to GA+ Priority Entry |
| General Admission `1631761` | VIP Soundcheck `1631763` | Upgrade to VIP Soundcheck |
| GA+ Priority Entry `1631762` | VIP Soundcheck `1631763` | Upgrade to VIP Soundcheck |

## TC-05 Save the Soundcheck add-on upsell

1. In the same Event, open **Manage → Tickets**. Create **Soundcheck Add-on (QA)** at **CAD 25.00**, inventory **40**, with **Sellers only** selected before the first save. Set its **Maximum purchase limit** to **4** and save **Tickets**. Reopen the saved editor. In **Promote → Upgrades → Upsells**, select **Create** and choose General Admission `1631761` under **Upsell from**. Under **Upsell to → Search events**, choose the same Afterglow Event and select the new ticket. Turn on **Match source quantity** and select **Create**. Reload **Upsells** and reopen the saved row.

   **Expected** · The ticket stays Sellers only with the saved price, stock and limit. Exactly one upsell points from General Admission to that ticket, with the quantity match turned on.

   **Actual — Passed** · Ticket `1631764` reopened with the specified settings. The upsell editor reopened with `1631761` as the source, `1631764` as the destination, and **Match source quantity** checked. The three replacement paths remained saved. No extra Event was created. [Tickets](https://beta.showpass.com/manage/events/afterglow-pop-festival-qa/ticket-types/) · [Upsells](https://beta.showpass.com/manage/events/afterglow-pop-festival-qa/upgrade-paths/?tab=upsell)

## TC-06 Add Soundcheck in checkout and clear the test basket

1. Start in the signed-in Beta Customer session on **Checkout**. Refresh and confirm the cart is empty. Open the live Afterglow page, select **BUY TICKETS**, and add one **General Admission** ticket. Select **Checkout 1**. In **Add-ons → Complete your experience**, add one **Soundcheck Add-on (QA)**, then select **Continue**.

   **Expected** · The ordinary ticket picker omits Soundcheck Add-on. One GA unlocks Soundcheck during Add-ons and caps it at one. **Review** shows one GA and one Soundcheck, CAD 94.00 before fees and taxes.

   **Actual — Passed** · The picker showed only the four original admission tiers. With one GA selected, Add-ons showed Soundcheck and disabled its increment control at one. Review showed both rows at quantity one, a CAD 94.00 base subtotal, and CAD 110.89 displayed total. The session stopped at Review. [Live Event](https://beta.showpass.com/afterglow-pop-festival-qa/)

2. On **Review**, select **Remove** on the Soundcheck row and confirm **Remove**. Verify the GA row stays at one. Remove the test GA row, confirm **Remove**, and reload Checkout.

   **Expected** · Removing Soundcheck preserves GA. After removing GA and refreshing, the basket is empty.

   **Actual — Passed** · GA remained after Soundcheck was removed. After removing GA, the reloaded page displayed **Oops! Your cart is empty!**. No payment or order was submitted.

## TC-07 Save and reopen Group Admission and Daytime Entry

1. On the renamed Live Beta Event `651320`, open **Manage → Tickets**. Create both rows in the table below as **Hidden** first. Save, then open each with **Edit ticket type**. In **Basic info**, set its **Description** and purchase limits. On Daytime Entry, set **Sale ends on** and **Custom scan end time**. Select **Continue** in each editor. Verify the staged settings before changing those two rows to **Public**. Save once, reload **Tickets**, and reopen both editors.

   **Expected** · Both new types persist with the exact settings below. Standard doors stay at 2:00 p.m. Toronto time. The four original rows retain their names, stock, price and visibility. The Dashboard's default inventory rises from 700 to 780 and the **Total Event Inventory** override stays blank.

   **Actual — Passed** · Both English descriptions, Public visibility, purchase limits, dates and times were verified after reload. The original rows matched their baseline, and no Early Bird row appeared. The Dashboard showed 780 as the default inventory with a blank override. The Backend Master and Frontend Master verified the applicable rules, and the Release Engineer and QA Lead approved the exact setup. Checkout and scanning for the new tickets were not run. [Tickets](https://beta.showpass.com/manage/events/music-festival-day-1/ticket-types/)

| Ticket | ID | CAD base price | Stock | Online quantity | Entry |
| --- | ---: | ---: | ---: | --- | --- |
| Group Admission (4–8) | 1631765 | $59 per person | 48 | 4–8 | Full-day admission. Each attendee needs one ticket. |
| Daytime Entry (Before 6 PM) | 1631766 | $49 | 32 | 1–4 | Sales end July 17, 2035 at 5:30 p.m. EDT. Enter before 6:00 p.m. EDT and stay through closing. |

2. Open **Promote → Upgrades** and check both tabs.

   **Expected** · **Upgrades** shows General Admission → VIP Soundcheck and GA+ Priority Entry → VIP Soundcheck. **Upsells** shows General Admission → Soundcheck Add-on (QA) with **Match source quantity** checked.

   **Actual — Passed** · Both replacements reopened in the list. The upsell editor showed General Admission `1631761` and Soundcheck Add-on `1631764` selected and **Match source quantity** checked. [Upgrades](https://beta.showpass.com/manage/events/music-festival-day-1/upgrade-paths/?tab=upgrade) · [Upsells](https://beta.showpass.com/manage/events/music-festival-day-1/upgrade-paths/?tab=upsell)

### Festival research and preset changes

- Igloofest distinguishes one evening's admission from VIP access and a pass for the full series. Rolling Loud separates GA and fast-entry GA+ and explicitly scopes its three-day admission and merchandise. Badlands offers single-date tickets and a separate festival-long pass. The QA City preset now ties every ticket to the actual day or days and gives each premium tier a distinct supported benefit. [Igloofest passes](https://igloofest.ca/en/passes-and-tickets) · [Rolling Loud tickets](https://florida.rollingloud.com/tickets/) · [Rolling Loud three-day listing](https://rollingloud.frontgatetickets.com/event/ajz90de473jtcun9) · [Badlands tickets and passes](https://www.badlandsmusicfest.com/)
- Cowboys Music Festival supports an arrival deadline on Fan Tickets and sells Pit Pass as an add-on requiring admission. This informed Daytime Entry's scan cutoff and the preset's separate replacement and additive paths. Commonground's four-person option informed the group scenario. Day 1 charges per attendee and enforces a range of four to eight. [Cowboys FAQ](https://www.cowboysmusicfestival.com/faqs/) · [Commonground ticket options](https://www.commongroundfest.ca/tickets)
- The **Music · Festival** theme now defaults to English names, skips Early Bird, and includes same-event upgrade and gated upsell setup where supported. An explicit EDM music festival selects the festival theme. Specific Folk and Jazz themes keep priority. Five focused tests, scoped ESLint and the City typecheck passed. [Build presets](</Users/christianvaldez/Documents/Showpass/repos/Showpass QA Vault/showpass-qa-city/src/lib/workspace/build-presets.ts>)

## Copy-ready continuation handoff

> Use Showpass Beta Venue `1547`, **Organization For System Gateway Payment Intent**, and Live Event `651320`, **Music Festival Day 1**, slug `music-festival-day-1`. Last verified December 2, 2026. This is one **Music** event on July 17, 2035, 3:00–10:30 p.m. America/Toronto. Ticket IDs are General Admission `1631761`, GA+ Priority Entry `1631762`, VIP Soundcheck `1631763`, Sellers-only Soundcheck Add-on `1631764`, Group Admission `1631765`, and Daytime Entry `1631766`. The saved replacements are General Admission → VIP and GA+ → VIP. The saved GA → Soundcheck upsell caps add-ons to the qualifying GA quantity. An earlier manual checkout on the same record proved one GA and one Soundcheck persisted to Review and the test cart was cleared.
>
> For an authorized next check, open the live Event in an empty disposable Beta basket and select **BUY TICKETS**. Choose exactly four **Group Admission (4–8)** tickets and verify Review shows four admissions at CAD 59 each, CAD 236 before fees and taxes. Stop at Review and clear the test items. Check the below-minimum case in a separate run. Daytime Entry sales close at 5:30 p.m. ET and admission is before 6:00 p.m. ET on July 17, 2035. Checkout and scanner behavior for the new tiers, replacement acceptance, payment and automated execution remain unrun. [Live Event](https://beta.showpass.com/music-festival-day-1/) · [Tickets](https://beta.showpass.com/manage/events/music-festival-day-1/ticket-types/) · [Upgrades](https://beta.showpass.com/manage/events/music-festival-day-1/upgrade-paths/?tab=upgrade) · [Upsells](https://beta.showpass.com/manage/events/music-festival-day-1/upgrade-paths/?tab=upsell)

## Results

| Check | Result | Readback |
| --- | --- | --- |
| [TC-01 Reopen the festival listing](#tc-01-reopen-the-festival-listing) | Passed | Draft `651320`, 2035 schedule, location, Music, sample lineup, and blank artwork fields. |
| [TC-02 Verify the four ticket tiers](#tc-02-verify-the-four-ticket-tiers) | Passed | Four saved IDs, base prices, quantities, online limits, Early Bird cutoff and VIP doors. |
| [TC-03 Find the Draft in the upgrade destination picker](#tc-03-find-the-draft-in-the-upgrade-destination-picker) | Blocked in Draft | Both searches excluded the original Draft. The user later published the Event. |
| [TC-04 Save the three replacement upgrades](#tc-04-save-the-three-replacement-upgrades) | Passed | The Live Event picker returned Event `651320`. All three replacement pairs and titles reopened. |
| [TC-05 Save the Soundcheck add-on upsell](#tc-05-save-the-soundcheck-add-on-upsell) | Passed | Add-on `1631764` and GA → Soundcheck reopened with the exact saved settings. |
| [TC-06 Add Soundcheck in checkout and clear the test basket](#tc-06-add-soundcheck-in-checkout-and-clear-the-test-basket) | Passed | One GA and one add-on in Review. One-per-GA cap and empty-cart cleanup verified. |
| [TC-07 Save and reopen Group Admission and Daytime Entry](#tc-07-save-and-reopen-group-admission-and-daytime-entry) | Passed | Two new Public tiers, exact limits and cutoffs, both VIP replacements and the one-per-GA upsell. |
| Automation, new-tier checkout, replacement acceptance, payment and admission | Not run | The latest changes were verified in the Dashboard. |
