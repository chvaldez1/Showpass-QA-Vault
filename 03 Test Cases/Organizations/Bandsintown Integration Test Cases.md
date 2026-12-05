---
title: Bandsintown Integration Test Cases
date: 2026-11-30
tags:
  - qa/test-cases
---

# Bandsintown Integration Test Cases

**Owner** Organizer Tester. **Supporting tester** Guest Tester for Event links and checkout. **Execution** Full cases are Not run. **Revision** 9.

Bandsintown lists eligible Showpass Events and links fans to Showpass for tickets. The Organizer accepts the costs before sharing starts. On a qualifying purchase, Showpass deducts the fee from the Organizer’s earnings and keeps the buyer’s charge the same.

`bands_in_town_enablement` is a **Django Waffle feature flag**. Its effective value for the employee and selected Organization controls whether the Bandsintown card appears. **Enabled** on the card is a separate, saved Organization setting (`bands_in_town_integration_enabled`).

| What to verify | Cases |
| --- | --- |
| Acceptance, cancellation, saved Organization state and access | TC-1 to TC-3 |
| Public catalogue visibility, native Event and ticket data, and direct link | TC-4 |
| Event configuration, recurring performers and Ticket Type eligibility | TC-10 to TC-12 |
| Valid and invalid click capture, replay and retention | TC-5 |
| One tagged purchase with the Organizer-paid fee and expected buyer total | TC-6 |
| A valid referral starts earning a fee when the saved catalogue adds the Event | TC-9 |
| The receiver gets one signed conversion per referred Event | TC-7 |
| Temporary delivery failure retries, and a rejection stops | TC-8 |

Use the assigned Showpass host and Organization. Replace `<test-host>` with that host. When a case names evidence for a setting outside your access, look for the exact record and value in the run’s notes or attachments. Record the missing value and the blocked check if it isn’t there.

Running the API checks on Beta? Open [[#Beta API and stats checks]] for the links, request body and response filters.

Use the [Bandsintown QA SQL file](bandsintown-qa-queries.sql) for saved snapshot membership, catalogue blockers, the Venue rate card, click capture, and saved order fees. Each read-only query names its inputs and expected output.

## Dashboard → Integrations → Marketplace

### TC-1: Verify first-time Bandsintown enablement

**Title:** Dashboard - Bandsintown - Verify first-time enablement

**Description:** Verify an Organizer can enable Bandsintown for the first time.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

* Use an active test Organization approved to share all eligible Events and stay enabled. Record its Organization ID.
* Sign in with **Manage Integrations** and **Manage Organization Info**.
* Start at **Organization → Integrations → Marketplace**. Bandsintown is off and the card shows **Enable Bandsintown**. The `bands_in_town_enablement` feature flag must be ON for this employee and Organization. If the action is unavailable, record what the card shows and mark **Blocked**.
* Run the **Fee check** for that Organization. Expect **zero fee records and zero linked rate cards**. If you can’t verify the starting state, mark **Blocked** before accepting.

**Fee check**

Run this read-only SQL in the same environment as the Dashboard. Replace `ORGANIZATION_ID` with the test Organization's numeric ID. Expect **no rows before accepting**. After accepting, expect **one row** with both IDs, an active fee and an unarchived card. You can use the run's saved outputs if they match this environment and Organization.

The new card should show `0.02500` (2.5%), `0.00` fixed and `match_internal_fee=false` because the Organizer pays. `ticket_purchase_scope_ok=true` means the card applies across the Organization to tickets paid by card, Affirm or Afterpay on Web, Widget and Mobile.

```sql
SELECT f.venue_id AS organization_id, f.id AS fee_id, f.is_active,
       r.id AS rate_card_id, r.fee_percent, r.fee_added,
       r.match_internal_fee, COALESCE(r.archived, false) AS rate_card_archived,
       (r.item_types = ARRAY['ticket']::varchar[]
        AND r.payment_types @> ARRAY[2, 13, 14]
        AND r.payment_types <@ ARRAY[2, 13, 14]
        AND r.purchase_platforms @> ARRAY['psp_web', 'psp_widget', 'psp_mobile']::varchar[]
        AND r.purchase_platforms <@ ARRAY['psp_web', 'psp_widget', 'psp_mobile']::varchar[]
        AND num_nonnulls(r.event_id, r.ticket_type_id, r.product_id,
                         r.product_attribute_id, r.membership_group_id,
                         r.membership_level_id, r.gift_card_denomination_id,
                         r.module_price_id, r.overrides_id, r.other_payment_type_id,
                         r.minimum_item_price, r.maximum_item_price) = 0
        AND COALESCE(cardinality(r.other_payment_types), 0) = 0
        AND r.has_protection = false) AS ticket_purchase_scope_ok
FROM financials_venueinternalfee f
LEFT JOIN financials_venueinternalfeevalue r
    ON r.venue_internal_fee_id = f.id AND r.venue_id = f.venue_id
WHERE f.venue_id = ORGANIZATION_ID
  AND f.fee_type = 'bands_in_town_fee';
```

**Postconditions:**

* Record the Organization ID and the saved **Enabled** status. Leave sharing on. Use a fresh Organization with sharing off and no Bandsintown fee records for a repeat.

**Tags:** dashboard, organizer

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Developer Tools → Network**, turn on **Preserve log**, clear the log and apply the filter. Click **Enable Bandsintown**. | `bands-in-town/enable` | The dialog says qualifying purchases have an extra fee, all eligible Events will be shared, and stopping sharing requires contacting Showpass. Previously shared Events may still incur fees. |
| Click **Cancel**. Reopen the dialog, press **Escape**, then reload Marketplace. | | Both actions close the dialog. Network shows **zero activation POSTs**. **Enable Bandsintown** is still available after reload. |
| Reopen the dialog and click **Accept and enable** once. If **Enabling...** is still visible, try clicking it while it’s disabled. | `POST /api/user/venues/<Organization ID>/bands-in-town/enable/` | One activation POST for the correct Organization returns **200** with `{"enabled":true}`. The dialog closes and the card says **Enabled**. A click while disabled sends no second POST. If the button finishes too quickly, record the pending check as unobserved. |
| Reload Marketplace. Hover over the info icon beside **Enabled**, or Tab to it. | | The card still says **Enabled**. The icon says **Please contact the Showpass team to disable this.** There’s no option to turn sharing off or choose individual Events. |
| Repeat the **Fee check** for the same Organization. | | One row shows one active fee and one unarchived purchase rate card. The rate is **2.5%**, with **0.00** fixed, and the Organizer pays. Match the saved fields under **Fee check** and record the row. If the records are unavailable, mark the fee check **Blocked**. |

### TC-2: Keep sharing off when two applicable fee rate cards conflict

**Title:** Dashboard - Bandsintown - Keep sharing off when applicable fee rate cards conflict

**Description:** Verify that accepting the disclosure cannot enable Bandsintown for an Organization whose Bandsintown fee has two applicable purchase rate cards.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

**Employee and rollout**

* Use an approved test Organization and an employee with **Manage Integrations** and **Manage Organization Info**.
* **Waffle feature flag** `bands_in_town_enablement` = ON for this employee and Organization. **Enable Bandsintown** must be available in Marketplace.

**Organization and fees**

* **Saved Organization setting** Bandsintown participation = OFF. In **Integrations → Marketplace**, the **Bandsintown** card must offer **Enable Bandsintown**.
* In the saved fee records for the same host and Organization ID, confirm exactly one **Bandsintown Fee** record and that it is active. It must have exactly two distinct, unarchived rate cards. A card is unarchived when `archived` is `false` or `null`. Match both card IDs to the values below. If the fee record, either card or a required value is missing, mark **Blocked** before **Accept and enable**.

| Setting on both rate cards | Required value |
| --- | --- |
| Scope | Entire Organization, with no Event, Ticket Type, price limit, protection or other override |
| Items and sales channels | Tickets only, across Web, Widget and Mobile |
| Payment methods | System card payments, Affirm and Afterpay only, with no custom payment methods |
| Match internal fee (`match_internal_fee`) | OFF |

**Postconditions:**

* Record the Organization, redacted rejection detail and saved OFF state.

**Tags:** dashboard, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Integrations → Marketplace** and click **Enable Bandsintown**. Open the browser’s **Developer Tools → Network** before clicking **Accept and enable** once. Select the matching request and open **Response**. | Filter Network by `bands-in-town/enable`. | The activation POST for the selected Organization returns **400**. Its response says **Bands In Town could not be enabled because multiple applicable fee rate cards are configured.** The dialog stays open and shows **Bandsintown could not be enabled. Please try again.** |
| Click **Cancel** and reload **Marketplace**. | Same Organization. | **Enable Bandsintown** is still available and **Enabled** is absent. |

### TC-3: Gate the Bandsintown activation control by rollout and permission

**Title:** Dashboard - Bandsintown - Gate activation by rollout flag and employee permission

**Description:** Verify that the rollout flag controls whether an Organizer sees Bandsintown in Marketplace and that employees need Manage Organization Info to start activation.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

* Bandsintown participation is OFF for each Organization. In a signed-in manager browser with access to that Organization, open `GET https://<test-host>/api/user/venues/<Organization ID>/`. Verify `id` matches and `bands_in_town_integration_enabled` is `false`.
* Each session has **Manage Integrations** plus the permissions in the table. In Chrome **Developer Tools → Console**, select the Marketplace frame whose URL includes `/dashboard/integrations/embed/`. Use the top frame on legacy **Settings → Integrations**. Run `window.waffle?.flag_is_active('bands_in_town_enablement')`. Match `true` with ON and `false` with OFF below. If the value is `undefined`, record that rollout check **Blocked**.
* Use the same test Organization for the first two sessions. Use it for the third if the rollout is set per employee. If the rollout is set per Organization, use an approved second Organization with saved participation OFF and record both Organization IDs.

| Session | Other employee permissions | Waffle feature flag `bands_in_town_enablement` |
| --- | --- | --- |
| Control | **Manage Organization Info** | ON |
| Restricted | Neither **Manage Organization Info** nor **All Access** | ON |
| Rollout control | **Manage Organization Info** | OFF |

**Postconditions:**

* Leave Bandsintown OFF. Stop before accepting the disclosure.

**Tags:** dashboard, employee-permissions

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In the control session, select the test Organization and open **Integrations → Marketplace**. | Control employee. | The **Bandsintown** card offers **Enable Bandsintown**. |
| In the restricted session, select the same Organization and open **Integrations → Marketplace**. | Restricted employee. | The **Bandsintown** card says **Contact an organization manager to enable Bandsintown.** There is no **Enable Bandsintown** button. |
| In the rollout-control session, select its approved Organization and open **Integrations → Marketplace**. | **Manage Organization Info**, flag OFF. | **Marketplace** loads and the **Bandsintown** card is absent. |

## Dashboard → Finance → Internal fees

### TC-13: Verify the saved Bandsintown rate card in Internal fees

**Title:** Dashboard - Bandsintown - Verify the saved rate card in Internal fees

**Description:** Verify that Finance → Internal fees displays the saved Bandsintown rate for the selected Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

* Use the assigned environment and an authorized Showpass Finance staff account with existing access to the Admin-only **Finance → Internal fees** screen.
* Use a test Organization with Bandsintown enabled and one active Bandsintown Fee with one unarchived rate card for Organization-wide ticket purchases. Before opening Internal fees, check that the run has a saved rate card record verified independently of this screen for the same Organization and environment. It must show the Organization ID, rate card ID, percentage, fixed amount, currency, and that the Organizer pays. If access or this record is missing, mark **Blocked**.

**Postconditions:**

* Record the Organization ID, saved rate card ID, and the values shown or the display error. With the prerequisites met, mark a missing card, display error, or mismatched value **Failed**.

**Tags:** dashboard, internal-rate-card

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Select the test Organization in the Dashboard and open **Finance → Internal fees**. | Organization from the saved record | The selected Organization matches the saved record. The page lists **Bandsintown Fee**. |
| Open **Bandsintown Fee** and select **Grouped View** if available. Compare the Organization-wide ticket purchase rate card with the saved record. | Saved rate card ID, percentage, fixed amount, currency and payer | The card opens and shows the saved percentage and fixed amount in the Organization’s currency. The payer is shown as **Organizer pays** or **Customer Pays** is off. The card ID matches if shown. |
| Refresh the page, confirm the selected Organization, and reopen **Bandsintown Fee**. Select **Grouped View** if available. | Same Organization and saved rate card | The card is still visible. The percentage, fixed amount and payer still match the saved record. |

## Catalogue and public Event links

### TC-4: Export only eligible Events with their own dates, tickets and links

**Title:** Web Public - Bandsintown - Export only eligible Events with their own dates, tickets and links

**Description:** The catalogue is the list Showpass makes available to Bandsintown. Check that it shows the correct performers, tickets and links for eligible Events, including sold-out dates. Hidden Events, Music Events without a headliner, recurring parent records and Events from Organizations with sharing off should be absent.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

**Organizations and test host**

* Use a host approved for catalogue requests. A GET can save a list of eligible Event IDs for fee calculation. Use the hostname from the Music Event’s assigned public Showpass link as the expected hostname for both links.
* In a signed-in employee browser with access to both Organizations, open `GET https://<test-host>/api/user/venues/<Organization ID>/` for each. Match `id` and check `bands_in_town_integration_enabled`. Expect `true` for the participating Organization and `false` for the comparison Organization.

**Events and Ticket Types**

* Use the six Event IDs listed in the run for the rows below. In Dashboard, open each from **Build → Events → All events** with **Manage Events**. Check **Manage → Basic info** for **Headliner(s)**, **Event Date & Time**, and **Discovery → Visibility**.
* In **Manage → Tickets**, edit each Ticket Type to check price, inventory and **Basic info → Visibility**. Check **Override sales times → Sale ends on** if the ticket overrides the schedule. Otherwise compare **Tickets → Event ticket settings → Default End Sale Time** with the Event schedule.
* Verify all five individual Events are upcoming, with a start and end, no Event password and an unexpired ticket sale. In the employee browser, open `GET https://<test-host>/api/venue/<Organization ID>/events/<Event ID>/` for each and match `id` and `status=sp_event_active`. The Public Events show **Live** and `is_published=true`. The Hidden Event shows **Unlisted**. Record each Event ID, URL slug, name, schedule, timezone, Organization, location and performers, plus its Ticket Type IDs, names and base prices.
* For the Comedy parent, verify its own status, publication, visibility, future dates, headliner and eligible Public ticket. If another rule could also exclude the parent, record its absence and mark the recurring-parent comparison **Inconclusive**.
* For the tickets expected in the catalogue, use the run’s saved inventory evidence or read-only SQL in the same environment. Match the Event and Ticket Type IDs and record `inventory_left`, including `null`. Dashboard **Inventory** shows capacity. Replace `TICKET_IDS` with the expected exported Ticket Type IDs separated by commas.

```sql
SELECT id, event_id, inventory_left
FROM tickets_tickettype
WHERE id IN (TICKET_IDS);
```
* In Postman, send `GET https://<test-host>/api/public/events/<Event slug>/` for the Music Event and Comedy date. Use `Accept: application/json`, **No Auth** and no cookie jar. Check `public_inventory_sold_out` against the values below before opening the catalogue.

| Record | Required values |
| --- | --- |
| Music Event | Participating Organization. One standalone **Music** Event with an artist in **Headliner(s)**, one **Public** Ticket Type with stock, one **Hidden** Ticket Type and no automatic redirect. Event response shows `public_inventory_sold_out=false`. |
| Comedy date | Participating Organization. A generated date of the recurring **Comedy** Event below, with no comedian of its own and no automatic redirect. Its start, URL slug, public Ticket Type ID and price differ from the parent’s. Its sale is still open. Event response shows `public_inventory_sold_out=true`. |
| Comedy parent | The recurring series record that generated the Comedy date. It has a named comedian under **Headliner(s)**. Record its separate Event ID. |
| Hidden Event | Participating Organization. A standalone future **Music** Event with a named headliner, **Hidden** Event visibility and one **Public** Ticket Type in stock. |
| Supporting-only Music Event | Participating Organization. A standalone future **Public** Music Event with a named artist in **Supporting Artist(s)**, an empty **Headliner(s)** field and one **Public** Ticket Type in stock. |
| Non-participating Event | The second Organization. A standalone future **Music** Event with a named headliner, **Public** Event visibility and one **Public** Ticket Type in stock. The Organization has saved Bandsintown participation OFF. |

**Postconditions:**

* Record the matched IDs and redacted catalogue responses. Leave the Event fixtures as prepared.

**Tags:** public, events, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In Postman, request one Event per page and follow `next` once. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=1`. Header `Accept` = `application/json`. Turn off the cookie jar and set Authorization to **No Auth**. | Both responses return **200 OK** with `count`, `next`, `previous` and `results`. Each page contains one Event. The second `item_id` is greater than the first, and page 2 links back using `previous`. |
| Restart at page 1 with `page_size=1000`. Follow `next` until it is `null`. | Keep the same host and headers. Collect only the fixture rows. Run this while the catalogue is stable. | The Music Event and Comedy date each appear once. The Comedy parent, Hidden Event, Supporting-only Music Event and Non-participating Event IDs are absent across all pages. If the scan is incomplete or paging changes during the scan, the exclusion result is **Inconclusive**. |
| Compare the Music Event and Comedy date with their saved Event and Ticket Type values. | `item_id` = Event ID, `venue` = Organization, `artists` = performers, `sub_items` = tickets, `frontend_details_url` = Event link. | Both rows match the saved name, start, timezone, status, Organization and location. Music shows its own artist, `sold_out=false` and its public ticket only. Comedy shows `sold_out=true`, the parent’s comedian as `type=person`, and the child’s own ID, date, URL and ticket. Each returned ticket matches the saved ID, name, base price and `inventory_left`, including `null`. If the stored count is unavailable, mark the count check **Blocked**. |
| Check the hostname of both `frontend_details_url` values. Open each link in a signed-out browser if the hostname matches setup. | Music Event and Comedy date links. | Each link opens the expected hostname and Event URL slug and shows the saved Event name and date. If a link points elsewhere, record its URL and stop before opening it. |

### TC-5: Verify guest referral capture and replay

**Title:** Web Public - Bandsintown - Verify guest referral capture and replay

**Description:** Verify that a tagged Event link saves the Bandsintown click and that sending the same click again keeps its original dates. Check how Showpass handles invalid click IDs.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

* Use one published Public Event with no password or automatic redirect on the assigned HTTPS test site. Record its direct Event URL with no query parameters. To find the numeric Event ID, open `https://<test-host>/api/public/events/<event-slug>/` and read `id`.
* Start in a fresh signed-out Chrome session. Record times in UTC with your clock synchronized to the test environment. Replace `RUN` in the test click IDs with an unused value, such as your initials and the UTC date and time with no spaces.
* In Postman, set Authorization to **No Auth** and disable the cookie jar. The POST creates or reuses test referral records.

**Postconditions:**

* Close the guest browser session and clear the test host’s cookies from Postman. Keep only redacted evidence for the synthetic referrals.

**Tags:** public, guest-user, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Record the UTC time and open the tagged Event link. In Chrome DevTools, open **Application → Storage → Cookies** and select the test host. | `<Event URL>?click_id=qa-bit-RUN-a` | The expected Event opens. `bit_click_id` equals `qa-bit-RUN-a` and shows **Secure**, **HttpOnly**, and **SameSite=Lax**. |
| In Postman, set up the request below. Record the UTC time just before sending. Send the first click, wait a few seconds, then send it again. | `POST https://<test-host>/api/public/analytics/referrals/capture/` with `Content-Type: application/json`. In **Body → raw → JSON**, enter `{"source":"bandsintown","click_id":"qa-bit-RUN-a","landing_event_id":EVENT_ID}`. Replace `EVENT_ID` with the numeric Event ID. | Both replies are **200 OK** with identical timestamps. `captured_at` is at or after the UTC time from Step 1 and before the Postman send time. `eligible_until` is 7 days after capture and `retain_until` is 30 days after capture. |
| Change only `click_id` in the Postman body and send once. | `qa-bit-RUN-b` | **200 OK**. `captured_at` is later than for the first click, with its own 7-day eligibility and 30-day retention. |
| Change only `click_id` in the Postman body to a value containing spaces and send once. | `qa bit invalid` | **400 Bad Request** with an error for `click_id`. The response headers contain no `Set-Cookie` for `bit_click_id`. |
| Open each link in a fresh Chrome Incognito session. Close all Incognito windows between links. Check **Application → Storage → Cookies** for the test host each time. | `<Event URL>?click_id=bad%20id` and `<Event URL>?click_id=qa-bit-RUN-a&click_id=qa-bit-RUN-b` | Both links open the same Event. Each session has no `bit_click_id` cookie. |

## Public checkout and saved order

### TC-6: Verify the Organizer absorbs the Bandsintown fee

**Title:** Web Public - Bandsintown - Verify the Organizer absorbs the referral fee

**Description:** Run one tagged Bandsintown checkout per **EventSetup** value. Match the saved click and verify the expected buyer total, Organizer earnings, and Bandsintown fee.

| EventSetup | Event and Ticket Type to use |
| --- | --- |
| SingleDayGeneralAdmission | **One event** scheduled for one day, with one paid General Admission ticket. |
| RecurringDateGeneralAdmission | One catalogue-listed date from **Several dates or showtimes**, with its own Event ID, public link and paid General Admission Ticket Type. A Comedy date that inherits the series headliner is one option. |
| SingleDayAssignedSeat | **One event** scheduled for one day. Select one available seat that can be bought on its own. |
| PricedPresetPackage | A paid **Preset** Package with included tickets priced at zero from other Events, with no percentage allocation. Record the included Event and Ticket Type IDs. Add one Package ticket. |
| PartiallyDiscountedTicket | One paid ticket with a partial discount code. The total stays above zero. |
| FreeTicket | One Public ticket at zero price. Use a zero-total order with zero Organizer earnings and no paid add-ons and saved fee setup that has no Bandsintown rate card matching Free payment. |
| CatalogueListedAttraction | A top-level Attraction with its own paid Public Ticket Type. In the saved catalogue response, match the Attraction’s own `results[].item_id` and `sub_items[].id`. Confirm its tagged page sells that ticket. If the page offers only child Event tickets, mark **Blocked** before checkout. |
| RecurringDateAssignedSeat | One date from **Several dates or showtimes** with its own catalogue ID, seat assignment and Public Ticket Type. Select one available seat that can be bought on its own. |
| SingleDayTicketPassword | **One event** scheduled for one day, with a password on its paid Public Ticket Type. Event-wide protection is off. Under **Buy Tickets**, use **Enter ticket password → Submit**. |
| SingleDayPayWhatYouCan | **One event** scheduled for one day, with **Pay what you can** enabled on its paid Public Ticket Type. Verify the buyer can choose an amount. Record a positive allowed amount different from the suggested price. |
| LockedPriceGeneralAdmission | One paid General Admission Ticket Type with saved `has_price_lock=true`. Record the locked ordinary fee and tax amounts before checkout. |

**Preconditions:**

* **Integrations → Marketplace → Bandsintown** shows **Enabled**. Use the assigned test checkout approved for payment and Bandsintown delivery. Use a fresh signed-out buyer session and a separate Organizer session with **Administer Transactions**.
* Match the selected Event ID in `event_ids` on the latest saved snapshot. For a recurring Event, use the specific date’s own public link and ID. Record the Event ID, Ticket Type name and ID, snapshot ID and a fresh `click_id`.
* For paid setups, match the saved fee base, BIT rate card and fee-tax rate for **Web / System card**. Before checkout, calculate the buyer total from the selected price and ordinary buyer charges. Record the positive BIT fee and tax separately. Calculate Organizer earnings from the selected price and ordinary fees and taxes, then deduct the BIT fee and tax. For a discount or chosen price, use the saved fee calculation settings and the amount for that run. For **FreeTicket**, expect zero buyer total, zero Organizer earnings and zero BIT fee and tax.
* Have the expected amounts and read-only query access before paying. Mark **Blocked** if the required fixture, snapshot or evidence is missing.

**Saved ticket and referral**

Use the numeric invoice `id` from Step 4 in both read-only queries.

```sql
SELECT g.id AS group_id, g.parent_id AS parent_group_id, g.event_id,
       li.id AS invoice_item_id, li.ticket_type_id, li.quantity, li.payment_type,
       r.source, r.landing_event_id, r.referral_id AS click_id
FROM tickets_ticketitemgroup g
JOIN financials_invoiceitem li
    ON li.id = g.invoice_item_id AND li.invoice_id = g.invoice_id
LEFT JOIN analytics_referralvisit r ON r.id = g.winning_referral_visit_id
WHERE g.invoice_id = INVOICE_ID AND g.item_type = 'ticket'
ORDER BY g.id;
```

**Saved fee and tax**

For **LockedPriceGeneralAdmission**, omit the final `AND` condition to also compare the ordinary fee rows with the locked amounts.

```sql
SELECT li.id AS invoice_item_id,
       CASE
           WHEN fee->>'fee_tax_type' = 'bands_in_town_fee_tax' THEN 'BIT tax'
           WHEN fee->>'fee_type' = 'bands_in_town_fee' THEN 'BIT fee'
           ELSE COALESCE(fee->>'fee_tax_type', fee->>'fee_type')
       END AS charge,
       fee->>'fee_value' AS amount,
       fee->>'is_matched' AS is_matched
FROM financials_invoiceitem li
CROSS JOIN LATERAL jsonb_array_elements(li.venue_internal_fees_stat::jsonb) AS f(fee)
WHERE li.invoice_id = INVOICE_ID
  AND (fee->>'fee_type' = 'bands_in_town_fee'
       OR fee->>'fee_tax_type' = 'bands_in_town_fee_tax')
ORDER BY li.id, charge;
```

**Postconditions:**

- Record the Order ID, snapshot ID, saved click and fee amounts. Keep redacted evidence.

**Tags:** public, fees-taxes, api-testing

**Parameters:**

EventSetup: SingleDayGeneralAdmission, RecurringDateGeneralAdmission, SingleDayAssignedSeat, PricedPresetPackage, PartiallyDiscountedTicket, FreeTicket, CatalogueListedAttraction, RecurringDateAssignedSeat, SingleDayTicketPassword, SingleDayPayWhatYouCan, LockedPriceGeneralAdmission

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the tagged link and use **Buy Tickets** or the Attraction’s verified ticket section. Follow the setup in the table and add one ticket. For **Pay what you can**, choose the recorded amount first. For assigned seating, select the recorded seat and click **Continue**, continue through **Add-ons** if shown, and verify the seat in **Review**. Choose **Checkout → Continue as guest**. | `https://<test-host>/<event-slug>/?click_id=<fresh ID>` | Cart shows the recorded Ticket Type and quantity one. The selected seat, Package contents or **Pay what you can** amount matches where applicable. |
| Enter the test contact and click **Continue**. Verify the address in **Confirm your email** and click **Confirm**. For **PartiallyDiscountedTicket**, click **Add discount or gift cards**, enter the code in **Discount**, and click **Apply**. | Expected buyer total for the selected setup. | Checkout shows the expected total. For the partial discount, **Applied discount** appears. Stop before payment if the ticket or total differs. |
| Enter test card details for a paid order. For **FreeTicket**, verify the total is zero. Click **Complete transaction** once. | Verified checkout from Step 2. | **Order confirmed** shows an **Order ID**. Record it. |
| In the Organizer browser, read the order and record its numeric `id`. | `GET https://<test-host>/api/venue/<Organization ID>/financials/invoices/<Order ID>/` | **200** with the correct `transaction_id` and `venue_id`. `final_amount` and `amount_earned` match the expected buyer total and Organizer earnings. |
| Run **Saved ticket and referral** using the numeric `id` from the order API. | Match the recorded Event, Ticket Type and `click_id`. | The selected ticket line has quantity one, `source=bandsintown`, the exact `landing_event_id` and test click. The line saves `payment_type=2` for System card or `5` for FreeTicket. For a Package, match the priced group's ID to the included lines' `parent_group_id` and verify their Event and Ticket Type IDs. The priced line alone saves the winning click. |
| Run **Saved fee and tax** and match its `invoice_item_id` to the selected line. | Expected fee, tax and locked ordinary amounts when applicable. | Across the paid invoice, exactly two BIT rows appear on the selected line. One **BIT fee** and one **BIT tax** match the expected amounts and show `is_matched=false`. Package included lines have no BIT rows. **FreeTicket** has zero BIT rows. Locked ordinary fee amounts match the recorded values. |

## Bandsintown conversion delivery

### TC-7: Verify one purchase message per referred Event

**Title:** Web Public - Bandsintown - Verify one purchase message per referred Event

**Description:** Add tickets from **two different Events** to **one basket** and check out **once** as a guest. Check that Showpass sends one accepted purchase message for each Event opened with a Bandsintown click ID.

| ReferralPattern | Event A link | Event B link | Expected messages |
| --- | --- | --- | --- |
| EventAOnly | Tagged with click A | Plain Event link | A only, reporting 3 tickets |
| BothEvents | Tagged with click A | Tagged with a different click B | A reports 3 tickets and B reports 1. Both have the same Order ID. |

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

**Preconditions:**

**Before buying**

* Open the configured test receiver’s request log. You need the redacted request body, HTTP status, and verification results for authorization and `X-BIT-Signature`. Make sure you can run the read-only SQL below on the same test environment. Mark **Blocked** before buying if either source is unavailable.
* Use one Organization with **Bandsintown Enabled**, guest checkout and a verified test-mode payment gateway. Use its approved test card and contact details. Start in a fresh signed-out browser. Use a separate Organizer session with **Administer Transactions** for the order checks.
* Record the deadlines for ticket issuance and message delivery after **Order confirmed**, and how long the run will check for extra messages after reload.

**Choose two Events**

* Use two future, published **Public** Music Events in the same Organization with one named headliner each under **Manage → Basic info → Headliner(s)**. Both direct links must open **Buy Tickets** without a redirect. Record the Event IDs, links, headliners, local starts and timezones. Both Events must allow tickets in the same cart (`single_event_purchase_only` off or unset).
* A needs **General Admission** and **VIP**. B needs **General Admission**. Record distinct Ticket Type names, IDs and prices. Each ticket is Public, on sale, in stock and admits the buyer. Check **Waitlist** is off and **Electronic ticket** is selected under **Manage → Tickets → Edit ticket type → Delivery & transfers → Ticket Delivery Methods**. If hidden, check `shipping_type` contains `st_print` in `GET /api/venue/<Organization ID>/events/ticket-types/<Ticket Type ID>/` on the test host.
* Use different ticket totals for A and B. Use no discounts, credits, delivery charges, buyer taxes, or other buyer or Organizer fees. For each Event, record its currency and ticket total (price × quantity). For each referred Event, calculate the expected positive BIT fee and any tax using the saved rates. Subtract both from the ticket total to get that Event’s Organizer net.
* Append `?click_id=qa-bit-RUN-a` and `?click_id=qa-bit-RUN-b` as directed by **ReferralPattern**. Replace `RUN` with a fresh value.

**Saved snapshot**

Replace `EVENT_A_ID` and `EVENT_B_ID` with the two numeric Event IDs. Expect `both_events_listed = true`. Record the snapshot ID and time. Mark **Blocked** if the result is empty or false.

```sql
SELECT id, created AT TIME ZONE 'UTC' AS saved_utc,
       ARRAY[EVENT_A_ID, EVENT_B_ID]::bigint[] <@ event_ids AS both_events_listed
FROM integrations_bandsintownsuppliedevent
WHERE created <= statement_timestamp()
ORDER BY created DESC, id DESC
LIMIT 1;
```

**Saved deliveries**

Replace `VENUE_ID` with the Organization ID and `ORDER_ID` with the value from **Order confirmed**. A purchase message can have several ticket lines under the same allocation and delivery ID.

```sql
SELECT a.event_id, a.id AS allocation_id, r.referral_id AS click_id,
       li.id AS invoice_item_id, li.ticket_type_id, g.quantity,
       (r.source = 'bandsintown' AND r.landing_event_id = a.event_id
        AND g.winning_referral_visit_id = r.id AND g.event_id = a.event_id
        AND g.invoice_id = i.id AND li.invoice_id = i.id
        AND li.event_id = a.event_id AND li.ticket_type_id = g.type_id) IS TRUE AS line_matches,
       d.id AS delivery_id, d.attempt_count, d.status, d.next_attempt_at
FROM financials_invoice AS i
JOIN analytics_purchaseattributionallocation AS a ON a.invoice_id = i.id
LEFT JOIN analytics_referralvisit AS r ON r.id = a.referral_visit_id
LEFT JOIN analytics_purchaseattributionallocation_item_groups AS link ON link.allocation_id = a.id
LEFT JOIN tickets_ticketitemgroup AS g ON g.id = link.item_group_id
LEFT JOIN financials_invoiceitem AS li ON li.id = g.invoice_item_id
LEFT JOIN analytics_bandsintownsyncing AS d ON d.allocation_id = a.id
WHERE i.venue_id = VENUE_ID AND i.transaction_id = 'ORDER_ID'
ORDER BY a.event_id, g.id;
```

**Message check**

| In each message | Match against |
| --- | --- |
| `transaction_id`, `event_id`, `click_id` | The Order ID, this Event’s ID as text and this Event’s click ID |
| `tickets_count` | A = 3. B = 1 when tagged. |
| `transaction_amount`, `face_value`, `net_amount` | This Event’s ticket total, the same ticket total, and its Organizer net |
| `currency`, `artist_name`, `event_date`, `event_time` | The order currency and this Event’s headliner, local date and local start time |
| `transaction_timestamp` | Order `created` in UTC to the second |

**Postconditions:**

* Leave the test order saved for review. Record the Order ID, both Event IDs, the receiver’s response codes and the saved conversion IDs. Keep redacted evidence and close the guest session.

**Tags:** public, checkout, api-testing

**Parameters:**

ReferralPattern: EventAOnly, BothEvents

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open A for your **ReferralPattern**. Under **Buy Tickets**, add **2 GA + 1 VIP** and wait for both cart lines. Open B in the same tab and add **1 GA**. Choose **Checkout → Continue as guest**. | On each tagged page, check `bit_click_id` in Chrome **DevTools → Application → Storage → Cookies** for the test host. | Each tagged page saves its assigned click. Checkout shows 2 A GA, 1 A VIP, 1 B GA and the expected combined total. Stop before paying if a click, ticket or total differs. |
| Enter the test contact and click **Continue**. Check the test address in **Confirm your email** and click **Confirm**. Pay with the approved test card and click **Complete transaction** once. | Checked cart from Step 1. | **Order confirmed** displays an **Order ID**. Record it. |
| In the Organizer browser, open the order API. Record its `created` time. Append `tickets/` to the URL and count the issued tickets by `type_name`. Omit ticket codes from evidence. | `GET https://<test-host>/api/venue/<Organization ID>/financials/invoices/<Order ID>/` | The order matches the Order ID. The tickets response reaches **200**, `ready=true`, with 2 A GA, 1 A VIP and 1 B GA. **202** means issuance is pending. Mark issuance unverified if it is still pending at the deadline. |
| Run **Saved deliveries** for the Order ID by the delivery deadline. | Expected Event, click and Ticket Type IDs. | One allocation ID per tagged Event, with its own click and `line_matches=true` on each line. Match A’s GA quantity 2 and VIP quantity 1. Match B’s GA quantity 1 in **BothEvents**. B has zero allocation rows in **EventAOnly**. |
| By the delivery deadline, find the Order ID in the test receiver log and compare each request with **Message check**. | Expected message count for **ReferralPattern**. | Exactly the requests in **ReferralPattern** appear. All fields in **Message check** match, authorization and signature verify, and the receiver returns **2xx** for each. |
| Record the allocation and delivery IDs with **Saved deliveries**. Reload **Order confirmed** once. At the observation deadline, check the receiver log and rerun **Saved deliveries**. | Same Order ID. | The request count stays at 1 for **EventAOnly** or 2 for **BothEvents**. Each tagged Event keeps its one allocation and delivery ID with `attempt_count=1`, `status=success` and no `next_attempt_at`. In **EventAOnly**, B has zero allocations, deliveries and requests. A missing or incorrect result by the deadline is **Failed** with working evidence sources. Unavailable evidence is **Blocked**. |

### TC-8: Retry a temporary delivery error and stop after a rejection

**Title:** Web Public - Bandsintown - Retry a temporary conversion failure and stop after a rejection

**Description:** Buy one ticket through a Bandsintown test link. After **Order confirmed**, check the first delivery failure and what Showpass does next. Run once per **ReceiverResponse**.

| ReceiverResponse | Receiver rule | First saved state | At the observation deadline |
| --- | --- | --- | --- |
| TemporaryError | Return **500**, then **200** | `failure`, `attempt_count=1`, retry due about one minute after the failure is recorded | Two receipts with matching raw-body hashes. `success`, `attempt_count=2`, no next attempt. |
| Rejected | Return **403** on the first attempt | `failure`, `attempt_count=1`, no next attempt | One receipt. `failure`, `attempt_count=1`, no next attempt. |

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

**Checkout setup**

* Use the assigned HTTPS test host. **Integrations → Marketplace → Bandsintown** shows **Enabled**. Confirm guest checkout and match the saved test-mode gateway evidence to the Organization ID. Use a fresh signed-out session, test card and test contact. Keep the Organizer session separate.
* Use one upcoming, standalone, published **Public** Music Event with **Buy Tickets**, no redirect and a named artist in **Manage → Basic info → Discovery → Headliner(s)**. Record its ID and direct URL without query parameters.
* Use one paid **Public** Ticket Type with stock, an open sale and Waitlist OFF. Record its name and ID.
* Verify the Event ID in `event_ids` on the latest saved catalogue snapshot. Record snapshot ID and UTC time. If absent, recheck after a newer snapshot is saved. Record the expected buyer total and evidence of a positive Organizer-paid Bandsintown fee for the selected ticket.

**Receiver and evidence**

* Verify the approved test receiver hostname and that the scheduler and worker are running. Match the rule for a fresh click ID to the **ReceiverResponse** row.
* Have the redacted receipt link or file with click, matched rule, UTC time, Event ID, Order ID, response code, authorization, `X-BIT-Signature` and exact raw-body hash. Have the saved delivery readback keyed to the same Order ID and Event ID.
* Record a first-receipt deadline from **Order confirmed** and a final deadline beyond the first retry opportunity. Allow time for the scheduler and worker. Be ready to capture the first saved failure before it is replaced.
* Mark **Blocked** before paying if a prerequisite or evidence source is missing. During the run, unreadable evidence is **Blocked**. An incorrect result or missing receipt by its deadline with working sources is **Failed**.

**Postconditions:**

* Record the Order ID, Event ID, delivery record ID, timestamps, body hashes and status. If the response rule persists, return its exact rule ID for removal after evidence is saved. Keep secrets out of the evidence.

**Tags:** public, api-testing, edge-case

**Parameters:**

ReceiverResponse: TemporaryError, Rejected

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In the signed-out session, open the tagged Event link. Click **Buy Tickets**, add one of the recorded Ticket Type and click **Checkout → Continue as guest**. Enter the test contact and click **Continue**. In **Confirm your email**, check the address and click **Confirm**. | `<Event URL>?click_id=<test-click>` | Checkout shows the recorded Ticket Type, quantity one and the expected buyer total. Stop before payment if any check differs. |
| If the ticket and total match, pay with the approved test card and click **Complete transaction** once. Record the confirmation time and Order ID. | Selected ticket and expected buyer total | **Order confirmed** shows an Order ID. The purchase succeeds while delivery is handled separately. |
| By the first-receipt deadline, look up the first receipt for the Order ID, Event ID and click ID. Record its UTC time, response code, rule and raw-body hash. | Receiver receipt link or file | The receipt matches the configured rule and first response in the selected row. Authorization and `X-BIT-Signature` both verify. |
| Read the timestamped first failure before a retry can replace it. Record the delivery ID, `status`, `attempt_count` and `next_attempt_at` in UTC when present. | Saved delivery evidence for the same Order ID and Event ID | The values match **First saved state** in the selected row. If the retry replaced that state before it was captured, mark this check **Inconclusive**. |
| At the final observation deadline, check the receiver again and reopen the same saved delivery record. Count the receipts and check their hashes and verification results. | Same delivery ID, Order ID and Event ID | The receipt count and saved state match **At the observation deadline**. For **TemporaryError**, the second response is **200**, authorization and signature both verify and the hash matches the first raw body. For **Rejected**, no second receipt or retry is recorded. |

## Catalogue changes and purchase fees

### TC-9: Charge a newly eligible Event after it enters the saved catalogue

**Title:** Web Public - Bandsintown - Charge a newly eligible Event after it enters the saved catalogue

**Description:** Add a headliner and buy the same referred ticket twice. The public catalogue can show the Event before the saved catalogue used by checkout includes it.

| Saved order result | First order | Second order |
| --- | --- | --- |
| Snapshot at payment | First snapshot omits the Event. | Newer snapshot includes the Event. |
| Winning referral | First click ID on the Event’s ticket line. | Second click ID on the same Event’s ticket line. |
| Bandsintown fee | Zero. | Expected fee and tax, paid by the Organizer. |

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

**Preconditions:**

**Test host and access**

* Use an HTTPS test host approved for catalogue requests that can save a shared snapshot. Start when no snapshot exists or the latest is more than 60 minutes old.
* Match the Organization to the test-mode card gateway and the approved test conversion receiver or unconfigured state. Have a test card and test contact details.
* Use an Organizer session with **Manage Events** and **Administer Transactions**. The Organization allows **Continue as guest** and **Integrations → Marketplace → Bandsintown** shows **Enabled**.
* Have read-only SQL access for the two checks below. If either saved readback is unavailable, mark **Blocked** before checkout.

**Events and amounts**

| Record | Starting state |
| --- | --- |
| Event to test | Approved standalone Event. **Live**, **Public**, and scheduled after the run, with start, end, timezone and no password. In **Build → Events → All events → Manage → Basic info**, check **Discovery → Categories** includes **Music** and **Headliner(s)** is empty. Confirm **Event details → Advanced event details → Purchase button text = Buy Tickets**. Record its ID, direct URL and the artist to add. |
| Control Event | Eligible Event on the same host with a lower numeric ID. It stays eligible through the second saved snapshot. Record its ID. |
| Ticket Type | In **Manage → Tickets**, check a paid **Public** Ticket Type is on sale through the run and has at least two tickets remaining. Event and Ticket Type limits allow one ticket on each of two orders. Record ID, name, price and currency. |

* Use the same ticket, Online card, delivery, contact and ordinary fees in both orders. Use no discounts, credits, payment plans, add-ons or Discovery referrals.
* Record the active rate card’s percent, fixed amount, fee base and tax rate. Before paying, record the expected buyer total, pre-tax Bandsintown fee, fee tax and sum for the listed Event.
* Create two unused `click_id` values and use a different fresh guest browser profile for each order. Keep the Organizer session separate.

**Latest saved snapshot**

Run in read-only SQL with the tested Event’s numeric ID. Record the returned ID, UTC timestamp and membership.

```sql
SELECT id, created, <Event ID> = ANY(event_ids) AS contains_event
FROM integrations_bandsintownsuppliedevent
WHERE created <= statement_timestamp()
ORDER BY created DESC, id DESC
LIMIT 1;
```

**Saved order and ticket line**

In the Organizer browser, open `GET https://<test-host>/api/venue/<Organization ID>/financials/invoices/<Order ID>/`. Use the **Order ID** from **Order confirmed**. Match `transaction_id` and `venue_id`. Put the response’s numeric `id` and the tested Event ID into this read-only SQL query.

```sql
SELECT i.id AS invoice_id, li.id AS invoice_item_id, g.event_id,
       li.ticket_type_id, li.quantity, i.payment_type, i.purchase_source_platform,
       g.winning_referral_visit_id, r.source, r.landing_event_id, r.referral_id,
       i.final_amount, i.amount_earned,
       i.pre_tax_bit_charges AS invoice_fee_before_tax,
       i.bit_charges_tax AS invoice_fee_tax, i.bit_charges AS invoice_fee_total,
       li.pre_tax_bit_charges_stat, li.bit_charges_tax_stat,
       li.bit_charges_stat, li.venue_internal_fees_stat
FROM financials_invoice i
JOIN financials_invoiceitem li ON li.invoice_id = i.id
JOIN tickets_ticketitemgroup g
  ON g.invoice_item_id = li.id AND g.invoice_id = i.id
LEFT JOIN analytics_referralvisit r ON r.id = g.winning_referral_visit_id
WHERE i.id = <numeric invoice ID> AND g.event_id = <Event ID>;
```

For each order, expect one row for the selected Ticket Type, `quantity=1`, `payment_type=2` and `purchase_source_platform=psp_web`. The winner must have `source=bandsintown`, the tested `landing_event_id` and that order’s click ID. A missing or wrong winner is referral **Failed** and fee comparison **Inconclusive**.

**Postconditions:**

* Leave the headliner saved on the approved test Event and keep both orders for comparison. Record the snapshot IDs and UTC capture times, public API `item_id`, both Order IDs and both fee results. Close the guest sessions.

**Tags:** public, fees-taxes, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Read the latest snapshot. In Postman, request page 1 and immediately read the snapshot again. Follow `next` until it is null. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=1000`. Use `Accept: application/json`, no authorization or cookies. | **200** on every page. The lower-ID control appears and the tested Event is absent. Record the new snapshot ID and UTC time. It was saved during the page 1 request and has `contains_event=false`. If another pull saved it, mark this request’s write **Inconclusive**. |
| Add the artist in **Manage → Basic info → Discovery → Music → Headliner(s)**. Click **Save changes** and reopen **Basic info**. Run the full catalogue scan again and read the latest snapshot. | Run the scan within 60 minutes of the first saved snapshot. Find the Event by native `item_id`. | The saved headliner appears. The catalogue returns one matching row with the headliner, direct link and ticket. The first snapshot still has `contains_event=false`. If its ID changed, mark the timing comparison **Inconclusive**. |
| Open the first tagged link in the first guest profile. Click **Buy Tickets**, add one of the recorded Ticket Type and choose **Checkout → Continue as guest**. Enter the test contact and click **Continue**. In **Confirm your email**, check the address and click **Confirm**. | `<Event URL>?click_id=<first unused click ID>` | The prepared Ticket Type, quantity and buyer total match. Stop before payment if anything differs. |
| Read the snapshot before paying. If it is still the first snapshot with `contains_event=false`, pay with the test card and click **Complete transaction** once. Read the snapshot again. | Missing snapshot means **Blocked**. A different ID or `contains_event=true` before payment means stop and mark **Inconclusive**. | **Order confirmed** shows an **Order ID**. The first snapshot still omits the Event. If the snapshot changed during payment, mark the timing comparison **Inconclusive**. |
| Run the **Saved order and ticket line** check for the first order. | First **Order ID** and first test click. | The first click wins. Pre-tax fee, tax and total are zero or unset on the invoice and line. The line has no Bandsintown fee or fee-tax rows. Record the buyer total and Organizer earnings. |
| Once the first snapshot is more than 60 minutes old, read the latest snapshot, request only page 1 and immediately read the snapshot again. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=1` | **200** with one lower-ID Event and a `next` link. If the first snapshot was still latest before the request, a newer snapshot now has `contains_event=true`. A competing pull makes this one-page proof **Inconclusive**. Record the latest qualifying snapshot ID. |
| Repeat Step 3 in the second guest profile using the second tagged link. Read the latest snapshot before payment. | `<Event URL>?click_id=<second unused click ID>`. Use the same ticket, contact, delivery and price. | The same ticket, quantity and buyer total match. The snapshot matches the recorded newer ID and has `contains_event=true`. If the snapshot is missing, different, or omits the Event, mark **Blocked** before paying. |
| Pay with the same test card and click **Complete transaction** once. After **Order confirmed**, read the latest snapshot again. | Second guest profile. | A different **Order ID** appears. The recorded newer snapshot still contains the Event. If the ID changed during payment, mark the timing comparison **Inconclusive**. |
| Run the **Saved order and ticket line** check for both orders and compare their saved amounts. | Both **Order IDs** and their clicks. | The second click wins on order 2. Its invoice and line have the expected pre-tax fee, tax and total. Its line has one `fee_type=bands_in_town_fee` with `is_matched=false`, plus a `fee_tax_type=bands_in_town_fee_tax` row when tax applies. Buyer totals match. Organizer earnings drop by fee plus tax on order 2. Order 1 keeps zero fee and its original earnings. |

## Event configuration and catalogue membership

### TC-10: Include or exclude an Event based on its saved configuration

**Title:** Web Public - Bandsintown - Apply Event eligibility rules to the catalogue and saved snapshot

**Description:** Run once per **EventConfig**. Scan the public catalogue and check the new saved snapshot for an eligible control Event and the Event IDs in the selected group. The control proves the catalogue can return an eligible Event. Verify the saved settings on each fixture before comparing its result.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

| EventConfig | Fixture variation from the eligible control | Expect in live API and new snapshot |
| --- | --- | --- |
| Visibility | **Public only** Event. Saved `visibility=4`. | Yes |
| Visibility | **Hidden** Event. Saved `visibility=2`. | No |
| Visibility | **Sellers only** Event. Saved `visibility=3`. | No |
| Visibility | Password protection enabled. Saved `is_password_protected=true`. Keep the public ticket. | No |
| Publication | Future **Draft** Event. Saved `status=sp_event_draft`. | No |
| Publication | Archived Event. The prepared fixture has `gen_visibility=gen_visibility_archived`. | No |
| Publication | A **Postponed** Event saved through the normal workflow. Verify `status=sp_event_postponed` and `date_time_to_be_determined=true`. | No |
| Publication | Future **Rescheduled** Event. Saved `status=sp_event_rescheduled` and actual future dates. | Yes |
| Publication | **Cancelled**, **Refunded**, **Refund in progress**, or **Template** record with otherwise eligible dates and tickets where the workflow permits them. Verify the saved `status` is `sp_event_cancelled`, `sp_event_refunded`, `sp_event_refund_in_progress`, or `sp_event_template` respectively, one fixture per status. | No for each |
| Schedule | **Date & time TBD** Event, saved `date_time_to_be_determined=true`. | No |
| Schedule | **Time TBD** Event, saved `time_to_be_determined=true`. | No |
| Schedule | The Event has started and has a future end. Its ticket sale is still open. | No |
| Schedule | The Event has ended. | No |
| Performers | **Music** plus **Arts & Theatres**, with a named artist in **Headliner(s)**. | Yes |
| Performers | **Arts & Theatres** only. Use a saved fixture that retains a named Artist headliner to isolate the category check. | No |
| Performers | **Music** with no named Artist headliner. A Supporting Artist or Comedian headliner alone is insufficient. | No |
| Performers | **Comedy** with a named Comedian headliner and no Artist links. | Yes |
| Performers | **Comedy** with no named Comedian headliner. A Supporting Comedian or Artist headliner alone is insufficient. | No |
| Format | **Basic info → Event details → This is an online-only event** ON. Keep a qualifying Ticket Type. | Yes |
| Format | **Third-party ticket page URL** set. Keep `no_ticket_types=false` and a qualifying Ticket Type. | Yes. The API still returns the native Showpass Event URL. |
| Format | Event with **Tickets not required** ON and `no_ticket_types=true`. Use a prepared fixture that still has a qualifying Ticket Type for the independent flag check. | No. If the workflow removed all tickets, record the combined exclusion and mark the independent flag check **Blocked**. |
| Format | Prepared attraction child with `is_attraction_child=true`. Its other settings permit inclusion. | No |
| Format | Prepared internal Event with `visibility=5`. | No |
| Organization | Otherwise eligible Event belongs to an active Organization with `bands_in_town_integration_enabled=false`. | No |
| Organization | Otherwise eligible Event belongs to a disabled Organization with `is_disabled=true` and saved Bandsintown participation ON. | No |

**Preconditions:**

* Use a host approved for catalogue requests that can save a shared snapshot. At the start, confirm the latest snapshot is more than one hour old or there is no snapshot. Use a read-only SQL session for that host. Record the Event IDs for the control and for each applicable row of your parameter.
* The control is a standalone **Live**, **Public**, upcoming **Music** Event with a named artist in **Headliner(s)**, known start and end, timezone, an active Organization with Bandsintown **Enabled**, and one published **Public** Ticket Type whose sale is open. It has no password and uses Showpass tickets. Match the control and variation setup before the scan.
* In the employee browser with **Manage Events**, open the Event in **Build → Events → All events → Manage → Basic info**. Read **Discovery → Visibility**, **Categories**, **Headliner(s)**, and **Event Date & Time**. In **Manage → Tickets**, read the saved Ticket Type and sale end. For saved Event fields, open `GET https://<test-host>/api/venue/<Organization ID>/events/<Event ID>/` and match `id` before reading its values. For Bandsintown participation, match the `id` and `bands_in_town_integration_enabled` in `GET https://<test-host>/api/user/venues/<Organization ID>/`.
* For the password fixture, read **Manage → Advanced options → Password protection** and confirm an active Event-wide rule. Record the saved `is_password_protected` value. Keep password values out of the evidence. For TBD fixtures, open **Advanced** under **Basic info → Event Date & Time** and check **Display date and time as “To Be Determined”** or **Display time as “To Be Determined”**. For format fixtures, check **Manage → Advanced options → Third-party ticket page** or **Manage → Tickets → Tickets not required**, as applicable.
* Use the Dashboard for visibility, password protection, Draft, TBD, schedule, performers in the selected category, online-only and third-party ticketing. For the third-party ticket fixture, record the native Showpass URL and the redirect destination. Use the supported **Postpone** workflow where available and record the resulting TBD values.
* Use prepared records for Archived, Rescheduled, Cancelled, Refunded, Refund in progress, Template, Internal, the attraction child, the disabled Organization, and Tickets not required with an otherwise qualifying ticket. Also use prepared records for performer links the selected categories cannot save, such as an Arts-only Event retaining a Music headliner. Use an approved active OFF Organization for the participation control.
* Match each prepared record by Event ID and verify the changed fields and other eligibility settings in the run’s saved evidence. Record status, visibility, `is_published` and TBD flags together for lifecycle rows. If the workflow changes several eligibility fields, record the combined result. Mark a row **Blocked** if a required record or saved setting is missing.

**Snapshot readback**

In read-only SQL, replace `<IDs>` with the control and fixture Event IDs separated by commas. Run the query before page 1, immediately after page 1, and after the scan. Record the page 1 request start and end times in UTC. Compare membership using the post-page-1 snapshot ID if it is new and still latest.

```sql
SELECT snapshot.id, snapshot.created, fixture.event_id,
       fixture.event_id = ANY(snapshot.event_ids) AS in_latest_snapshot
FROM (
    SELECT id, created, event_ids
    FROM integrations_bandsintownsuppliedevent
    WHERE created <= statement_timestamp()
    ORDER BY created DESC, id DESC
    LIMIT 1
) AS snapshot
CROSS JOIN unnest(ARRAY[<IDs>]::bigint[]) AS fixture(event_id)
ORDER BY fixture.event_id;
```

**Postconditions:**

* Save the fixture IDs, API page evidence and the snapshot ID, UTC time and membership results. Leave the approved records as prepared.

**Tags:** public, events, api-testing

**Parameters:**

EventConfig: Visibility, Publication, Schedule, Performers, Format, Organization

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Record the latest snapshot ID and UTC time, or record that none exists. In Postman, request page 1, read the latest snapshot ID and time again, then follow `next` to `null`. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=1000`, `Accept: application/json`, No Auth, cookie jar off. | Each page returns **200**. The snapshot read immediately after page 1 shows a new ID from that interval. If the ID stays the same or advances again, mark snapshot membership **Inconclusive** and keep the live results. If another pull may have saved it, mark proof that this request saved it **Inconclusive**. |
| Match the control and fixture IDs against `results[].item_id` across all pages. | Exact IDs and the expected results for the selected **EventConfig**. | The control and each **Yes** fixture appear once. Each **No** fixture is absent. For the third-party ticket fixture, `frontend_details_url` matches the saved native host and slug. If the verified eligible control is missing from a stable, complete scan, record the positive check **Failed** and dependent exclusions **Inconclusive**. If the scan itself is incomplete or unstable, mark the comparison **Inconclusive**. |
| Match the same IDs in the snapshot query and verify the snapshot ID matches the one read after the first page. | The new snapshot ID and its UTC creation time. | The control is `true`. Each **Yes** fixture is `true` and each **No** fixture is `false`. If the snapshot changed or a fixture crosses its scheduled start or sale end during the scan, mark the affected check **Inconclusive**. |

### TC-11: Use the right performers for each recurring Event date

**Title:** Web Public - Bandsintown - Use the correct native occurrence and performers for recurring Events

**Description:** Run once per **PerformerConfig**. Give the recurring parent and each generated date its own record ID. In the public catalogue, check that a date uses direct performer links when they exist, inherits the applicable performer family when it has no direct links in that family, and supplies its own Event and Ticket Type. Check the native date IDs in the new saved snapshot.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

| PerformerConfig | Parent fixture | Child fixture | Expected result |
| --- | --- | --- | --- |
| Music | **Music**, one named Artist headliner. | No direct Artist links. | Child appears with the parent Artist. |
| Music | Same parent. | One different direct named Artist headliner and one direct Supporting Artist. | Child appears with both its Artists. Parent Artist is absent from the child row. |
| Music | Same parent. | One direct Supporting Artist and no direct Artist headliner. | Child is absent. |
| Music | Same parent, with its own eligible public ticket. | No direct Artist links. The child has only a Hidden Ticket Type with an unexpired sale. | Child is absent. The parent’s public ticket does not qualify the child. |
| Comedy | **Comedy**, one named Comedian headliner. | No direct Comedian links. | Child appears with the parent Comedian as `type=person`. |
| Comedy | Same parent. | One different direct named Comedian headliner. | Child appears with its own Comedian as `type=person`. Parent Comedian is absent from the child row. |
| Comedy | Same parent. | One direct Supporting Comedian and no direct Comedian headliner. | Child is absent. |
| Both | **Music** and **Comedy**, one named Artist headliner and one named Comedian headliner. | Direct Supporting Artist only, with no direct Comedian links. | Child appears with the local Supporting Artist and the inherited Comedian as `type=person`. The parent Artist is absent. |
| Both | Same parent. | Direct Supporting Comedian only, with no direct Artist links. | Child appears with the local Supporting Comedian as `type=person` and the inherited Artist. The parent Comedian is absent. |
| Both | Same parent. | Direct Supporting Artist and direct Supporting Comedian, with neither direct headliner. | Child is absent. |

**Preconditions:**

* Use a host approved for catalogue requests that can save a shared snapshot. Start when the latest snapshot is more than one hour old or there is no snapshot. Use a read-only SQL session and an employee browser with **Manage Events** and **Manage Integrations** for the active Organization. Confirm **Integrations → Marketplace → Bandsintown** shows **Enabled**.
* Use a prepared recurring parent and distinct generated dates for the selected group in the same Organization. The parent has `is_recurring=true` and no parent ID. Check the parent’s own Active/Public/published state, future dates and timezone, headliner and eligible Public Ticket Type. If another rule also excludes the parent, mark the separate parent rule **Inconclusive**.
* On every date confirm `is_recurring=true`, its own `id`, `parent_event` matching the parent ID and `categories` matching the group. Each date is Active (`status=sp_event_active`), published (`is_published=true`), **Public** and upcoming with dates and timezone. It has no password or TBD settings and `no_ticket_types=false`. Each date has one published **Public** Ticket Type with an open sale. For the **Music** Hidden-ticket fixture, verify its only Ticket Type is Hidden and the parent’s separate Public ticket still qualifies. Record the first expected included date as the control and each date’s start, slug and Ticket Type ID.
* Read the parent and each date using `GET https://<test-host>/api/venue/<Organization ID>/events/<Event ID>/` in the employee browser. Check `id`, `parent_event`, `categories`, `event_artists` and `event_comedians` on that record. Record each direct performer’s ID, name, type and role from the run’s saved evidence. The child’s **Basic info** does not expose direct performer overrides. Use prepared child records and mark any unverified fixture **Blocked**.

**Snapshot readback**

In read-only SQL, replace `<Event ID>` with the numeric parent ID or each child ID. Read the latest snapshot before page 1, immediately after page 1, and after the scan. Record the page 1 request start and end times in UTC. Compare membership using the post-page-1 snapshot ID if it is new and still latest.

```sql
SELECT id, created, <Event ID> = ANY(event_ids) AS in_latest_snapshot
FROM integrations_bandsintownsuppliedevent
WHERE created <= statement_timestamp()
ORDER BY created DESC, id DESC
LIMIT 1;
```

**Postconditions:**

* Save the parent and child IDs, the API results and the new snapshot ID, UTC time and membership for each requested ID.

**Tags:** public, events, api-testing

**Parameters:**

PerformerConfig: Music, Comedy, Both

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In read-only SQL, record the latest snapshot ID and UTC time, or record that none exists. In Postman, request page 1 with No Auth and the cookie jar off. Read the latest ID and time again, then follow `next` to `null`. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=1000`, `Accept: application/json`. | Each page returns **200**. A new snapshot ID from the first request interval is the one to compare. If the ID stays the same or advances again, mark membership **Inconclusive** and keep the live results. If the verified eligible control is missing from a stable, complete scan, record the positive check **Failed**. If the control is missing or the scan is incomplete or unstable, dependent absence checks are **Inconclusive**. |
| For each included date, match `item_id`, `starts_on`, `timezone`, `frontend_details_url`, `artists` and `sub_items[].id` to its saved setup. Search for the parent and excluded date IDs on all pages. | Parent and date IDs, performer IDs, types and names, and the child Ticket Type ID for the chosen **PerformerConfig**. | Each included date appears once with its own native Event ID, date, timezone, URL and ticket. Its `artists` entries match the direct or inherited performers named in the expected result. The parent and excluded dates are absent. |
| In SQL, read the latest snapshot for the parent and each child and compare the ID to the one read after the first page. | Exact Event IDs and the new snapshot ID and UTC time. | The same new snapshot has `false` for the parent and excluded dates and `true` for included dates. If a new stable snapshot is unavailable, mark the snapshot check **Inconclusive**. |

### TC-12: Include eligible Ticket Types and omit Events with none

**Title:** Web Public - Bandsintown - Export eligible Ticket Types and exclude Events without one

**Description:** Compare each Event’s individual Ticket Type IDs in `sub_items` with their saved eligibility. Check that one eligible ticket keeps an Event in the catalogue, and that an Event with no eligible Ticket Type is absent from the catalogue and the new saved snapshot.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

**Preconditions:**

* Use a host approved for catalogue requests that can save a shared snapshot. Start when the latest snapshot is more than one hour old or there is no snapshot. Use a read-only SQL session and an employee session with **Manage Events** and **Manage Integrations** for the test Organization.
* Use the four standalone **Live**, **Public**, upcoming Music Events below in the same active Organization. It shows **Enabled** in **Integrations → Marketplace → Bandsintown**. Each Event has a named Artist headliner, a future start and end, timezone, no Event password and **Tickets not required** OFF. Record the Event IDs and the Ticket Type IDs in each row.
* In **Build → Events → All events → Manage → Tickets**, click **Edit ticket type** for each configurable ticket. In **Basic info**, read **Visibility** and **Override sales times → Sale starts on / Sale ends on**. When sale end is blank and inherits the Event’s setting, read **Tickets → Event ticket settings → Default End Sale Time**. For an already-ended ticket, verify both saved times are past and the start precedes the end. For a future-sale ticket, verify both are future and the start precedes the end. Read the host’s current UTC time in the read-only SQL tool with `SELECT clock_timestamp() AT TIME ZONE 'UTC';`.
* Use `GET https://<test-host>/api/venue/<Organization ID>/events/<Event ID>/` in the employee browser to match the native Event and the tickets in `tickettype_set` by ID. Record the saved visibility, base price and sale dates. Use the approved saved fixture evidence or the SQL below to verify `inventory_left` and the archived ticket by Ticket Type ID and Event ID.
* The archived Public ticket must still exist, with `visibility=1`, `gen_visibility=gen_visibility_archived` and a sale end after the scan. Organizer **Delete** can remove the record. If the archived record or saved fields are unavailable, mark the archive check **Blocked**.
* The **Sold out** fixture needs exhausted public inventory. In Postman with No Auth and cookies off, open `GET https://<test-host>/api/public/events/<Event slug>/`. Match `id` and `public_inventory_sold_out=true`. The numeric-zero check needs saved `inventory_left=0` on its ticket. A sold-out flag can coexist with a saved `null`. If the count is `null` or unavailable, run the sold-out inclusion check and mark the numeric-zero assertion **Blocked**.

**Saved Ticket Type check**

In read-only SQL for the same host, replace `TICKET_IDS` with the included and archived Ticket Type IDs separated by commas. Match each result back to its Event. Record the stored inventory count, including `null`, and the archive evidence.

```sql
SELECT id, event_id, visibility, gen_visibility, sale_ends_on, inventory_left
FROM tickets_tickettype
WHERE id IN (TICKET_IDS);
```

| Event fixture | Saved Ticket Types | Expected catalogue result |
| --- | --- | --- |
| Mixed | Distinct published **Public** paid, **Public only** paid, **Public** free, and **Public** future-sale tickets with unexpired sale ends. Also include a published **Hidden** ticket, a published **Sellers only** ticket and an archived **Public** ticket, all with unexpired sale ends. Include a published **Public** ticket whose sale has ended. Keep one open ticket with inventory. | Event appears once. `sub_items` contains exactly the four eligible ticket IDs. Each has the saved ID, name, base price, and remaining inventory. The free ticket has price `0.00`. The future-sale ticket is listed before its sale starts. |
| Sold out | Only a published **Public** Ticket Type, with `inventory_left=0` and an unexpired sale end. The ordinary public Event detail shows `public_inventory_sold_out=true`. | Event appears once, `sold_out=true`, and `sub_items` includes the sold-out ticket with zero remaining inventory. |
| No public tickets | Only published **Hidden** and **Sellers only** Ticket Types with unexpired sale ends. | Event is absent. |
| Sales ended | Only published **Public** Ticket Types. Their sale ends are all in the past. The Event still starts in the future. | Event is absent. |

**Snapshot readback**

In read-only SQL, replace `<Event ID>` with each fixture’s numeric ID. Read the latest snapshot before page 1, immediately after page 1, and after the scan. Record the page 1 request start and end times in UTC. Compare membership using the post-page-1 snapshot ID if it is new and still latest.

```sql
SELECT id, created, <Event ID> = ANY(event_ids) AS in_latest_snapshot
FROM integrations_bandsintownsuppliedevent
WHERE created <= statement_timestamp()
ORDER BY created DESC, id DESC
LIMIT 1;
```

**Postconditions:**

* Record the catalogue rows and `sub_items` IDs, absent Event IDs, and the new snapshot ID, UTC time and membership for each fixture. Leave the approved records as prepared.

**Tags:** public, events, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In SQL, record the latest snapshot ID and UTC time, or record that none exists. In Postman, request page 1 with No Auth and the cookie jar off. Read the latest ID and time again, then follow `next` to `null`. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=1000`, `Accept: application/json`. | Each page returns **200**. **Mixed** and **Sold out** appear once each. The two Events without eligible tickets are absent. Record a verified eligible Event missing from a stable, complete scan as **Failed**. If either positive Event is missing or the scan is incomplete or unstable, mark dependent absence checks **Inconclusive**. If the snapshot ID stays the same or advances again, mark snapshot membership **Inconclusive** and keep the live results. |
| Match the included Events’ `sub_items` to the saved Ticket Type IDs and counts. Read `sold_out` on the **Sold out** Event. Recheck host UTC against the future-sale ticket’s saved start. | Exact IDs, base prices, stored `inventory_left` and sale times from setup. | Only the listed eligible tickets appear. Compare inventory to the recorded stored value. The **Sold out** Event has `sold_out=true` and keeps its ticket row. A fixture with saved `inventory_left=0` exports `0`. The future-sale ticket still has not reached its start. If it started during the scan, mark the before-sale assertion **Inconclusive**. |
| Run the snapshot query for all four Events. Match the results to their catalogue rows and verify the snapshot ID matches the one read after the first page. | Exact Event IDs and the new snapshot ID and UTC time. | The same new snapshot has `true` for **Mixed** and **Sold out** and `false` for **No public tickets** and **Sales ended**. If a new stable snapshot is unavailable or a sale ended during the scan, mark the affected comparison **Inconclusive**. |

## How to check the rollout and permissions

- To check the flag, open Marketplace and wait for it to load. In **Developer Tools → Console**, select the frame with `/dashboard/integrations/embed/` in its URL. On legacy **Settings → Integrations**, use the top frame. Run `window.waffle?.flag_is_active('bands_in_town_enablement')`. `true` means ON and `false` means OFF. If it returns `undefined` in the correct frame, record the missing flag value against the Organization ID and employee session. [Feature flag name](../../../web-app/apps/core/flags.py#L20) · [Dashboard flag check](../../../web-app/apps/main/static/src/dashboard/integrations/controllers/IntegrationsController.js#L158)
- The person setting up employee access can find the employee’s assigned role under **Organization → Team → Employees** and check the role under **Team → Permissions**. Marketplace access and permission to enable Bandsintown are separate employee permissions. [Team navigation](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/organization-routes.ts#L135)

## How to verify activation and the rate card

- To verify saved participation, reload **Integrations → Marketplace** for the same Organization. **Enabled** on the **Bandsintown** card is the TC-1 readback. Activation creates or reuses an applicable rate card before it saves **Enabled**. [Activation service](../../../web-app/apps/venues/services/bands_in_town/feature_enablement.py#L88)
- Match the saved fee evidence to the Organization ID. It needs the active **Bandsintown Fee** ID, linked purchase rate card ID, percentage, fixed amount and currency. The saved records verify provisioning. **Finance → Internal fees** is Admin-only and the newer editor lacks a Bandsintown fee view. Rate card visibility has a [[#Dashboard follow-up coverage check|separate coverage check]]. TC-6 reads the actual fee from the saved order line. [Finance navigation](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/financials/constants/financials-config.ts#L179) · [Rate editor configuration](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/internal-fees/application/config.ts#L6)

## Beta sidebar check on November 30, 2026

**TC-01 · Saved participation after reload.** Start at **Integrations → Marketplace** in the signed-in Beta Organizer Dashboard for Organization `1859`. The deployed build is unverified. Release Engineer and QA Lead approved the read-only check.

1. Read the sidebar and Bandsintown card. **Expected:** **Marketplace** is visible and the card shows **Enabled** after the user’s activation. **Actual:** **Marketplace** was visible and the card showed **Enabled**.
2. Reload once and verify the same Organization. **Expected:** **Enabled** persists. **Actual:** Organization `1859` still showed **Enabled** and “Bandsintown is enabled for your organization.” Evidence was captured from the browser accessibility tree. No saved data changed during this check.

| Check | Status | Observed result |
| --- | --- | --- |
| TC-01 · Saved participation after reload | Passed | **Enabled** persisted for Organization `1859`. The full activation case and fee verification were not run. |

## Beta purchase check on December 1, 2026

The tester’s Beta SQL result showed a $10 post-discount subtotal for an Organization `1859` web ticket on invoice item `1453137`. Saved referral visit `3` matched the purchased Event `651244` and was still eligible at 6:36 p.m. Snapshot `12`, saved at 5:56 p.m., omitted Event `651244`. Both the basket and invoice line had a $0.00 Bandsintown fee. Times are as displayed in the tester’s SQL output.

The zero fee is consistent with the saved catalogue check that runs before rate selection. The SQL used invoice creation time to approximate checkout pricing time. This purchase exercised the zero-fee path for an Event absent from the saved list. [Fee eligibility](../../../web-app/apps/analytics/services/referrals/attribution.py#L17) · [Snapshot timing](../../../web-app/apps/integrations/managers.py#L15)

The tester’s follow-up showed that Izna was created at 5:55 p.m. and updated at 5:56 p.m. The current Event record is Music, Public and published. Snapshot `12` was still the newest saved list and still omitted Izna. The Event may have become eligible after the catalogue was read. The times shown leave the order of the Event update and catalogue read uncertain. [Catalogue eligibility](../../../web-app/apps/tickets/queries/event_management/bands_in_town.py#L27)

## Beta eligibility check for Pulse Room EDM Night

On December 1, 2026, the Organizer Tester checked Event `651182` in Organization `1859`. The Release Engineer and QA Lead approved the read-only plan. The Dashboard showed **Live**, **Public**, **Music**, and **Subtronics** under **Headliner(s)**. The Event readback confirmed an active, published standalone Event with no password and a future schedule of November 12, 2032 at 9:00 p.m. to November 13 at 2:00 a.m. Pacific. [Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/basic-info/) · [Event readback](https://beta.showpass.com/api/venue/1859/events/651182/)

**General Admission** (`1631544`) was **Public** and its sale ends November 13, 2032 at 2:00 a.m. Pacific. **Integrations → Marketplace** showed Bandsintown **Enabled** for `1859`. These saved settings meet the catalogue requirements. The browser returned to **Basic info** after the read-only check. The tester reported `in_latest_snapshot = true` for Event `651182` and that the Pulse Room purchase worked. The saved order reference and fee values are unavailable for this run note. [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/ticket-types/) · [Marketplace](https://beta.showpass.com/manage/organization/integrations/)

### Public catalogue example

Expect **200** from the public Bandsintown API. Across all pages, find one row with `item_id=651182` and `venue.id=1859`. Expect **Subtronics** in `artists`, **General Admission** (`1631544`) at `35.00` in `sub_items`, and the Pulse Room slug in `frontend_details_url`. Follow `next` until it is null to establish absence. A catalogue GET can save a shared snapshot. This API result is **Not run** for Pulse Room. [Beta catalogue](https://beta.showpass.com/api/public/events/bands-in-town/?page=1&page_size=1000)

### Saved fee example

Open the tagged Event link and buy one **General Admission** ticket with the test card in the same browser session. Use no discount. For a repeat, replace `test01` with an unused click ID. With a **CAD $35.00 fee base** and a **2.5%** rate, expect `pre_tax_bit_charges = 0.88` on the saved ticket line. The Organizer absorbs the fee. TC-6 also compares two Events across a direct and a referred order. [Pulse Room with `click_id=test01`](https://beta.showpass.com/pulse-room-edm-night-2/?click_id=test01)

## Beta API and stats checks

These requests use `beta.showpass.com` and Organization `1859`. The November 30 check found `1859` enabled. Use a different, approved OFF Organization for first-time activation and rate-card conflict checks. Use the Event, Ticket Type and Order IDs from the actual test run. All requests below are prepared and **Not run**.

### Open these Beta links

**Catalogue GET can change data.** It can save the latest eligible Event IDs for fee calculation. Use the approved catalogue run before opening either catalogue link. To prove fee eligibility, match the purchased Event IDs against the latest **saved** snapshot in the run evidence.

| Check | Open | Expected result |
| --- | --- | --- |
| Saved participation | [Organization 1859 in the Organizer API](https://beta.showpass.com/api/user/venues/1859/) | In the signed-in Beta Organizer browser, expect **200** with `id=1859` and `bands_in_town_integration_enabled=true` for the enabled Organization. |
| Guest checkout | [Public Organization 1859](https://beta.showpass.com/api/public/venues/1859/) | Open signed out or in Postman without cookies. Expect **200** with `id=1859`. For guest checkout, `allow_guest_checkout` must be `true`. `false` blocks that guest run. |
| Find an assigned public Event | [Public Events for Organization 1859](https://beta.showpass.com/api/public/events/?venue=1859&page=1) | Expect **200** and public Event rows for `1859`. Find the assigned upcoming Event by name and take its `id` and `slug`. Follow `next` if needed. This is the ordinary Events list. |
| Catalogue pagination | [Catalogue page 1, one Event per page](https://beta.showpass.com/api/public/events/bands-in-town/?page=1&page_size=1) | Open signed out for TC-4. With both eligible fixture Events ready, expect **200**, a `count` of at least 2, one `results` row, `previous=null` and a `next` URL. Follow `next` once. Page 2 has one row with a larger `item_id` and a `previous` link. |
| Catalogue rows for the run | [Catalogue page 1, up to 1,000 Events](https://beta.showpass.com/api/public/events/bands-in-town/?page=1&page_size=1000) | Expect **200** each page. Across all pages, the Music Event and Comedy date appear once each. Expect `sold_out=false` for Music and `true` for the Comedy date. The recurring parent, Hidden Event, Supporting-only Music Event and Event from the OFF Organization are absent. Follow `next` until `null` before declaring an ID absent. The catalogue only supports `page` and `page_size`. |

### Look up a specific Event, ticket or order

Replace the uppercase placeholders before opening the URL. Use a signed-in employee session for Organizer requests, with **Administer Transactions** for the order endpoints. These are GET requests. In Postman use `Accept: application/json` for JSON responses.

| What you have | Beta request | Expected result |
| --- | --- | --- |
| Public Event ID or slug | `https://beta.showpass.com/api/public/events/EVENT_ID_OR_SLUG/` | For either TC-4 public fixture, expect **200**, the matching `id` and `status=sp_event_active`. Expect `public_inventory_sold_out=false` for Music and `true` for the Comedy date. |
| Event ID, need Ticket Type IDs | `https://beta.showpass.com/api/venue/1859/events/ticket-types/?event=EVENT_ID` | Expect **200** and the assigned Ticket Types for that Event. Match each `event` to the Event ID, then record the `id` of the required named Ticket Type. |
| Ticket Type ID | `https://beta.showpass.com/api/venue/1859/events/ticket-types/TICKET_TYPE_ID/` | Expect **200** with matching `id` and `event`. For **Electronic ticket**, `shipping_type` includes `st_print`. |
| Order ID shown at checkout | `https://beta.showpass.com/api/venue/1859/financials/invoices/ORDER_ID/` | Expect **200**, `venue_id=1859`, `transaction_id` matching the Order ID and numeric `id`. For TC-6, `final_amount` matches the expected buyer total and `amount_earned` matches the expected Organizer earnings after deducting the Bandsintown fee and tax. |
| Numeric invoice `id` from that response | `https://beta.showpass.com/api/venue/1859/financials/invoices/items/?invoice=INVOICE_ID` | Expect **200**. For TC-6, the referred ticket line has the expected fee and tax rows in `venue_internal_fees_stat`. Follow `next` if present. |
| Numeric invoice `id` plus one Event or Ticket Type ID | `https://beta.showpass.com/api/venue/1859/financials/invoices/items/?invoice=INVOICE_ID&event=EVENT_ID&ticket_type=TICKET_TYPE_ID` | Expect **200** and lines that match the supplied IDs. Drop either optional filter as needed. |
| Order ID, need to count issued tickets | `https://beta.showpass.com/api/venue/1859/financials/invoices/ORDER_ID/tickets/` | Expect **200** with `ready=true`. TC-7 has four tickets, two GA and one VIP for A plus one GA for B. **202** with `ready=false` means issuance is pending. Keep ticket codes out of evidence. |
| Event ID plus a UTC time range | `https://beta.showpass.com/api/venue/1859/financials/invoices/stats/?invoice_items__event_for_filtering=EVENT_ID&created__gte=UTC_START&created__lt=UTC_END` | With totals access, expect **200** with `net_sales`, `revenue`, `total_refunds`, `gst_total` and `organizer_charges_total`. Compare amounts with the expected totals for the matching transactions. Use ISO UTC times such as `2026-12-01T16:00:00Z`. An empty **200** leaves totals unverified. The totals permission is **View Transaction Totals** where enabled, or **Manage Transactions** on the legacy permission. |

### Filter the JSON response

Copy the JSON body from the relevant Beta response. In Terminal on macOS, run its filter. `pbpaste` reads the clipboard. Keep the filtered output as evidence.

**Catalogue page for Organization 1859**

```bash
pbpaste | jq '{next, events: [.results[] | select(.venue.id == 1859)
  | {item_id, name, starts_on, timezone, sold_out, frontend_details_url}]}'
```

**Order totals and numeric invoice ID**

```bash
pbpaste | jq '{id, transaction_id, venue_id, created, final_amount,
  amount_earned, amount_company_earned}'
```

**Order line amounts and Bandsintown fee**

```bash
pbpaste | jq '{next, lines: [.results[] | {
  id, event_id: .event.id, description, quantity, final_amount, amount_earned_stat,
  bit: [(.venue_internal_fees_stat // [])[]
    | select(.fee_type == "bands_in_town_fee" or .fee_tax_type == "bands_in_town_fee_tax")
    | {fee_type, fee_tax_type, fee_value, is_matched}]
}]}'
```

`fee_value` is the saved amount. Read the pre-tax fee on `bands_in_town_fee` and any fee tax on `bands_in_town_fee_tax`. For TC-6, match both values to the amounts calculated before paying.

**Issued tickets by Ticket Type**

```bash
pbpaste | jq '{ready, issued: ((.items // []) | length),
  by_type: [(.items // []) | group_by(.type_name)[]
    | {type: .[0].type_name, quantity: length}]}'
```

**Event transaction totals**

```bash
pbpaste | jq '{net_sales, revenue, total_refunds, gst_total,
  organizer_charges_total}'
```

These are aggregate transaction totals for the supplied filters. The saved order-line query above gives the Bandsintown fee amount.

### Requests that change test data

- **Activation.** Use **Accept and enable** in Marketplace. In **Developer Tools → Network**, filter `bands-in-town/enable` and inspect `POST https://beta.showpass.com/api/user/venues/ORGANIZATION_ID/bands-in-town/enable/` for the assigned OFF Organization. TC-1 expects zero POSTs after Cancel and Escape, and one POST with **200** and `{"enabled":true}` after accepting. TC-2 expects **400** with “multiple applicable fee rate cards are configured,” and the Organization stays OFF. Accepting can enable sharing and create fee records.
- **Referral capture.** In Postman use `POST https://beta.showpass.com/api/public/analytics/referrals/capture/`, **No Auth**, cookie jar disabled, and `Content-Type: application/json`. In **Body → raw → JSON**, enter the body below. Replace `EVENT_ID` with the numeric Event ID and `UNIQUE` with an unused value. This creates or reuses a test referral visit. Expect **200** with `eligible_until` 7 days and `retain_until` 30 days after `captured_at`. The same click and Event keep all three timestamps. For `qa bit invalid`, expect **400** and no `bit_click_id` response cookie. Open the browser link before sending the replay for TC-5.

```json
{
  "source": "bandsintown",
  "click_id": "qa-bit-UNIQUE-a",
  "landing_event_id": EVENT_ID
}
```

### Saved records without an Organizer API link

| Check | Evidence to look for in the run | Expected result |
| --- | --- | --- |
| Rate card | Organization ID, active Bandsintown Fee ID, linked rate card ID, saved percentage, fixed amount and currency. | TC-1 changes zero fee and rate card records to one active fee and one applicable rate card. Use the saved rate and fee tax to calculate expected purchase amounts. |
| Catalogue snapshot | Latest snapshot ID, UTC capture time and `event_ids`. | The saved snapshot contains the tested Event ID for TC-6 and TC-8, and both Event IDs for TC-7. For TC-9, it omits the Event for the first order and contains it for the second. |
| Allocation and delivery | Order ID, Event ID, allocation and delivery record IDs, winning click, linked paid lines, `attempt_count`, `status`, `next_attempt_at` and receiver receipts. | TC-7 has one signed and accepted **2xx** request per referred Event. The unreferred Event has zero requests and allocations. TC-8 **500 → 200** retries with the same body and ends in `success`. **403** leaves `failure` with one attempt and no next attempt. |

If an evidence item is missing, mark that check **Blocked**. For fee-dependent checkout, confirm the applicable saved rate and snapshot before payment.

### If the saved snapshot omits the Event

Check the Event’s category, **Headliner(s)**, and public Ticket Type first. In a run that permits creating a catalogue snapshot, a [Beta catalogue request](https://beta.showpass.com/api/public/events/bands-in-town/?page=1&page_size=1) can save a new list when the last snapshot is more than an hour old. This can change test data. After the request, check the saved snapshot again. Proceed when the required Event IDs appear in the saved list.

For Pulse Room, this read-only SQL check should return `in_latest_snapshot = true`. Replace `651182` with the Event ID for a different run.

```sql
SELECT id, created, 651182 = ANY(event_ids) AS in_latest_snapshot
FROM integrations_bandsintownsuppliedevent
ORDER BY created DESC, id DESC
LIMIT 1;
```

## Other checks from the supplied plan

The attachment adds network proof for consent (TC-1), page and link checks for the catalogue (TC-4), invalid links (TC-5), and two conversion cases (TC-7 and TC-8). The checks below need separate test records or saved evidence.

| Supplied check | Evidence still needed |
| --- | --- |
| Disable sharing and preserve historical charges | Use a prepared disabled Organization with before/after evidence for its catalogue entries, snapshot ID, rate card IDs and paid invoice. The reviewed source requires active participation for new fees, even while an Event remains in the last saved snapshot. Resolve the policy difference with the disclosure before sign-off. |
| Live catalogue changes and saved history | Use an Event that becomes ineligible after a recorded snapshot. Compare its ID in the previous and replacement snapshots by snapshot ID and UTC capture time. A due GET can save the full eligible Event set even when only a single row is returned. |
| Catalogue configuration and API limits | TC-10 through TC-12 cover saved Event, recurring performer and Ticket Type variants. Throttling, exact clock boundaries, empty snapshots and unsupported request options require separate engineering evidence. |
| Referral continuity and purchase exclusions | Replay and malformed links are in TC-5. TC-6 verifies the fee on a tagged order. Signed-in or widget entry, expired visits, unsupplied Events, offline purchases and unpaid baskets need their own fixtures. A zero fee can coexist with a referral or allocation. |
| Refund, real partner listing and reporting | Require an approved refund and settlement fixture, a real partner sandbox listing with a receipt, or a supported reconciliation report respectively. Domo reporting, refunds and real partner ingestion remain unverified. |

For an example fee calculation, two tickets at 100.00 and one at 150.00 give 350.00 face value. With a confirmed 1% fee, zero fixed amount, 5% tax on that fee and no other charges, the Organizer deduction is 3.68 after line rounding. Use the saved rate and tax for the actual test Organization.

## Source and release follow-up

### Catalogue contract and fee checks

- **Snapshot contract needs confirmation.** SPW-21205 still calls for a saved row on every successful catalogue response with only that page’s IDs. The November 19 `web-app` merge `bebf27348e` changed the implementation to save the full eligible set before pagination, at most once an hour, and use the newest saved set at checkout. TC-9 checks that implementation. Confirm which contract governs catalogue acceptance for the deployed candidate. [SPW-21205](https://showpass.atlassian.net/browse/SPW-21205) · [Backend PR #12410](https://bitbucket.org/showpass/web-app/pull-requests/12410) · [Snapshot implementation](../../../web-app/apps/integrations/managers.py#L16)
- **Earlier membership can stop qualifying.** A newer snapshot can remove an Event that appeared in an older one. The backend tests cover a replacement that removes one Event and a replacement with an empty list. A retained referral still matches its Event, and checkout uses the newer list to decide the fee. Keep the latest snapshot ID with the order evidence when testing this transition. [Replacement tests](../../../web-app/apps/tickets/tests/api/public/events/test_bands_in_town.py#L182)
- **Rate cards can overlap.** The local selector check reproduced activation succeeding with one standard card and a second absorbed web-only card. Web checkout drops the Bandsintown fee when both cards match. TC-2 covers two standard cards. The overlap issue has no verified Beta order, and Izna’s saved snapshot already explains its zero fee. [Activation check](../../../web-app/apps/venues/services/bands_in_town/feature_enablement.py#L44) · [Checkout selection](../../../web-app/apps/tickets/models/order_management/order_basket.py#L3321)
- **Fee paths beyond the manual comparison.** Backend assertions exercise missing and expired referrals, unlisted Events, offline eligibility, quantity and rounding, and fee persistence for regular and itemized checkout. Those assertions provide source coverage. Their execution on the Beta build is unverified. [Eligibility and rounding assertions](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L846) · [Saved invoice assertions](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L1291)

### Exact timing and saved-data boundaries

The manual cases use stable dates and normal saved outcomes. The checks below use a frozen server clock or controlled backend fixtures. Their execution remains **Not run** in this review.

| Boundary | Expected result and proof |
| --- | --- |
| Event start and end | Both timestamps must be strictly later than the catalogue checkpoint. With a frozen clock and a valid future end, an Event starting exactly at the checkpoint is absent. An ended Event is absent. A valid Event ends after it starts, so an exact end-time assertion by itself also fails the start gate. |
| Ticket sale end | A Public ticket with `sale_ends_on` equal to the server time is eligible. One whose sale ended before that time is excluded. Freeze time for both catalogue selection and ticket readback, which read the clock separately. |
| Snapshot age | Exactly one hour after the last snapshot, the request keeps that snapshot. One microsecond later, the backend can save a replacement. The existing backend test exercises both values. [One-hour boundary test](../../../web-app/apps/integrations/tests/test_bands_in_town_supply_history.py#L40) |
| Recurrence and old fields | A standalone Event with `is_recurring=null` and no parent is eligible when it meets the other gates. The generated-child test covers it. Keep inconsistent parent/child flags and a Public child under an Internal parent in controlled fixtures. The normal save of a child under an Internal parent changes the child’s visibility as well. [Recurring fixture test](../../../web-app/apps/tickets/tests/api/public/events/test_bands_in_town.py#L470) |
| Independent Event checks | A blank name, blank slug, null timezone, Public Event with `is_published=false`, or non-purchasable status kept Public is excluded. Use saved backend fixtures where the app fills, derives or changes those values. A Postponed status with future actual dates and TBD false passes the status filter in a controlled fixture. Normal Postponed saves set date and time to TBD, which excludes the Event. [Status normalization](../../../web-app/apps/tickets/models/event_management/event.py#L778) |
| Legacy ticket fields | The query accepts null ticket visibility, publication state or sale end. The current Ticket Type schema requires these values. Use query-level coverage for that compatibility path and valid saved values for the manual case. [Ticket filters](../../../web-app/apps/tickets/queries/event_management/bands_in_town.py#L13) · [Current schema check](../../../web-app/apps/tickets/tests/api/public/events/test_bands_in_town.py#L116) |

- **Activation and access.** The backend verifies fee readiness inside the activation transaction. The rollout flag gates the Organizer UI. Existing source tests cover same-Organization permission denial, cross-Organization denial and repeat activation. Organizer disablement is unavailable in this UI. Backend source has no separate consent record. Jira and the disclosure mention possible fees after disablement. This revision requires participation to be active when calculating a new fee and preserves completed charges. Confirm intended post-disablement fee policy on the candidate before testing it. [SPW-21204](https://showpass.atlassian.net/browse/SPW-21204) · [SPW-21447](https://showpass.atlassian.net/browse/SPW-21447) · [Activation service](../../../web-app/apps/venues/services/bands_in_town/feature_enablement.py#L63) · [Permission tests](../../../web-app/apps/venues/tests/bands_in_town/test_feature_enablement.py#L245) · [Fee eligibility](../../../web-app/apps/analytics/services/referrals/attribution.py#L17) · [Dashboard integrations page](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/organization/integrations/ui/pages/IntegrationsPage.web.tsx#L14)
- **Partner pickup.** To verify Bandsintown received an Event, match its native Event ID to a Bandsintown listing or ingestion receipt. The public API response and saved catalogue prove what Showpass made available. [Catalogue serializer](../../../web-app/apps/tickets/api/public/serializers/bands_in_town.py#L25)
- **Referral and fees.** A first-party cookie records the referral click. A matching, unexpired server-session visit, current participation and supply snapshot membership are required to charge the native Event. At seven days the visit is no longer fee-eligible even if retained. Source tests cover the exact boundary, expired and unrelated visits, unsupplied Events, eligible platform/payment selectors, and refund and itemization behavior. Those variants have no manual execution evidence here. [SPW-21206](https://showpass.atlassian.net/browse/SPW-21206) · [SPW-21207](https://showpass.atlassian.net/browse/SPW-21207) · [Public capture](../../../showpass-frontend/packages/core/src/app-contexts/public/features/event-detail/adapters/capture-event-referral.server.ts#L14) · [Fee isolation tests](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L240) · [Organizer invoice and line API](../../../web-app/apps/financials/api/venue_based/serializers/invoices.py#L240)
- **Conversion and reconciliation.** Backend merge `2565a46013` added conversion delivery. Each allocation identifies one Event on one paid order. The sender saves the body before the first send. A temporary `500` can set the first retry due in about a minute. The actual delivery time depends on the worker. A `403` leaves no retry scheduled. [Purchase allocations](../../../web-app/apps/analytics/services/referrals/purchase_attribution_allocation.py#L13) · [Payload fields](../../../web-app/apps/integrations/services/bands_in_town/callback_body.py#L9) · [Delivery results](../../../web-app/apps/analytics/services/referrals/bands_in_town_purchase.py#L66) · [SPW-21210](https://showpass.atlassian.net/browse/SPW-21210) · [SPW-21214](https://showpass.atlassian.net/browse/SPW-21214)

Setup reviewed against the fresh pull, backend `5c1a47288d` and frontend `1c325f5a56`. The November 13 vault digest verified no exact saved Qase match for the catalogue or capture. Current Qase inventory is unverified. [[02 Feature QA/Branch Digests/2026-11-13-release-36.39.0|November 13 release digest]]

## Draft review

**Ready to use** was the QA Lead’s decision on the six written cases in Revision 3. Backend Master, Frontend Master and Guest Tester verified the source paths and proof. Release Engineer checked the cases against the original coverage concerns. Qase Police confirmed each case could be read on its own. The local Qase parser accepted all 20 steps across the six drafts. Execution is **Not run** and the drafts are unpublished.

QA Lead and Qase Police marked Revision 4 **Ready to use** after checking the setup and wording in all six cases. Source reviewers checked the settings and screens against the fresh pull. Release Engineer verified that the comparison checks still prove the same outcomes and that the checkout case accounts for the new conversion callback. Execution remains **Not run**.

QA Lead and Qase Police marked all eight Revision 5 drafts **Ready to use** on December 1, 2026. The Organizer and Guest testers used the supplied manual QA plan to improve activation, catalogue, referral and order evidence. The Backend Master and Frontend Master checked the behavior, and Release Engineer reviewed the new receiver checks and the remaining fixture needs. The original Beta observation is preserved. Revision 5 execution is **Not run** and the cases are unpublished.

QA Lead and Qase Police marked all eight Revision 6 drafts **Ready to use**. Required setup now points to the exact screen, request or saved evidence for the record. Each case names what QA checks and where to stop if the evidence is missing. Revision 6 execution is **Not run**.

The QA Lead marked Revision 7 **Ready to use** after the Backend Master, Frontend Master, Release Engineer and Qase Police reviews. The review checked public catalogue eligibility, exact saved fees, and the new comparison before and after an Event enters the saved snapshot. All nine cases and 37 steps passed the local Qase parser. Full case execution is **Not run**. The separate Pulse Room result is tester-reported.

The QA Lead marked Revision 8 **Ready to use** after the Backend Master, Frontend Master, Release Engineer and Qase Police reviews. TC-10 through TC-12 add Event settings, recurring performer and Ticket Type variants. The local Qase parser accepted 12 cases and 46 steps, including the two new parameter sets. Execution is **Not run**. Revision 8 supersedes the nine-case Qase preview.

## Qase publication on December 1, 2026

Published the approved Revision 8 split to SPT. Readback verified the suite, full saved case text, Platform/View, tags, all 46 steps, and the four Single parameters with their intended values. Execution remains **Not run**.

| Draft | Saved Qase case | Suite |
| --- | --- | --- |
| TC-1 | [SPT-6038](https://app.qase.io/case/SPT-6038) | [Dashboard 1268](https://app.qase.io/project/SPT?suite=1268) |
| TC-2 | [SPT-6039](https://app.qase.io/case/SPT-6039) | Dashboard 1268 |
| TC-3 | [SPT-6040](https://app.qase.io/case/SPT-6040) | Dashboard 1268 |
| TC-5 | [SPT-6041](https://app.qase.io/case/SPT-6041) | [Checkout 1269](https://app.qase.io/project/SPT?suite=1269) |
| TC-6 | [SPT-6042](https://app.qase.io/case/SPT-6042) | Checkout 1269 |
| TC-7 | [SPT-6043](https://app.qase.io/case/SPT-6043) | Checkout 1269 |
| TC-8 | [SPT-6044](https://app.qase.io/case/SPT-6044) | Checkout 1269 |
| TC-9 | [SPT-6045](https://app.qase.io/case/SPT-6045) | Checkout 1269 |
| TC-4 | [SPT-6046](https://app.qase.io/case/SPT-6046) | [Bandsintown parent 1267](https://app.qase.io/project/SPT?suite=1267) |
| TC-10 | [SPT-6047](https://app.qase.io/case/SPT-6047) | Bandsintown parent 1267 |
| TC-11 | [SPT-6048](https://app.qase.io/case/SPT-6048) | Bandsintown parent 1267 |
| TC-12 | [SPT-6049](https://app.qase.io/case/SPT-6049) | Bandsintown parent 1267 |

### SPT-6038 readability revision

Published and verified the approved title and description of SPT-6038 in Dashboard suite `1268`. The saved title is **Dashboard - Bandsintown - Verify first-time enablement** and the description opens with **Verify an Organizer can enable Bandsintown for the first time.** The saved case has Dashboard/Desktop coverage, `dashboard` and `organizer` tags, zero parameters and five steps. That publication covered the title and description only. [Qase case](https://app.qase.io/case/SPT-6038) · [Beta 1721 activation evidence](<Bandsintown Beta Sidebar Run.md#TC-01 Marketplace disclosure and activation>)

A later Qase read returned the older wording. Restored the same two approved fields and confirmed them in a fresh read at 3:27 p.m. Mountain on December 1, 2026. The comparison matched all five saved steps, preconditions, postconditions and parameters from immediately before the restore.

## Review of all 12 saved Qase cases

Reviewed the saved text for SPT-6038 through SPT-6049 on December 1, 2026. Qase returned **12 cases, 46 steps and 4 Single parameters** with **21 case and parameter runs**. The Organizer Tester reviewed setup and activation, the Guest Tester reviewed checkout and catalogue steps, and independent Qase Police, Backend Master and Frontend Master reviewers checked the saved definitions. This review used the saved Qase definitions, source and earlier Beta evidence. No cases were run during the review.

**Keep all 12 test objectives.** They cover distinct outcomes. Fix the guest email confirmation step in all four paid cases first. Tighten the fee and inventory expectations before using the suite to judge those outcomes. The Draft fixtures in 1721 are useful preparation. Cases that require Live Events, paid orders, an OFF Organization or a controlled receiver still need those starting states. [Beta fixture handoff](<Bandsintown Beta Sidebar Run.md#Event preparation handoff>)

### Dashboard cases

| Case | Verdict | What to change or prepare |
| --- | --- | --- |
| [SPT-6038](https://app.qase.io/case/SPT-6038) | Keep the title. Clarify setup and pass criteria. | The new first-time title and one-sentence description are saved. The current Qase setup no longer identifies the approved test Organization before acceptance. Add one line telling QA to use an OFF test Organization that may stay enabled and share all eligible Events. Step 5 asks QA to record the rate. Require one active fee, one unarchived purchase card and **2.5%**, **0.00** fixed and Organizer pays. The local fee check already gives the before and after values. 1721 is enabled and cannot supply the starting state for a repeat. |
| [SPT-6039](https://app.qase.io/case/SPT-6039) | Tighten the conflict fixture. | Say **exactly two distinct, nonarchived, applicable cards** on the one active Bandsintown Fee record. An archived duplicate is ignored. A third live card with an unsupported setting can produce a different error. The saved HTTP 400 message and the card remaining off are the right results. |
| [SPT-6040](https://app.qase.io/case/SPT-6040) | Makes sense as written. | The three sessions have different permissions or rollout values and observable card states. The console command can use `window.waffle?.flag_is_active?.('bands_in_town_enablement')` so a missing method follows the written Blocked rule. Provide three sessions with the saved permissions and rollout values before running. |

Step 5 of SPT-6038 and the SPT-6039 card prerequisites depend on which saved cards the activation service considers. The default is 2.5% and the service reads the active manager, which includes `archived=false` and `archived=NULL`. [Activation and default rate](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/services/bands_in_town/feature_enablement.py:63) · [Active rate cards](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/financials/managers/fees.py:199)

### Referral and checkout cases

**Shared edit for SPT-6042 through SPT-6045.** After entering the guest details, click **Continue**. In **Confirm your email**, check the address and click **Confirm**. Continue to payment only when the expected tickets and buyer total are visible. Use a fresh signed-out browser session for each order and keep the Organizer browser separate. A new tab in an existing browser profile shares its cookies. [Guest checkout controls](/Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/components/guest-checkout/components/GuestCheckout/GuestCheckout/GuestCheckout.web.tsx:35)

| Case | Verdict | What to change or prepare |
| --- | --- | --- |
| [SPT-6041](https://app.qase.io/case/SPT-6041) | Makes sense as written. | Valid click, replay, new click, invalid POST and duplicate browser parameter have distinct expected results. Keep the negative browser tests in clean signed-out sessions. Close all Incognito windows before reopening one for the next negative. Beta browser and Postman need authorized access through the Cloudflare gate before these steps can run. |
| [SPT-6042](https://app.qase.io/case/SPT-6042) | Tighten the fee and tax setup. | The exact-one-positive-tax-row result needs exactly one matching fee-tax card and a tax amount that rounds above zero. Say where that rate and expected amount are recorded. Require password-free, direct Event links. Match the winning saved referral to A’s paid line, Event ID and test click before interpreting a missing fee. The buyer-total and Organizer-earnings comparisons are the right proof. |
| [SPT-6043](https://app.qase.io/case/SPT-6043) | Tighten the conversion payload checks. | Check `event_id` in each actual callback against the native Event ID. Use redeemable GA and VIP tickets for the count. Calculate buyer gross and face value separately. The simplified net expectation also needs ordinary Organizer-paid fees at zero. A two-Event order can otherwise appear to have the wrong conversion amount despite correct behavior. |
| [SPT-6044](https://app.qase.io/case/SPT-6044) | Keep the receiver cases. Clarify timing. | **500 → 200** and **403 → stop** are correct. About one minute is the scheduled delay following the saved failure. The second request may arrive later because the scheduler and worker still have to run. Capture the first saved failure before the retry updates it, and use the approved observation deadline to check request counts. |
| [SPT-6045](https://app.qase.io/case/SPT-6045) | Keep the before-and-after fee comparison. Make each stop clear. | Keep the lower-ID control eligible across the hour. Add `WHERE created <= statement_timestamp()` so the SQL reads the latest snapshot as of that query. Continue reading the snapshot before and after each payment. Stop before paying if the ticket, buyer total or required snapshot differs. If another request advances the snapshot, label the one-page write proof Inconclusive separately from the fee check. |

The fee engine can produce a zero tax amount when tax rounds down. A tax row can still exist when that rate card matched. The conversion code uses different fields for buyer gross and ticket face value, and subtracts Organizer-paid costs when calculating net. The snapshot lookup uses the latest row created at or before the fee check. [Fee and tax calculations](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/core/models/abstract/fees.py:882) · [Conversion body](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/integrations/services/bands_in_town/callback_body.py:9) · [Retry behavior](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/analytics/services/referrals/bands_in_town_purchase.py:89) · [Snapshot lookup](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/integrations/managers.py:33)

### Public catalogue cases

| Case | Verdict | What to change or prepare |
| --- | --- | --- |
| [SPT-6046](https://app.qase.io/case/SPT-6046) | Keep pagination and payload in this case. Tighten the baseline. | Verify `is_published=true` on each Public positive fixture as well as Active status and other eligibility settings. Record every reason the recurring parent could be excluded so parent absence is meaningful. For Step 3 compare `sub_items[].inventory_left` with the saved nullable Ticket Type field. The Dashboard Inventory value is capacity. On Beta the second OFF Organization and completed sold-out Comedy date are still needed. |
| [SPT-6047](https://app.qase.io/case/SPT-6047) | The expected matrix makes sense with labeled setup paths. | Say which rows use normal Dashboard controls and which need prepared records. Editing a category can remove the performer linkage the Arts-only and cross-family rows need. Mark workflow exclusions such as a postponed Event with TBD dates as combined behavior when several fields change together. If a verified eligible control is missing in a stable complete scan, record the failed positive check and keep dependent exclusion results Inconclusive. |
| [SPT-6048](https://app.qase.io/case/SPT-6048) | Makes sense with prepared fixtures. | The Music, Comedy and Both inheritance rules match source. Ordinary child Basic info does not expose direct performer overrides. The run needs the parent and occurrence IDs with saved direct performer roles and IDs for each variant. Copper Alley’s two dates support inheritance setup only. Verify the parent’s own settings and ticket separately so its absence measures the recurring-parent rule. |
| [SPT-6049](https://app.qase.io/case/SPT-6049) | Make the archived and zero-stock setup executable. | The saved Sold out row already requires `inventory_left=0`. Tell QA to read that raw field and `gen_visibility` from the approved fixture evidence or read-only SQL. A sold-out flag can coexist with a saved `NULL` count. Use a genuinely archived Public ticket with an unexpired sale for Mixed. The Organizer Delete action can remove the row, which cannot prove the archive filter. |

For SPT-6047 through SPT-6049, explicitly record the snapshot ID and time before the first catalogue GET, the new ID immediately after it, and the ID used in the final SQL comparison. Label membership Inconclusive if a new stable snapshot cannot be established. SPT-6045 owns the separate check for an eligible Event on a later page entering the global snapshot. A first page containing all fixtures cannot prove that boundary. [Catalogue filters](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/queries/event_management/bands_in_town.py:9) · [Catalogue inventory field](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/public/serializers/bands_in_town.py:10) · [Inventory update rules](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/event_management/event_ticket_types.py:2494) · [Category and performer writes](/Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/basic-info/utils/event-basic-info-category-metadata-payload.ts:128)

Together the cases can verify Showpass’s export, referral capture, checkout fees and conversion delivery to a test receiver. Actual partner pickup remains outside these saved cases.

### Revision 9 published to Qase

On December 1, 2026, the approved batch updated Preconditions for SPT-6039 and Preconditions and Steps for SPT-6038 and SPT-6042 through SPT-6049. The QA Lead signed off after independent source and Qase wording reviews. A dry run checked the exact 10 updates before publication, and a separate readback of all 12 cases matched the intended text, **46 steps**, four Single parameters and 21 case and parameter runs. SPT-6040 and SPT-6041 were reviewed as written. SPT-6038’s local postcondition wording remains pending. No case execution was performed in this update.

### Dashboard follow-up coverage check

On December 1, 2026, a complete list of SPT suite `1268` returned two saved cases, SPT-6038 for first-time enablement and SPT-6040 for rollout and permissions. The targeted project search returned 11 `Bandsintown` cases across the three suites. Searches for `Bands In Town` and `bands_in_town` returned zero. SPT-6039 was absent from the current suite and feature results. The project reported 2,504 total cases. This was a targeted read of the Dashboard suite and feature search results.

**Candidate — enable Bandsintown using an existing rate card.** Start with an approved OFF Organization that already has one active Bandsintown Fee and one applicable Organizer-paid rate card with non-default pricing. Record the two IDs and saved amounts. In **Organization → Integrations → Marketplace**, click **Enable Bandsintown → Accept and enable**. After reload, expect **Enabled** and the same fee and rate card IDs and amounts. This checks whether the Organizer keeps its configured price. SPT-6038 starts without a fee or rate card. The backend test already asserts that activation and retry preserve the saved values. [Activation service](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/services/bands_in_town/feature_enablement.py:63) · [Preservation test](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/tests/bands_in_town/test_feature_enablement.py:114)

**Separate Dashboard candidate — keep the status tied to the selected Organization.** For an employee with access to two test Organizations and rollout ON for both, open Marketplace on an Enabled Organization, switch to an OFF Organization, then switch back. Expect **Enabled**, **Enable Bandsintown**, and **Enabled** in turn, with zero activation requests. The embedded page is keyed to the selected Organization. [Marketplace page](/Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/organization/integrations/ui/pages/IntegrationsPage.web.tsx:15)

**Separate Finance check — verify the Bandsintown rate card in Internal fees.** An authorized internal Finance tester opens **Finance → Internal fees** for an enabled Organization with a known saved Bandsintown rate card. After reload, the Bandsintown Fee should be visible and match the saved percentage, fixed amount and payer. SPT-6038’s fee readback can pass when the rate card is missing from this screen. In the December 1 Beta run, user-supplied SQL for Organization `1721` showed active fee `4261` and rate card `1546248` with **2.5%, $0.00 fixed, Organizer pays**. The user reported the card missing from the UI. Independent screen proof is **Blocked** for vault testers by the Admin access restriction. A user-supplied result needs to identify the selected Organization and the displayed card values or missing card. Published as [SPT-6050](https://app.qase.io/case/SPT-6050). Execution is **Not run**.

The follow-up coverage review was read-only.

### Internal fees case review

The December 1 SPT snapshot retrieved all 2,504 cases. Both direct Dashboard suite `1268` cases were reviewed in full. SPT-6038 covers saved fee provisioning and SPT-6040 covers Marketplace access. Project text searches for Bandsintown aliases found 11 cases. The related Internal Rate Cards cases in suite `110` cover other fee types, layout selection or generic fee access. [[#TC-13: Verify the saved Bandsintown rate card in Internal fees|TC-13]] covers a missing or incorrect Bandsintown card in Finance. Step 1 matches the Organization and verifies the fee entry. Steps 2 and 3 check the stored percentage, amount and payer on screen and after refresh.

The Backend and Frontend Masters traced the saved rate and both fee layouts at backend `5c1a47288d` and frontend `1c325f5a56`. The Release Engineer and Qase Police asked for the authorized Finance role, a way to match the displayed card to the saved record, and **Grouped View** when available. Those checks are in TC-13. Vault agents use user-supplied evidence for this Admin-only screen. Execution is **Not run**.

The QA Lead marked TC-13 **Ready to use**. The December 1 dry run previewed one create in Dashboard suite `1268`. Qase saved [SPT-6050](https://app.qase.io/case/SPT-6050). Readback matched the title, description, Dashboard/Desktop, Preconditions, Postconditions, both tags, and all three steps. The case has no Single parameters.

### Checkout EventSetup parameters

On December 2, 2026, Qase readback verified that [SPT-6042](https://app.qase.io/case/SPT-6042) in Checkout suite 1269 saved one Single **EventSetup** parameter with 11 values and six steps. Each run uses one tagged Bandsintown checkout. The update renamed `PackagedTicket` to `PricedPresetPackage`, `TicketWithDiscount` to `PartiallyDiscountedTicket`, `FreeEvent` to `FreeTicket`, and `AttractionEvent` to `CatalogueListedAttraction`. A FreeTicket expects zero BIT rows. A CatalogueListedAttraction must sell its own paid ticket, listed under that Attraction’s Event ID. Two read-only queries verify the saved click and fee amounts. The title, postconditions and tags match the prior saved case. The QA Lead signed off on the exact update after the Backend Master, Frontend Master, Release Engineer and Qase Police reviews. Execution is **Not run**.

The one-order publication of [SPT-6042](https://app.qase.io/case/SPT-6042) used one Qase Single parameter, **EventSetup**, for single-day General Admission, one date of a recurring Event with General Admission, and single-day assigned seating. Each value uses one Event, one Bandsintown click and one paid order to check the saved referral, exact fee and tax, buyer total and Organizer earnings. **Northline Sessions** is the prepared single-day General Admission fixture once it is Live and in the saved catalogue. The recurrence and seating runs need their own eligible fixtures. [[03 Test Cases/Organizations/Bandsintown Beta Sidebar Run#Event preparation handoff|Beta fixture handoff]]

Before this update, the December 2 Qase readback showed four additional saved values, `PackagedTicket`, `TicketWithDiscount`, `FreeEvent`, and `AttractionEvent`. That revision required a paid Public Ticket Type and a positive fee and tax. A partial discount fits if the expected fee uses the configured base. A free checkout needs a zero-fee expectation. An attraction child is excluded from the catalogue. A priced Package needs a line-level check for the paid Package and its included tickets. Its Step 4 expected the saved referral and Event and Ticket Type IDs. The SQL returned only the fee and tax rows for Step 5.

| Added EventSetup value | Additional proof from one tagged purchase |
| --- | --- |
| `RecurringDateAssignedSeat` | Use an individual date with a mapped Public Ticket Type. Select one available seat. Verify the paid line uses the date's Event ID and Ticket Type and saves the expected click and fee. |
| `SingleDayTicketPassword` | Use a Public Ticket Type with its own password on a catalogue-eligible Event. Enter the ticket password, buy one ticket, and verify the same click and fee on the saved line. |
| `SingleDayPayWhatYouCan` | Select a positive amount different from the suggested amount. Verify the order reflects the selected amount and the fee and tax use the configured base for that ticket. |
| `LockedPriceGeneralAdmission` | Use a Ticket Type with saved `has_price_lock=true` and independently recorded locked fees. Verify those amounts stay in place and the current BIT fee and tax are added once. |

For broader Event setup coverage, `MultiDayGeneralAdmission` and `PublicOnlyGeneralAdmission` use the same buyer actions. A generated date that inherits its Comedy headliner is a stronger fixture for the existing recurring-date value. Check its performer, Event ID and Ticket Type in the catalogue, then verify attribution and fee on the selected date. These are proposals. Execution is **Not run**. [Recurring seat inheritance](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/tests/api/venue/events/test_api_venue_based_recurring.py:1921) · [Ticket password field](/Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/shared/modules/events/components/ItemPasswordEntry/ItemPasswordEntry.web.tsx:57) · [Pay What You Can price](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/order_management/order_items.py:842) · [Locked price fee test](/Users/christianvaldez/Documents/Showpass/repos/web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py:996)

| Other checkout setup | Coverage decision |
| --- | --- |
| Event-wide password | SPT-6047 already checks that a protected Event is excluded from the catalogue. A checkout check would unlock the Event and expect zero Bandsintown fee once its ID is absent from the saved catalogue. A click can still be recorded. |
| Ticket Type password | Separate from Event-wide protection. The catalogue query does not filter by Ticket Type password. The published checkout variant verifies that both IDs are listed, unlocks the ticket with **Enter ticket password**, and checks the saved fee. The fixture still needs verification. |
| Priced Package | The published checkout variant uses an eligible Preset Package with one priced ticket and zero-priced included tickets. Check the fee is absorbed on the priced Package line once. Verify the included tickets have their own Event IDs and carry no duplicate fee. Backend integration coverage uses a prepared snapshot, so the manual fixture still needs catalogue and checkout checks. |
| Multi-day standalone Event | Eligible before its start when it meets the same listing rules. The proposed fee runs focus on distinct checkout paths. The separate calendar-boundary check belongs with catalogue timing. |

Sources at backend `5c1a47288d` and frontend `1c325f5a56`. [Catalogue rules](../../../web-app/apps/tickets/queries/event_management/bands_in_town.py#L27) · [Package pricing assertion](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L1135) · [Public checkout steps](../../../showpass-frontend/packages/core/src/app-contexts/public/features/event-purchase/ui/components/EventPurchaseContent.tsx#L223)

The QA Lead marked the first local TC-6 parameter revision **Ready to use** after the Backend Master, Frontend Master, Release Engineer and Qase Police reviews. Execution is **Not run**.

#### December 2 checkout readability review

The follow-up [SPT-6043](https://app.qase.io/case/SPT-6043) copy edit puts test receiver access first and supplies two read-only queries for the snapshot and the saved deliveries. Qase readback matched the updated title, description, preconditions and six steps, including both existing ReferralPattern values. The QA Lead signed off after independent backend and Qase wording reviews. Both SQL queries passed synthetic PostgreSQL checks. The guest purchase and receiver delivery are **Not run**.

A later copy edit shortened [SPT-6041](https://app.qase.io/case/SPT-6041) and split the new-click and invalid-POST checks into separate steps. Qase readback matched the title, description, preconditions and all five steps. It preserved the Platform/View, Checkout suite 1269, tags and postconditions. Qase Police and the QA Lead reviewed the saved wording. Execution is **Not run**.

Reviewed all five saved cases in checkout suite `1269`. Before the copy edit above, SPT-6041 had four steps. SPT-6043 and SPT-6044 group multiple receiver assertions in individual steps. SPT-6045 has the longest expected result. Its best readability improvement would separate catalogue timing, payment and saved fee proof. The saved definitions of those four cases were reviewed for this pass.

The Release Engineer and Qase Police checked TC-6 against the saved SPT-6042. The QA Lead signed off on the exact nine-step revision. Steps 1–4 preserve the direct and tagged order comparison. Steps 5–8 preserve the same buyer charge, exact Organizer and company amounts, the winning referral and the fee rows. Step 9 preserves ticket issuance. The existing general-admission scenario remains and **EventSetup** adds the recurring date and assigned-seat runs. The write scope is **Description, Preconditions, Steps and the Single parameter** of SPT-6042 in suite `1269`.

Published the reviewed update to [SPT-6042](https://app.qase.io/case/SPT-6042) on December 2, 2026. Qase readback matched the exact description, preconditions, all nine steps, and `EventSetup` as one Single parameter with the three intended values. The longest expected result dropped from 692 to 331 characters. The title, suite, Platform/View, tags, metadata and postconditions match the baseline. Execution is **Not run**.

Verified a Description-only readback on SPT-6042 using the **Create event** choices **One event** and **Several dates or showtimes** under **When can people attend?**. The case still requires a one-day Event for the one-day variants and the selected date’s own public link, Event ID and Ticket Type for the recurring-date variant. [Showpass labels](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/event-create/constants/event-create.ts#L258)

The Guest Tester’s readability revisions for SPT-6043 through SPT-6045 were checked against the current saved cases by the Release Engineer and Qase Police. The QA Lead signed off on the exact six, five and nine step revisions. TC-7 retains per-Event allocations, signed payload fields, ticket issuance and duplicate detection. TC-8 retains the first saved failure, matching signed retry body or terminal rejection and the final observation. TC-9 retains both catalogue comparisons, the snapshot checks around each payment, both winning clicks and invoice fee proof. The write changes only Description, Preconditions and Steps in suite `1269`. Both saved Single parameters keep their existing values. SPT-6045 remains one fixed scenario.

Published the three-case update on December 2, 2026. Qase readback matched the exact updated fields, all 20 steps, and the prior metadata and postconditions. [SPT-6043](https://app.qase.io/case/SPT-6043) still has `ReferralPattern` with `EventAOnly` and `BothEvents`. [SPT-6044](https://app.qase.io/case/SPT-6044) still has `ReceiverResponse` with `TemporaryError` and `Rejected`. [SPT-6045](https://app.qase.io/case/SPT-6045) still has a single fixed scenario. Execution is **Not run**.

The next [SPT-6042](https://app.qase.io/case/SPT-6042) readback started from the user’s shortened saved case. The Description now says both Events must be in the latest saved Bandsintown catalogue, which link carries the click, and which saved ticket line should carry the fee and tax. Qase readback verified that the user’s deletions, nine steps and three saved EventSetup values were preserved.

The user narrowed [SPT-6042](https://app.qase.io/case/SPT-6042) to one Bandsintown purchase. The QA Lead signed off on the five-step case. Qase readback matched the title and all revised fields and preserved the three Single EventSetup values. Execution is **Not run**.

### Checkout coverage beyond Event setup

The Guest Tester owns the purchase paths and the Organizer Tester owns saved order proof. The December 1 publication covers click capture and replay (SPT-6041), a fresh guest’s full-price card purchase (SPT-6042), conversion delivery and retry (SPT-6043 and SPT-6044), and a newly listed Event gaining fee eligibility (SPT-6045). Those cases can all pass while an already-open cart uses the wrong click or an otherwise eligible ticket saves the wrong fee. The EventSetup draft varies what the buyer buys. These candidates vary when the fee changes, how much it is, and which lines pay it.

| Proposed checkout candidate | Suggested parameter | Action and expected saved result |
| --- | --- | --- |
| Apply a click to an existing cart | `ReferralChange`: `FirstClickAfterCart`, `NewerClickThenReplay` | Start with one eligible ticket already in the cart. In the same browser, open the Event with its first click, or capture a newer click then revisit the older link. Reprice the same basket and complete checkout with the test card. The Event’s saved winner is the newly eligible click. The buyer total stays the same and the Organizer pays one fee plus its tax. Use the basket ID and the saved winner on the paid invoice line. |
| Recalculate the fee when quantity changes | `FeeCalculation`: `Regular`, `Itemized` when both saved configurations are available | Use one paid Ticket Type with a purchase limit and stock of at least three. With a qualifying click, change quantity on the same basket from 1 to 3, back to 1, then to 3 again. Use a fee base and tax rate recorded before the run. Check saved fee and tax after each change. Pay with quantity 3 and match the final basket values to the saved invoice line. In a fixture with $100 tickets, a 1% fee, no fixed fee and 5% tax on the fee, the absorbed amounts are $1.05, $3.15, $1.05 and $3.15. The invoice line saves $3.15 once. |
| Apply and remove a partial discount | `FeeBase`: `BeforeDiscount`, `AfterDiscount` with independently verified company fee settings | In the same referred checkout, use **Add discount or gift cards → Add discount → Apply** with a ticket-only partial code. Remove it and check the original amounts return. Apply it again and complete payment. The same referral wins throughout. The Bandsintown calculation uses the Organization’s company fee inputs, which can include either subtotal. For a $100 ticket reduced to $80, with just the selected subtotal as the fee base, a 1% fee, no fixed fee and 5% tax on the fee, the discounted invoice line saves $1.05 before-discount or $0.84 after-discount. The coupon reduces the ticket price by $20 in either setup. |
| Charge the paid ticket alongside an ineligible ticket for the same Event | `CompanionTicket`: `Free`, `FullyDiscounted`, `PaymentPlan` with a verified buyer flow | Add one full-price ticket and one named companion for the same referred Event. Apply the 100% code to the companion only, or select the prepared installment plan for the companion. Both lines can save the winning referral. The paid ticket has the exact Organizer-paid fee and tax. The companion saves zero, and if conversion is checked, only the qualifying paid ticket contributes to its quantity and amounts. A delivery charge on the fully discounted ticket must not make that ticket fee-eligible. Use a supported buyer setup for installments. |
| Remove a referred Event from the cart | One scenario | Add referred Event A and direct Event B. Verify A’s positive fee in the basket, then remove A and buy only B. The saved basket and B’s invoice line have zero Bandsintown fee and tax. B has no winning referral. Ordinary prices and fees for B still match the prepared amounts. |
| Replace Discovery charges when Bandsintown wins | One scenario | Start with a paid ticket from a Discovery link. Verify a positive Discovery fee and zero Bandsintown fee. Open the same Event’s tagged link in that session and reprice the same basket. The saved winning click is the Bandsintown click, Discovery charges become zero, and the Organizer absorbs the expected Bandsintown amount. Ordinary service fees remain correct. Both cards must apply to the test purchase. |
| Stop charging when a purchase no longer qualifies | `EligibilityChange`: `RemovedFromSnapshot`, `ReferralExpired` with a prepared checkout | For a still-purchasable Event, start with proof of a positive fee. In `RemovedFromSnapshot`, keep the same unexpired visit and reprice after the latest saved catalogue omits the Event. The visit still wins and the fee is zero. In `ReferralExpired`, keep the Event in the latest saved catalogue and confirm the session has no other eligible visit. Reprice after the saved `eligible_until` has passed. The winner and fee both clear. Use the current snapshot ID, UTC time and saved expiry to prove the setup did not change in another way. |
| Preserve the referral through sign-in and repeat checkout | `BuyerSession`: `SignInDuringCheckout`, `RepeatInSameBrowser`, `FreshBrowserSameEmail` | Start with an eligible click in a guest session. For sign-in, continue that basket after signing into a test account. For a repeat, open the Event’s direct link and create a different basket within the original eligibility window. Both paths should save the original click as winner and the exact Organizer fee. A different browser with the same guest email and no click must save zero Bandsintown fee and no winner. Keep basket and Order IDs so the repeat and control can be distinguished. |
| Follow a tagged link into direct Widget checkout | One separate entry-point scenario | On the assigned Showpass host, open `/widget/tickets/events/purchase/<Event slug>/?click_id=<fresh ID>` in the top-level browser and finish the approved test purchase. Verify the saved platform is `psp_widget`, the winner matches the Event, and the matching Widget card produces the expected Organizer-paid fee. A top-level run leaves embedded cross-site Widget and native Mobile coverage open. |

Pending basket checks need approved read-only evidence for the same basket ID, native Event ID, Ticket Type, quantity, saved winner, `pre_tax_bit_charges`, `bit_charges_tax`, `bit_charges` and buyer total. When Discovery is under test, also record its charge and ordinary service fees before and after. For the final order, match each saved ticket line by Order ID, Event and Ticket Type and use the same fee and Organizer earnings checks as TC-6. These observations establish which price or referral changed. A paid order alone cannot prove an earlier cart calculation.

**Rate-card overlap needs a priority regression.** The recorded local selector result shows one standard card and one narrower Web-only card can pass activation readiness. With two eligible Organizer-paid cards for the same Web ticket, pricing drops the fee. The Finance display case can pass without exposing this. Use a pre-existing approved test fixture with independently confirmed card IDs and selectors and get the intended overlap handling confirmed before writing a pass expectation. There is no verified Beta purchase for this setup.

**Further checkout paths.** A Public attraction child that can still sell directly is a useful zero-fee purchase fixture because the catalogue excludes attraction children. A separate browser run is needed for each supported payment handoff such as Affirm. A provisioned Afterpay selector or Mobile selector alone does not establish a usable buyer entry point. A decline and retry case needs a test gateway that can provide both outcomes and saved payment evidence. Keep these visible as candidate or blocked coverage until their exact fixtures and supported paths are verified.

Source-backed comparison, no new Qase cases. Execution is **Not run**. [Late capture, replay and Discovery assertions](../../../web-app/apps/tickets/tests/api/user/baskets/test_api_user_based_basket_referral_context.py#L227) · [Expiry assertion](../../../web-app/apps/tickets/tests/api/user/baskets/test_api_user_based_basket_referral_context.py#L638) · [Fee and tax at quantity](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L904) · [Ineligible companion assertions](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L334) · [Bandsintown fee calculation inputs](../../../web-app/apps/core/models/abstract/fees.py#L1207) · [Checkout card selection](../../../web-app/apps/tickets/models/order_management/order_basket.py#L3321) · [Widget route](../../../showpass-frontend/packages/next-app/pages/widget/tickets/events/purchase/[eventSlug].tsx#L79)
