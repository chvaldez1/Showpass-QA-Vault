---
title: Bandsintown Beta Sidebar Run
date: 2026-12-01
tags:
  - qa/browser-testing
  - qa/test-cases
---

# Bandsintown Beta Sidebar Run

## Scope

The user requested the 12 published Bandsintown cases in the current Beta sidebar Organization, including API checks. New Events, if needed, use `SPT-{ID} {real event name}`. The Organizer Tester owns the Dashboard and Event setup. The Guest Tester owns public and referral checks. Use the requested sidebar tab and the authorized APIs. Showpass Admin is outside scope.

The pinned case IDs are `SPT-6038` through `SPT-6049`. Qase returned 12 saved cases and 46 steps. The four Single parameters bring the requested execution scope to 21 runs. [Published case mapping](<Bandsintown Integration Test Cases.md#Qase publication on December 1, 2026>)

## First phase plan

| Check | Starting state | Action and expected evidence |
| --- | --- | --- |
| Organizer and venue readiness | Existing Beta **Events** tab | Verify the selected Organization and signed-in Dashboard. Read its **Integrations → Marketplace** state and the ordinary Organizer and public venue endpoints. An enabled venue establishes saved enablement only. The activation, conflict and permission cases require their distinct OFF starting states. |
| Public Event control | Same Organization | Reuse the owned public test Event **Pulse Room EDM Night** (`651182`) if the current Organization is `1859` and its current API readback confirms the fixture. Otherwise check only the selected Organization for an equivalent owned test Event. Read its saved performer, publication, visibility and Ticket Type data. |
| Catalogue API | Verified Event and signed-out HTTP request | Read the Bandsintown API with `page_size=1` and follow `next` once. Check ascending Event IDs. Scan with `page_size=1000` through the last page to match just the verified test fixture IDs and their native item, Event URL, performers, and tickets. The public GET can save a shared catalogue snapshot. Check saved membership separately if an authorized read is available. |
| Referral capture HTTP | Verified public, password-free and direct Showpass Event | In independent clean HTTP cookie jars, open the tagged Event page, read the `bit_click_id` cookie attributes, replay the same ID through the public capture endpoint, then repeat with a fresh ID, invalid ID and malformed or repeated query strings. Use synthetic IDs unique to SPT-6041. The tagged landing and valid POST can save test referrals. Label HTTP evidence separately where the Qase case requires browser cookies. |

The first phase does not submit payment, change shared configuration, save an Event, or post Qase results. Leave the signed-in Organizer session intact and return to **Events**. Keep only fixture IDs, matching field values, redacted HTTP proof and test referral timestamps. Assess paid cases and new Event setup after live readiness is established.

## Saved Qase variants

| Case | Runs |
| --- | --- |
| SPT-6038 | Enable after acceptance |
| SPT-6039 | Conflicting rate cards |
| SPT-6040 | Rollout and permission comparisons |
| SPT-6041 | Capture, replay and invalid clicks |
| SPT-6042 | Direct versus referred order |
| SPT-6043 | `ReferralPattern=EventAOnly`, `BothEvents` |
| SPT-6044 | `ReceiverResponse=TemporaryError`, `Rejected` |
| SPT-6045 | Catalogue inclusion and fee before and after snapshot update |
| SPT-6046 | Catalogue paging, correct rows and exclusions |
| SPT-6047 | `EventConfig=Visibility`, `Publication`, `Schedule`, `Performers`, `Format`, `Organization` |
| SPT-6048 | `PerformerConfig=Music`, `Comedy`, `Both` |
| SPT-6049 | Ticket Type inclusion and exclusion |

## Overview

Bandsintown was enabled and left enabled for **1721 Chris Stripe OAuth**. Marketplace showed **Enabled** after reload. The Organizer API returned `bands_in_town_integration_enabled=true`. The user's Beta SQL showed active fee `4261` and newly provisioned rate card `1546248` with a **2.5%** rate, **$0.00** fixed fee and `match_internal_fee=false`, so the Organizer pays the fee on qualifying purchases.

The complete live API response changed from **6 to 10 Events**. Four published **Kpop Concert** dates from 1721 appeared. The recurring parent and a public Music Event with no headliner stayed out. The latest saved list was still snapshot `14`, so the live feed result did not establish that all four dates could incur a fee at checkout. No bugs were confirmed. The returned null inventory on a sold-out Ticket Type is documented below.

The Organizer Tester owned activation and saved Event setup. The Guest Tester owned public API and referral checks. The Release Engineer and independent QA Lead approved the Organizer and API scope, then the exact requested activation. The starting fee counts came from the user's SQL before acceptance.

## Test index

- [TC-01 Marketplace disclosure and activation](#tc-01-marketplace-disclosure-and-activation)
- [TC-02 Catalogue paging and native Event dates](#tc-02-catalogue-paging-and-native-event-dates)
- [TC-03 Saved snapshot for checkout](#tc-03-saved-snapshot-for-checkout)
- [TC-04 Guest referral and checkout readiness](#tc-04-guest-referral-and-checkout-readiness)
- [TC-05 Ticket inventory response](#tc-05-ticket-inventory-response)
- [TC-06 Draft Event exclusion](#tc-06-draft-event-exclusion)

## TC-01 Marketplace disclosure and activation

Start in the **Beta** Organizer Dashboard with **1721 Chris Stripe OAuth** selected. Use **Organization → Integrations → Marketplace**.

1. Open **Enable Bandsintown**, read the fee disclosure, then click **Cancel**. Reopen the dialog, press **Escape**, and reload Marketplace.

   **Expected:** The disclosure says the fee applies to qualifying purchases, all eligible Events are shared, and previously shared Events can still incur fees. Cancel and Escape close the dialog. Reload shows **Enable Bandsintown**.

   **Actual — Passed for visible behavior:** The dialog had the expected disclosure. Both controls dismissed it and **Enable Bandsintown** returned after reload. Organizer API readback before acceptance showed `id=1721`, `is_disabled=false` and participation `false`. Network evidence for zero POSTs after dismissal was unavailable.

2. With approval to leave 1721 enabled, read the starting Bandsintown fee and linked rate card counts in Beta SQL, then click **Accept and enable** once.

   **Expected:** Both starting counts are zero. The control shows **Enabling...** while the request runs. The card changes to **Enabled**.

   **Actual — Passed for starting counts and visible behavior:** The user supplied `bit_fees=0`, `bit_rate_cards=0`. I clicked once. **Enabling...** was disabled, then the card showed **Enabled**. The POST response and network request count were unavailable. I did not attempt a second click.

3. Reload Marketplace. Read the Organizer API and the Beta fee records for 1721.

   **Expected:** **Enabled** persists. The information control says **Please contact the Showpass team to disable this.** The Organizer API returns `true`. One active fee and one purchase rate card exist.

   **Actual — Passed for saved activation and fee provisioning:** The card and information control survived reload. The matching Organizer API field was `true`. User SQL returned fee `4261` active, one rate card `1546248`, `fee_percent=0.02500`, `fee_added=0.00` and `match_internal_fee=false`. Checkout fee amount remains unverified. [Marketplace](https://beta.showpass.com/manage/organization/integrations/) · [Organizer API](https://beta.showpass.com/api/user/venues/1721/?format=json)

## TC-02 Catalogue paging and native Event dates

Use the public API route through the existing Beta sidebar session. A separate request with no cookies was redirected to Cloudflare Access before it reached Showpass. Captured API evidence below is from the signed-in sidebar. The catalogue GET can save a shared snapshot.

1. While 1721 is OFF, open the first page with `page_size=1` and follow `next` once. Then restart with `page_size=1000` and scan to `next=null`.

   **Expected:** The first two pages each contain one `results` row. The second `item_id` is higher and page 2 links back using `previous`. No rows in the complete scan have `venue.id=1721`.

   **Actual — Passed in the sidebar:** Page 1 returned `650903`, then `650904` on page 2. `previous` linked back on page 2. The full scan had 6 ordered rows, `next=null` and zero rows for 1721. [Page 1](https://beta.showpass.com/api/public/events/bands-in-town/?format=json&page=1&page_size=1)

2. Read the public and Organizer API records for the **Kpop Concert** date `641291`. After activation, rerun the full catalogue scan. Compare `item_id`, `starts_on`, `timezone`, `frontend_details_url`, `artists` and `sub_items` for that occurrence.

   **Expected:** An eligible generated date appears with its own native ID, schedule, link, performer and tickets. Parent `641290` stays out. **Freeeeeequency** (`641676`) stays out because its saved Music Event has no headliner.

   **Actual — Passed for these fixtures:** All 10 rows fit on one page and `next=null`. The four 1721 dates appeared once each by ID `641291`, `641292`, `641293`, `648738`. The parent and no-headliner Event were absent. All four rows matched the saved native URL, Event name, start time, timezone and `NMIXX` headliner. Each row had five exported Ticket Type IDs and prices matching its own saved Public tickets. Date `641291` was active, published, Public and password-free. [Full catalogue](https://beta.showpass.com/api/public/events/bands-in-town/?format=json&page=1&page_size=1000) · [Date readback](https://beta.showpass.com/api/venue/1721/events/641291/?format=json) · [Public Event API](https://beta.showpass.com/api/public/events/kpop-concert-2-26-12-25-18-3598/?format=json) · [No-headliner readback](https://beta.showpass.com/api/venue/1721/events/641676/?format=json)

## TC-03 Saved snapshot for checkout

After enabling 1721 and checking the live API, read the latest `integrations_bandsintownsuppliedevent` row in Beta read-only SQL.

1. Compare the four occurrence IDs to `event_ids` using `<@` and the two exclusion IDs with `ANY(event_ids)`.

   **Expected after refresh:** `all_four_dates_in_snapshot=true`, `parent_in_snapshot=false`, `no_headliner_in_snapshot=false`.

   **Actual — Pending refresh:** The user's SQL returned snapshot `14`, created Dec. 1 at **9:21 p.m.** as displayed in SQL, before activation. All three flags were `false`. The first flag answers whether *all four* dates are present. This row cannot establish the four dates as ready for fee testing. The catalogue can record a fresh list on a request when the newest snapshot is more than one hour old. If snapshot `14` remains newest, recheck after **10:22 p.m. on the SQL clock**, and compare the new snapshot ID, time and flags. [Snapshot code](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/integrations/managers.py:15)

```sql
SELECT id, created,
       ARRAY[641291, 641292, 641293, 648738]::bigint[] <@ event_ids AS all_four_dates_in_snapshot,
       641290 = ANY(event_ids) AS parent_in_snapshot,
       641676 = ANY(event_ids) AS no_headliner_in_snapshot
FROM integrations_bandsintownsuppliedevent
ORDER BY created DESC, id DESC
LIMIT 1;
```

## TC-04 Guest referral and checkout readiness

1. Open the public Organization readback and the ordinary public Event API for a test Event in 1721. Check whether the guest checkout setting is on and the Event is a direct public landing.

   **Expected:** The Organization ID matches and `allow_guest_checkout=true`. The public Event is active, published, Public, with no password or third-party ticket redirect.

   **Actual — Passed through the sidebar:** The Organization returned `id=1721` and guest checkout `true`. **Single Day 2** (`648280`) was active, published and Public, with no password or third-party link. It is an attraction child and can serve as a referral capture fixture, subject to a clean guest session. The Cloudflare Access redirect prevented the clean guest HTTP check. No synthetic visit was sent. [Organization API](https://beta.showpass.com/api/public/venues/1721/?format=json) · [Event API](https://beta.showpass.com/api/public/events/single-day-2/?format=json)

2. Before checkout, verify the gateway test mode and approved conversion destination, the exact two Event and Ticket Type fixtures where required, and their saved snapshot membership.

   **Expected:** Test-mode gateway, approved or unconfigured receiver, and required Event IDs all present in the current saved snapshot. Conversion variants also need receipts from the configured test receiver.

   **Actual — Blocked before payment:** The ordinary Organization payment-config endpoint returned a Stripe test-mode browser key for the connected gateway. Only the mode was retained. The saved `PaymentGatewayInfo.test_mode` value and the Beta conversion destination were unavailable through the Organizer surface. Required snapshot and purchase fixtures were incomplete. Fee provisioning was verified in TC-01. Buyer total, Organizer-paid amount, tax, saved invoice lines and conversion delivery remain untested. [Payment config](https://beta.showpass.com/api/public/venues/1721/payment-config/?format=json) · [Stripe checkout key selection](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/financials/payments/gateways/stripe.py:626)

## TC-05 Ticket inventory response

Use Kpop Concert date `641291` in 1721. Check its `sub_items` in the full catalogue and match Ticket Type `1599777` **Sold Out** against the ordinary public and Organizer APIs.

1. Read `inventory_left` in the catalogue and `sold_out` on the two Ticket Type readbacks.

   **Expected for the SPT-6049 fixture:** A sold-out standalone Event with one Public ticket and saved `inventory_left=0` keeps that row with `inventory_left=0`. This recurring date is useful supporting evidence and has five returned Ticket Types.

   **Actual — Inconclusive for the zero-count assertion:** The catalogue returned `inventory_left=null` for all five Ticket Types. The ordinary APIs reported `sold_out=true` for `1599777`. The backend reviewer confirmed the catalogue exports the nullable saved inventory field, and sold-out status is tracked separately. The saved `inventory_left` value for this ticket was unavailable. No inventory defect was confirmed. A qualifying fixture with a verified saved count of zero is needed for the exact assertion. [Catalogue serializer](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/public/serializers/bands_in_town.py:10) · [Organizer ticket readback](https://beta.showpass.com/api/venue/1721/events/ticket-types/1599777/?format=json)

## TC-06 Draft Event exclusion

The Organizer Tester created **SPT-6047 Northern Signal Live** in Beta Organization `1721`. The Release Engineer reviewed the plan and the QA Lead approved the Draft setup and comparison. The existing **Kpop Concert** date `641291` is the live API control for this focused check.

1. From **Build → Events → All events → Create event**, choose **One event**. Save the QA-only Music Event for September 18, 2027, 8–10 p.m. Mountain at **Draft Location**. Under **Basic info → Discovery**, choose the existing **NMIXX** headliner. Under **Tickets**, save one Public and one Hidden Ticket Type, then use **Update sale start times** and save again.

   **Expected:** The Event is a Public, standalone Music Draft in 1721, with the saved headliner and both tickets. Sales start September 17, 2027 at 10 a.m. Mountain and end with the Event.

   **Actual — Passed for setup:** Event `651255` showed **Draft** in the Dashboard and `status=sp_event_draft` in the Organizer API. API readback also returned `is_published=true`, so use the Draft status and catalogue result as the publication evidence for this fixture. The Public **General Admission** (`1631646`) has inventory `20`. The Hidden **Crew Access** (`1631647`) has inventory `10`. Each costs `10.00` and has the verified future sale start and sale end. [Basic info](https://beta.showpass.com/manage/events/spt-6047-northern-signal-live/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/spt-6047-northern-signal-live/ticket-types/) · [Saved Event](https://beta.showpass.com/api/venue/1721/events/651255/?format=json)

2. Request the complete Bandsintown catalogue. Match the positive date `641291`, Draft `651255` and its two Ticket Type IDs across all pages.

   **Expected:** The positive date appears. The Draft and both of its tickets are absent.

   **Actual — Passed in the live API:** There were 10 results and `next=null`. `641291` appeared. `651255`, `1631646` and `1631647` were absent. A test of the published Event's Public versus Hidden Ticket Types has not run. [Full catalogue](https://beta.showpass.com/api/public/events/bands-in-town/?format=json&page=1&page_size=1000)

### Continue from the saved fixture

Beta Organization `1721` has Bandsintown **Enabled**. Start at [SPT-6047 Northern Signal Live](https://beta.showpass.com/manage/events/spt-6047-northern-signal-live/basic-info/), Event `651255` last verified December 1, 2026. It is a Draft with Music, NMIXX, a real future date, and the Public `1631646` and Hidden `1631647` Ticket Types above. The positive date was present and the Draft was excluded in the live API. The next check is the latest saved snapshot. Expect the refreshed snapshot to include `641291` and exclude `651255`. Publication would distribute a synthetic concert through the Beta partner feed and is outside this Draft check. The Organizer Dashboard and read-only SQL are the handoff tools. Continue with the current authorization and Admin restriction.

## Event preparation handoff

The user requested Event setup in Beta Organization `1721`, with test execution left for later. The Organizer Builder, Release Engineer and QA Lead used the two checkout Events for SPT-6042 through SPT-6044 and one of them for the positive Music row in SPT-6046. SPT-6045 has a separate Event because the headliner must start blank. SPT-6049 needs distinct Event IDs for its inventory and sale rules. All new listings are QA-only Drafts. The saved records below were read back from the Organizer API on December 1, 2026.

| Use in Qase | Prepared Draft | Schedule in Mountain time | Saved tickets and settings |
| --- | --- | --- | --- |
| SPT-6042–6044 Event A | [SPT-6042 Northline Sessions](https://beta.showpass.com/manage/events/spt-6042-northline-sessions/basic-info/) · `651256` | Oct 9, 2027, 8–10 p.m. | Music, NMIXX. Public **Northline General Admission** `1631648`, CAD 20.00, inventory 20. Public **Northline VIP** `1631649`, CAD 40.00, inventory 10. |
| SPT-6042–6044 Event B and SPT-6046 Music inclusion | [SPT-6042 Afterglow Assembly](https://beta.showpass.com/manage/events/spt-6042-afterglow-assembly/basic-info/) · `651257` | Oct 10, 2027, 8–10 p.m. | Music, NMIXX. Public **Afterglow General Admission** `1631650`, CAD 30.00, inventory 20. Hidden **Afterglow Crew Access** `1631651`, CAD 10.00, inventory 10. |
| SPT-6045 fee and snapshot timing | [SPT-6045 Signal After Dark](https://beta.showpass.com/manage/events/spt-6045-signal-after-dark/basic-info/) · `651259` | Oct 16, 2027, 8–10 p.m. | Music with **Headliner(s)** blank. **Buy Tickets** shown as selected in Advanced event details. Public **Signal General Admission** `1631652`, CAD 20.00, inventory 20. Use earlier Kpop Concert date `641291` as the lower-ID catalogue control. |
| SPT-6046 and SPT-6048 recurring Comedy | [SPT-6046 Copper Alley Comedy](https://beta.showpass.com/manage/events/spt-6046-copper-alley-comedy/basic-info/) · Parent `651266` | Oct 15 and 17, 2027, 8–10 p.m. | Parent Comedy headliner **Kevin Hart** (`10`), Public **Copper Alley General Admission** `1631667`, CAD 20.00, inventory 20. [Oct 15 date](https://beta.showpass.com/manage/events/spt-6046-copper-alley-comedy-27-10-15-19-2504/basic-info/) `651267` has its own ticket `1631668`, CAD 25.00, inventory 1. [Oct 17 date](https://beta.showpass.com/manage/events/spt-6046-copper-alley-comedy-27-10-17-19-3184/basic-info/) `651268` has ticket `1631669`, CAD 20.00, inventory 20. Both dates are Drafts with no direct comedians. |
| SPT-6046 and SPT-6047 Hidden Event | [SPT-6046 Violet Hour Live](https://beta.showpass.com/manage/events/spt-6046-violet-hour-live/basic-info/) · `651263` | Oct 29, 2027, 8–10 p.m. | **Hidden** Event, Music, NMIXX headliner. Public **Violet General Admission** `1631664`, CAD 20.00, inventory 20. |
| SPT-6046 and SPT-6047 Supporting Artist only | [SPT-6046 Blue Ember Sessions](https://beta.showpass.com/manage/events/spt-6046-blue-ember-sessions/basic-info/) · `651264` | Oct 31, 2027, 8–10 p.m. | Public Music Event with NMIXX saved only as Supporting Artist. Public **Blue Ember General Admission** `1631665`, CAD 20.00, inventory 20. |
| SPT-6047 Draft exclusion | [SPT-6047 Northern Signal Live](https://beta.showpass.com/manage/events/spt-6047-northern-signal-live/basic-info/) · `651255` | Sep 18, 2027, 8–10 p.m. | Music, NMIXX. Public **General Admission** `1631646` and Hidden **Crew Access** `1631647`. Keep this fixture Draft for the exclusion. |
| SPT-6049 Mixed | [SPT-6049 Paper Lantern Sessions](https://beta.showpass.com/manage/events/spt-6049-paper-lantern-sessions/basic-info/) · `651260` | Oct 23, 2027, 8–10 p.m. | Music, NMIXX. Public **Main Floor** `1631654` at CAD 20 and free **Guest List** `1631656`. Public only **Balcony** `1631655` at CAD 30. Public **Late Release** `1631657` at CAD 20 starts Oct 22, 2027 at 8 p.m. Hidden **Crew Pass** `1631658` at CAD 15. Sellers only **Box Office Allocation** `1631659` at CAD 20. Public **Early Release** `1631660` at CAD 20 ended Nov 30, 2026 at 9 p.m. Mountain. |
| SPT-6049 No public tickets | [SPT-6049 Quiet Current Live](https://beta.showpass.com/manage/events/spt-6049-quiet-current-live/basic-info/) · `651261` | Oct 24, 2027, 8–10 p.m. | Music, NMIXX, Event visibility Public. Hidden **Crew Pass** `1631661` and Sellers only **Box Office Allocation** `1631662`. |
| SPT-6049 Sold-out starting fixture | [SPT-6049 Last Seat Sessions](https://beta.showpass.com/manage/events/spt-6049-last-seat-sessions/basic-info/) · `651265` | Oct 28, 2027, 8–10 p.m. | Music, NMIXX. Public **Last Seat General Admission** `1631666`, CAD 20.00, inventory 1. Exhaustion and the saved zero count are still needed. |
| SPT-6049 Sales ended | [SPT-6049 Westline Soundcheck](https://beta.showpass.com/manage/events/spt-6049-westline-soundcheck/basic-info/) · `651262` | Oct 30, 2027, 8–10 p.m. | Music, NMIXX. Public **Last Call Admission** `1631663`, CAD 20.00, inventory 20. Its sale ended Nov 30, 2026 at 9 p.m. Mountain. |

**Next test session.** Start in [Beta Draft Events](https://beta.showpass.com/manage/events/?tab=draft) for Organization `1721` or use a direct link above. For a case that needs a Live Event, publication must be part of that session because eligible Events can appear in the Beta Bandsintown feed. For SPT-6045, keep the headliner blank through the first observation. The checkout Ticket Types above use Electronic ticket. Check the saved waitlist, payment and conversion destination requirements in Qase before continuing to checkout. The new records were prepared and the case steps were **Not run** during this setup session.

**Fixture gaps.** The Oct 15 Comedy date and Last Seat each start with inventory 1. The sold-out cases need actual exhaustion and verified zero remaining stock. Paper Lantern still needs the archived Public Ticket Type. Organizer Tickets exposes Delete and the reviewed workflow could not supply reversible archive evidence. The second Organization's OFF/disabled records and the remaining Event status, schedule, format and performer combinations need separate fixtures. The generated Comedy dates have no direct comedian links and their individual Basic info editors did not expose a comedian picker. Use the existing Kpop Concert dates for the already-verified Music occurrence comparison.

## Beta SQL checks

Each query is read-only. Start with the saved catalogue check.

### Saved catalogue

This checks the list that Showpass uses for checkout fee eligibility. Expect `all_four_dates_in_snapshot = true` and `draft_in_snapshot = false` after a refresh. If the dates are still missing, `can_refresh_now` tells you whether a catalogue request can save a new list. `refresh_after_mountain` shows the cutoff in Edmonton time.

```sql
SELECT id AS snapshot_id,
       (created + INTERVAL '1 hour') AT TIME ZONE 'America/Edmonton'
           AS refresh_after_mountain,
       created < NOW() - INTERVAL '1 hour' AS can_refresh_now,
       ARRAY[641291, 641292, 641293, 648738]::bigint[] <@ event_ids
           AS all_four_dates_in_snapshot,
       651255 = ANY(event_ids) AS draft_in_snapshot
FROM integrations_bandsintownsuppliedevent
ORDER BY created DESC, id DESC
LIMIT 1;
```

### Payment gateway test mode

This reads the saved test-mode setting on Organization `1721`'s configured checkout gateway. Expect `gateway_test_mode = true` for the checkout case.

```sql
SELECT g.test_mode AS gateway_test_mode
FROM venues_venue v
LEFT JOIN financials_paymentgatewayinfo g
    ON g.id = v.cc_sales_payment_gateway_id
WHERE v.id = 1721;
```

### Sold-out Ticket Type inventory

This reads the saved inventory count for the same Ticket Type the catalogue returned as `null`. A saved `NULL` matches the API result. A saved `0` calls for a fresh catalogue comparison.

```sql
SELECT inventory_left
FROM tickets_tickettype
WHERE id = 1599777;
```

## Postconditions and cleanup

Organization `1721` remains enabled at the user's request. The sidebar was left on **Events → Draft**. The catalogue endpoint was read in the earlier execution before and after activation and after creating Draft `651255`. The user supplied read-only SQL evidence for the fee records and snapshot `14`. The preparation session added ten top-level Drafts and two generated Comedy dates, all retained for the next test session. No referral visits, orders, Qase execution records or Jira issues were created. No Showpass Admin surfaces were accessed. Evidence consists of the sidebar's captured accessibility and filtered JSON output, and user-provided SQL rows.

## Results

| Published case and check | Status | Evidence or remaining prerequisite |
| --- | --- | --- |
| [SPT-6038 Activation and fee provisioning](#tc-01-marketplace-disclosure-and-activation) | Partial | Activation, reload, starting counts and saved fee passed. Network POST counts and response are unverified. |
| SPT-6039 Conflicting rate cards | Blocked | Needs an approved OFF Organization with two applicable overlapping cards. The selected Organization had zero cards at the start and is now enabled. |
| [SPT-6040 Permission and rollout](#tc-01-marketplace-disclosure-and-activation) | Partial | Enable control visible in the control session. Restricted and flag-OFF sessions were unavailable. |
| [SPT-6041 Guest referral capture](#tc-04-guest-referral-and-checkout-readiness) | Blocked | Beta access intercepted independent no-cookie requests. Needs a Showpass guest session with authorized Beta access. |
| [SPT-6042 Direct vs referred fee](#tc-04-guest-referral-and-checkout-readiness) | Blocked | Needs test-mode checkout, the two required eligible Events in the saved snapshot, and a known conversion destination. |
| [SPT-6043 Conversion allocation, 2 variants](#tc-04-guest-referral-and-checkout-readiness) | Blocked | Needs the controlled receiver, receipts and test orders. |
| [SPT-6044 Receiver error and retry, 2 variants](#tc-04-guest-referral-and-checkout-readiness) | Blocked | Needs a receiver that can return the two test responses and record delivery attempts. |
| [SPT-6045 Fee before and after catalogue refresh](#tc-03-saved-snapshot-for-checkout) | Blocked | The live API changed while the saved snapshot remained old. Both fee outcomes still need the designated fixture and approved test orders. |
| [SPT-6046 Catalogue paging and rows](#tc-02-catalogue-paging-and-native-event-dates) | Partial | Paging and the 1721 fixture comparison worked. Needs the six designated fixtures and clean API access for full coverage. |
| [SPT-6047 Event rules, 6 variants](#tc-06-draft-event-exclusion) | Partial | Draft, Organization OFF versus ON and no-headliner exclusions verified in the live API. Other configuration comparisons and the expected new snapshot are unverified. |
| [SPT-6048 Recurring performers, 3 variants](#tc-02-catalogue-paging-and-native-event-dates) | Partial | Existing Music dates entered separately and the parent stayed out. The full performer fixture matrix and saved snapshot remain unverified. |
| [SPT-6049 Ticket Types and stock](#tc-05-ticket-inventory-response) | Inconclusive | Checked ticket IDs and prices on one existing date. The target visibility, schedule, archive and sold-out fixtures are still needed. |
