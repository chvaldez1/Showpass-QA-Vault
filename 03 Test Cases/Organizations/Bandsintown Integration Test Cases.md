---
title: Bandsintown Integration Test Cases
date: 2026-11-30
tags:
  - qa/test-cases
---

# Bandsintown Integration Test Cases

**Owner** Organizer Tester. **Supporting tester** Guest Tester for the public Event link and checkout. **Execution** Not run. **Revision** 4.

Bandsintown lists eligible Showpass Events and links fans to Showpass for tickets. The Organizer accepts the costs before sharing starts. On a qualifying purchase, Showpass deducts the fee from the Organizer’s earnings and keeps the buyer’s charge the same.

`bands_in_town_enablement` is a **Django Waffle feature flag**. Its effective value for the employee and selected Organization controls whether the Bandsintown card appears. **Enabled** on the card is a separate, saved Organization setting (`bands_in_town_integration_enabled`).

| Proof | Cases |
| --- | --- |
| Acceptance, cancellation, saved Organization state and access | TC-1 to TC-3 |
| Public catalogue visibility, native Event and ticket data, and direct link | TC-4 |
| Valid and invalid click capture, replay and retention | TC-5 |
| One fee against the referred Event, unchanged buyer charge and saved order values | TC-6 |

## Dashboard → Integrations → Marketplace

### TC-1: Enable Bandsintown only after accepting the fees

**Title:** Dashboard - Bandsintown - Enable sharing only after accepting the fees

**Description:** Verify that an Organizer sees what they are agreeing to, can cancel without enabling sharing, and sees Enabled after accepting and reopening the Organization’s integration.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

**Employee and rollout**

* In an isolated non-production Showpass environment, use an approved test Organization that can stay enabled after the test. Sign in as an employee with **Manage Integrations** to open Marketplace and **Manage Organization Info** to enable sharing. Complete any required sign-in verification.
* **Waffle feature flag** `bands_in_town_enablement` = ON. Ask the person who manages rollout for the effective value in your test environment for this employee and Organization. The flag controls whether the card appears in Marketplace.

**Organization and fees**

* **Saved Organization setting** Bandsintown participation = OFF. In **Integrations → Marketplace**, the **Bandsintown** card must offer **Enable Bandsintown**. A missing card does not tell you whether participation is OFF.
* **Fee configuration.** Ask the test environment owner for an active Organization with no existing Bandsintown fee or rate cards. A rate card sets which purchases a fee applies to and how much it costs. Showpass creates the standard fee and rate card when you accept. If setup is unconfirmed, record **Blocked** before accepting.

**Postconditions:**

* Record the Organization and saved status. Leave the disposable Organization enabled and use a fresh OFF Organization for a repeat.

**Tags:** dashboard, organizer

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Integrations → Marketplace**, then click **Enable Bandsintown** on the **Bandsintown** card. | Confirm the selected Organization. | **Enable Bandsintown** opens. The disclosure says qualifying Bandsintown fees are additional to existing Showpass fees, sharing includes all eligible Events, stopping participation requires contacting Showpass, and fees may continue for previously shared Events. |
| Click **Cancel** and reload **Marketplace**. | Same Organization. | The dialog closes. After reload, **Enable Bandsintown** is available and **Enabled** is absent. |
| Reopen **Enable Bandsintown** and click **Accept and enable** once. | Same Organization. | The dialog closes and the card shows **Enabled** and **Bandsintown is enabled for your organization.** |
| Reload **Marketplace** and focus the information icon on the **Bandsintown** card. | Same Organization. | **Enabled** persists. The icon says **Please contact the Showpass team to disable this.** The card offers no control for turning off participation or choosing individual Events. |

### TC-2: Keep sharing off when two applicable fee rate cards conflict

**Title:** Dashboard - Bandsintown - Keep sharing off when applicable fee rate cards conflict

**Description:** Verify that accepting the disclosure cannot enable Bandsintown for an Organization whose Bandsintown fee has two applicable purchase rate cards.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

**Employee and rollout**

* In an isolated non-production Showpass environment, use an approved test Organization and an employee with **Manage Integrations** and **Manage Organization Info**. Complete any required sign-in verification.
* **Waffle feature flag** `bands_in_town_enablement` = ON. Ask the person who manages rollout for the effective value for this employee and Organization in the test environment.

**Organization and fees**

* **Saved Organization setting** Bandsintown participation = OFF. In **Integrations → Marketplace**, the **Bandsintown** card must offer **Enable Bandsintown**.
* Ask the test environment owner for a prepared Organization with **one active Bandsintown fee and two rate cards** that apply to the same purchases. The two rate cards are saved fee rules. Request the two card IDs and the values below. A missing fee or card can be created during normal activation, so the two matching cards must already exist. If this setup is unconfirmed, record **Blocked** before accepting.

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

* **Saved Organization setting** Bandsintown participation = OFF for each test Organization. With the flag ON and the manager permissions below, verify this by finding **Enable Bandsintown** in **Integrations → Marketplace**. For an Organization where the flag hides the card, get the saved participation value from the test environment owner.
* Each session needs the **Manage Integrations** employee permission and any required sign-in verification. Ask the person who manages rollout to confirm the effective **Waffle feature flag** value for each employee and Organization combination below.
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

## Catalogue and public Event links

### TC-4: Export only eligible Events with their own dates, tickets and links

**Title:** Web Public - Bandsintown - Export only eligible Events with their own dates, tickets and links

**Description:** The catalogue is the list Showpass makes available to Bandsintown. Check that it shows the correct performers, tickets and links for eligible Events, including sold-out dates. Hidden Events, recurring parent records and Organizations that haven’t enabled sharing should be absent.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

**Organizations and test host**

* Get an isolated Showpass test URL approved for the catalogue request. Opening this API can save a list of eligible Event IDs that Showpass uses when calculating fees.
* In the participating Organization, **Integrations → Marketplace → Bandsintown** shows **Enabled**. For the second Organization, ask the test environment owner to confirm saved Bandsintown participation = OFF. The rollout flag controls the card’s visibility, so a missing card is insufficient proof of OFF.

**Events and Ticket Types**

* Ask the person preparing test data for the five Event records below. Open them from **Dashboard → Build → Events → All events**. Use **Manage → Basic info** for **Headliner(s)**, **Event Date & Time**, and **Discovery → Visibility**.
* In **Manage → Tickets**, edit each Ticket Type to check price, inventory and **Basic info → Visibility**. If **Override sales times** is active, check **Sale ends on** in that section. Otherwise verify the default sale end from the prepared data.
* Ask the test environment owner to confirm all four individual Events are future and published with Event status **Active**, a defined start and end, no Event password and an unexpired sale end. Verify Event **Visibility** is **Public** except for the Hidden Event. Record each Event ID, slug (the last part of the Event URL), name, schedule, timezone, Organization, location and performers. Record each Ticket Type ID, name, base price and remaining inventory.

| Record | Required values |
| --- | --- |
| Music Event | Participating Organization. One standalone **Music** Event with an artist in **Headliner(s)**, one **Public** Ticket Type with stock and one **Hidden** Ticket Type. The Event opens its own Showpass page. Ask the test environment owner to confirm the stored Event inventory result `public_inventory_sold_out=false`. |
| Comedy date | Participating Organization. One generated date of the recurring **Comedy** Event below. It uses the parent’s comedian because it has no comedian of its own. Its start, URL slug, public Ticket Type ID and price differ from the parent’s. Its public tickets are sold out with the sale still open. Ask the test environment owner to confirm the stored Event inventory result `public_inventory_sold_out=true`. |
| Comedy parent | The recurring series record that generated the Comedy date. It has a named comedian under **Headliner(s)**. Record its separate Event ID. |
| Hidden Event | Participating Organization. A standalone future **Music** Event with a named headliner, **Hidden** Event visibility and one **Public** Ticket Type in stock. |
| Non-participating Event | The second Organization. A standalone future **Music** Event with a named headliner, **Public** Event visibility and one **Public** Ticket Type in stock. The Organization has saved Bandsintown participation OFF. |

**Postconditions:**

* Record the matched IDs and redacted catalogue responses. Leave the Event fixtures as prepared.

**Tags:** public, events, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In Postman, send the GET request. Open the URL in `next` for each additional page. Stop when `next` is `null`. | `GET https://<test-host>/api/public/events/bands-in-town/?page=1&page_size=20`. Header `Accept` = `application/json`. Disable the cookie jar and set Authorization to **No Auth**. | Each page returns **200 OK**. Event IDs (`item_id`) increase in `results`. Music Event and Comedy date each appear exactly once. The Comedy parent, Hidden Event and Non-participating Event IDs are absent across all pages. |
| Match the Music Event and Comedy date to the recorded Event and Ticket Type values. | `item_id` is the Event ID. `starts_on` and `timezone` identify the date. `venue` is the Organization, `location` is the Event address, `artists` lists performers, `sub_items` lists ticket data, and `frontend_details_url` is the Event link. | Each row has the correct name, date, timezone, Organization, location and URL. Music Event shows its artist, public Ticket Type and `sold_out=false`. Its hidden Ticket Type is absent. The Comedy date shows `sold_out=true` and the parent’s comedian as `type=person`. Its ID, date, URL and Ticket Type belong to the Comedy date. Each public ticket shows the recorded ID, name, base price and inventory. |
| Open the Music Event’s `frontend_details_url` in a signed-out browser. | Compare the destination with the saved Music Event slug and name. | The direct Showpass Event page opens for the Music Event and shows the recorded Event name and date. |

### TC-5: Capture a guest’s Bandsintown click without restarting its eligibility window

**Title:** Web Public - Bandsintown - Capture and replay a guest referral without extending its eligibility

**Description:** `click_id` is a value added to a Showpass Event link to identify the Bandsintown referral. Check that the link opens the right Event, Showpass saves the click in a browser cookie, and reusing the same click keeps its original dates. An invalid click should return a validation error without setting the cookie.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

* Use an approved HTTPS Showpass test site. Get one published, public Event with no password or automatic redirect. Record its name, numeric Event ID and direct Showpass link without a `?` or query parameters.
* Open a fresh signed-out browser session. Use a clock synchronized with the test environment and record times in UTC. To make two test click IDs, replace `<unique>` in `qa-bit-<unique>-a` and `qa-bit-<unique>-b` with the same unused value, such as your initials and the current UTC date and time without spaces.
* In Postman, disable the cookie jar and set Authorization to **No Auth**. Sending the POST creates or reuses the test record for this click.

**Postconditions:**

* Close the guest browser session and clear the test host’s cookies from Postman. Keep only redacted evidence for the synthetic referrals.

**Tags:** public, guest-user, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Note the current UTC time, then open the Event URL with the first `click_id`. In Chrome Developer Tools, open **Application → Cookies** and select the test site. | `<Event URL>?click_id=qa-bit-<unique>-a` | The recorded Showpass Event opens. The `bit_click_id` cookie contains the first test click ID and is **Secure**, **HttpOnly** and **SameSite=Lax**. |
| In Postman, record the current UTC time a few seconds before sending the request with the first click ID. Send the same request again a few seconds later. | `POST https://<test-host>/api/public/analytics/referrals/capture/`. Header `Content-Type` = `application/json`. Body → **raw → JSON**. Enter `{"source":"bandsintown","click_id":"qa-bit-<unique>-a","landing_event_id":<Event ID>}` with your first click ID and the numeric Showpass Event ID. | Both responses return **200 OK** with the same dates. `captured_at` is at or after the browser start time and before the time you noted before sending from Postman. `eligible_until` is 7 days after capture. `retain_until`, the date through which Showpass keeps the referral for matching, is 30 days after capture. |
| Send the same request with the second valid click, then send it again with an invalid click. | First use `qa-bit-<unique>-b`, then use `qa bit invalid` with spaces. Keep the same Event ID. | The second valid click returns **200 OK** with a later `captured_at` and its own 7-day and 30-day windows. The invalid click returns **400** for `click_id`, with no `Set-Cookie` for `bit_click_id`. |

## Public checkout and saved order

### TC-6: Deduct the Bandsintown fee only from the referred Event’s Organizer earnings

**Title:** Web Public - Bandsintown - Save the Organizer-paid fee only on the referred Event

**Description:** Buy the same two tickets in two separate guest orders. Open Showpass directly for the first order and use a Bandsintown test link for one Event in the second order. Check that the buyer pays the same amount both times and the Organizer pays the fee only for the referred Event.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

**Preconditions:**

**Organization and access**

* Use an isolated HTTPS Showpass test site, an approved test card and test guest contact values for **Full name**, **Email address** and **Phone number**. Ask the test environment owner to confirm that completed test orders are routed to an approved Bandsintown sandbox receiver or that conversion delivery is unconfigured.
* **Saved Organization setting** Bandsintown participation = ON. The **Bandsintown** card shows **Enabled** under **Integrations → Marketplace**.
* **Saved Organization setting** Allow guest checkout (`allow_guest_checkout`) = ON. In Postman, send `GET https://<test-host>/api/public/venues/<Organization ID>/` with `Accept: application/json` and **No Auth**. Check for **200**, the correct `id` and `allow_guest_checkout: true`. The checkout option is **Continue as guest**.
* Use two fresh signed-out browser sessions for the orders. To read them afterward, use a separate employee session for the same Organization with **Administer Transactions** and any required sign-in verification. Record the Organization ID.

**Events and tickets**

* Get two published, **Public**, standalone Events in the same Organization and on the same HTTPS host. Each needs one differently named, paid **Public** General Admission Ticket Type on sale with at least two tickets remaining.
* Open both Events from **Dashboard → Build → Events → All events**. In each Event’s **Manage → Basic info → Event details → Advanced event details**, check **Purchase button text = Buy Tickets**.
* **Saved Ticket Type setting** Enable waitlist = OFF. In **Manage → Tickets**, edit each Ticket Type and check **Waitlist → Enable waitlist**. If the Waitlist tab is hidden, ask the person who prepared the tickets to confirm it is off for both Ticket Types.
* **Saved Event setting** `single_event_purchase_only` = false or unset on **both** Event IDs. This lets the two tickets share a cart. Get each value from the person who prepared the Events.
* Record the Event names, IDs, direct URLs with no query string, Ticket Type names and currency. Choose one as **Event A** and make an unused test `click_id` such as `qa-bit-` followed by your initials and current UTC date and time without spaces. Call the other **Event B**. Only the second order uses the click ID, and only for Event A.
* Keep prices, payment type and ordinary fees the same across the two orders. Use no discounts, donations, upgrades, delivery charges, payment plan or Discovery referral.

**Expected amounts and catalogue record**

* Ask the test environment owner for the timestamp of the latest **catalogue snapshot**, the saved list of Event IDs used to decide whether a fee applies. Have them confirm it contains both Event IDs. An Event can appear in the current catalogue before it appears in this saved list.
* Ask the person who prepared the fees for four amounts to compare before purchase: the buyer’s total for both tickets, the positive Bandsintown fee **before tax** for one Event A ticket, the positive **tax on that fee**, and **fee plus tax**. Use a confirmed test rate and tax for that Organization. Record **Blocked** before buying if the environment, saved setup or expected amounts are unconfirmed.

**Postconditions:**

* Record both order references and the two Event line IDs per order. Use the agreed test-order retention or cleanup plan. Close the guest sessions and keep only redacted order evidence.

**Tags:** public, fees-taxes, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In the first guest session, open Event A’s direct URL. Click **Buy Tickets**, set quantity to **1** and wait for the ticket to appear in the basket. Open Event B’s direct URL in the same tab, click **Buy Tickets**, set quantity to **1** and click **Checkout → Continue as guest**. | One ticket per Event. | Checkout lists one correct ticket for each Event and the prepared buyer total. Stop before payment if either line or total differs. |
| Enter **Full name**, **Email address** and **Phone number**, then click **Continue**. Pay using the approved test card and click **Complete transaction** once. | Use the approved test contact and test inbox. | **Order confirmed** displays an **Order ID**. Record it and the final total. |
| In the second guest session, open Event A with the synthetic click. Repeat the two checkout steps with the same tickets and test contact, opening Event B’s direct URL in the same tab. Stop before payment if either ticket or the total differs. | `<Event A URL>?click_id=<synthetic ID>`. Event B’s URL has no query string. | Checkout lists the same two tickets and buyer total as the direct order. **Order confirmed** displays a different **Order ID**. |
| In the signed-in employee browser, open the saved-order URL once for each **Order ID**. Use the existing Dashboard session. | `GET https://<test-host>/api/venue/<Organization ID>/financials/invoices/<Order ID>/`. The **Order ID** from checkout goes in the URL. | Each returns **200 OK** with the expected Order ID in `transaction_id` and Organization ID in `venue_id`. Record the response’s numeric `id` for the next step. `final_amount` is the buyer’s total and must match both times. On the referred order, Organizer earnings (`amount_earned`) are lower and the company-side order amount (`amount_company_earned`) is higher by the expected fee plus tax. |
| In the same employee browser, open the URL for the ticket lines for each order. Under `results`, match the two ticket lines by `event.id` and Ticket Type description. | `GET https://<test-host>/api/venue/<Organization ID>/financials/invoices/items/?invoice=<numeric invoice id>`. Use the numeric `id` from the saved-order response. `venue_internal_fees_stat` lists the fees saved against that line. | Each returns **200 OK** and one ticket for A and one for B. The direct order has no Bandsintown fee or fee tax. In the referred order, only A has one `fee_type=bands_in_town_fee` row and one `fee_tax_type=bands_in_town_fee_tax` row. Both have `is_matched=false` and the expected pre-tax fee and tax in `fee_value`. A’s Organizer earnings (`amount_earned_stat`) are lower by the fee plus tax and its buyer charge (`final_amount`) is unchanged. B’s earnings stay the same and it has no Bandsintown fee or fee tax. |

## How to check the rollout and permissions

- To check the flag yourself, open Marketplace and wait for it to load. In the browser’s **Developer Tools → Console**, choose the frame with `/dashboard/integrations/embed/` in its URL. In the legacy **Settings → Integrations** page, use the top frame. Run `window.waffle?.flag_is_active('bands_in_town_enablement')`. This read-only command returns the value the card uses. `true` means ON and `false` means OFF. For `undefined`, ask the person who manages rollout to confirm the value. [Feature flag name](../../../web-app/apps/core/flags.py#L20) · [Dashboard flag check](../../../web-app/apps/main/static/src/dashboard/integrations/controllers/IntegrationsController.js#L158)
- The person setting up employee access can find the employee’s assigned role under **Organization → Team → Employees** and check the role under **Team → Permissions**. Marketplace access and permission to enable Bandsintown are separate employee permissions. [Team navigation](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/organization-routes.ts#L135)

## Source and release follow-up

- **Activation and access.** The backend verifies fee readiness inside the activation transaction. The rollout flag gates the Organizer UI. Existing source tests cover same-Organization permission denial, cross-Organization denial and repeat activation. Organizer disablement is unavailable in this UI. Backend source has no separate consent record. Jira and the disclosure mention possible fees after disablement. This revision requires participation to be active when calculating a new fee and preserves completed charges. Confirm intended post-disablement fee policy on the candidate before testing it. [SPW-21204](https://showpass.atlassian.net/browse/SPW-21204) · [SPW-21447](https://showpass.atlassian.net/browse/SPW-21447) · [Activation service](../../../web-app/apps/venues/services/bands_in_town/feature_enablement.py#L63) · [Permission tests](../../../web-app/apps/venues/tests/bands_in_town/test_feature_enablement.py#L245) · [Fee eligibility](../../../web-app/apps/analytics/services/referrals/attribution.py#L17) · [Dashboard integrations page](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/organization/integrations/ui/pages/IntegrationsPage.web.tsx#L14)
- **Catalogue history.** The reviewed code saves the whole eligible ID set before pagination, at most once an hour. The GET still serves current Events while fee calculation uses the latest saved snapshot. The Jira description still specifies one snapshot per returned page. Verify the governing contract with the release owner for the candidate. Prove partner pickup with an approved Bandsintown listing or ingestion record for the same Event ID. [SPW-21205](https://showpass.atlassian.net/browse/SPW-21205) · [Catalogue query](../../../web-app/apps/tickets/queries/event_management/bands_in_town.py#L14) · [Serializer](../../../web-app/apps/tickets/api/public/serializers/bands_in_town.py#L25) · [Snapshot manager](../../../web-app/apps/integrations/managers.py#L16)
- **Referral and fees.** A first-party cookie records the referral click. A matching, unexpired server-session visit, current participation and supply snapshot membership are required to charge the native Event. At seven days the visit is no longer fee-eligible even if retained. Source tests cover the exact boundary, expired and unrelated visits, unsupplied Events, eligible platform/payment selectors, and refund and itemization behavior. Those variants have no manual execution evidence here. [SPW-21206](https://showpass.atlassian.net/browse/SPW-21206) · [SPW-21207](https://showpass.atlassian.net/browse/SPW-21207) · [Public capture](../../../showpass-frontend/packages/core/src/app-contexts/public/features/event-detail/adapters/capture-event-referral.server.ts#L14) · [Fee isolation tests](../../../web-app/apps/financials/tests/services/fees/test_bands_in_town_fee_isolation.py#L240) · [Organizer invoice and line API](../../../web-app/apps/financials/api/venue_based/serializers/invoices.py#L240)
- **Conversion and reconciliation.** The fresh backend pull includes the conversion callback from merge `2565a46013`. An eligible purchase can queue a report to Bandsintown. An approved sandbox receiver is required to verify delivery and retries. Provider acceptance, callback replay, reconciliation and Domo reporting remain pending. [Implementation epic SPW-21203](https://showpass.atlassian.net/browse/SPW-21203) · [SPW-21210](https://showpass.atlassian.net/browse/SPW-21210) · [SPW-21214](https://showpass.atlassian.net/browse/SPW-21214)

Setup reviewed against the fresh pull, backend `5c1a47288d` and frontend `1c325f5a56`. The November 13 vault digest verified no exact saved Qase match for the catalogue or capture. Current Qase inventory is unverified. [[02 Feature QA/Branch Digests/2026-11-13-release-36.39.0|November 13 release digest]]

## Draft review

**Ready to use** was the QA Lead’s decision on the six written cases in Revision 3. Backend Master, Frontend Master and Guest Tester verified the source paths and proof. Release Engineer checked the cases against the original coverage concerns. Qase Police confirmed each case could be read on its own. The local Qase parser accepted all 20 steps across the six drafts. Execution is **Not run** and the drafts are unpublished.

QA Lead and Qase Police marked Revision 4 **Ready to use** after checking the setup and wording in all six cases. Source reviewers checked the settings and screens against the fresh pull. Release Engineer verified that the comparison checks still prove the same outcomes and that the checkout case accounts for the new conversion callback. Execution remains **Not run**.
