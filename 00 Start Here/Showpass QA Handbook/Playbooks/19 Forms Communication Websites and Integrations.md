---
title: Test Organizer Forms Customer Messaging and Integrations
date: 2026-10-03
tags:
  - qa/system-handbook
status: Source-informed walkthrough; not an executed test result
---

# Test Organizer Forms Customer Messaging and Integrations

[[00 Start Here/Showpass QA Handbook/00 Index|Handbook index]] · [[00 Start Here/Showpass QA Handbook/12 Venue Client and Scenario Setup|Venue, client, and scenario setup]] · [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance|Source map]]

## What you are testing

The Organizer configures information or communication; the Customer sees the intended content and supplies required information; the Venue Employee can use the saved answers; the actual approved recipient or external service receives the promised result.

Preview, saved content, published website, queued email, delivered email, and processed integration update are separate outcomes.

## Event questions → checkout answers → Employee use

Prepare an isolated Event with one required order/attendee question and one optional question through its supported Order Form & Messaging settings. Record whether each answer belongs to the order, Customer, or individual Attendee; include two tickets with different Attendee answers where supported.

| Step | Action | Data | Expected result |
| --- | --- | --- | --- |
| 1 | As the Organizer, open Manage Events → Edit and configure the supported order/attendee questions. Save, leave, and reopen. | Required/optional questions, labels, choices and limits | Correct configuration persists; question scope and required status are retained. |
| 2 | As the Customer, begin purchase and check where questions are collected. At the configured stage, leave the required answer blank, then provide valid distinct answers. | Controlled Customer/Attendees; before/after payment stage | Missing required information blocks its intended submission; deferred collection does not incorrectly block payment; valid input is retained without mixing Attendees. |
| 3 | Complete the approved purchase and reopen the order. | Independent order reference | Answers are saved on the intended records alongside the correct issued items. |
| 4 | As a correctly authorized Employee, open the relevant order/attendee information or supported export. | Expected answer-to-person mapping | Answers are available where promised and assigned to the right person; restricted users cannot retrieve them. |

Test boundary length, whitespace, Unicode, commas/newlines, upload types/size where supported, and choices changing after an old basket exists. Test actual server rejection as well as client validation in the appropriate API layer. Do not guess that every form supports every field type.

### Paid order → unfinished information → Customer returns → Employee uses answers

Use an Event with the actual enabled post-purchase collection flags and supported question setup. Prepare two different Attendees and record purchaser-level versus per-ticket questions; use Package children only when their actual collection rules apply.

1. As Customer, complete one approved test purchase. Observe the required information stage and the saved paid order separately. Do not claim all information is complete because tickets or a receipt exist.
2. Leave the information stage without completing it. Return through the actual receipt/order link or My Orders. The original order remains recoverable; no new payment is requested merely to answer questions. Record the actual incomplete-state presentation and available controls.
3. Attempt full form submission with a visible required answer missing. Expect a clear field error and no completed-information claim. In a separate supported partial-edit/API test, saving some valid answers may leave the order pending; a successful partial save is not complete submission.
4. Supply distinct valid answers for each Attendee and the purchaser-level questions. Save and reopen from a fresh view. Compare answers per person, complete/pending state and names on issued tickets; compare regenerated wallet names if that path is promised.
5. As a permitted Venue Employee, inspect the same information and the actual relevant export. Confirm answers match the intended order/person and no unrelated Customer's information is exposed.
6. On independent orders, check Customer edits after Event end, Check In and during Transfer against the actual locks. Staff corrections and recipient-held ticket information have different permitted scopes; do not assume identical controls or access to shared purchaser answers.
7. Change the Event's question requirements after an earlier paid order exists. Compare old and new orders: the earlier paid requirement snapshot must not silently adopt the new setup. A historical missing snapshot needs explicit unavailable/pending handling, not invented answers or a false completion result.

Backend response edits do not change billing/shipping, payment, purchaser identity or delivery recipient merely because an Attendee field changed. A later answer edit updates serialized information but does not itself establish a new outbound webhook event. If an external service requires updated answers, trace and test its actual supported update mechanism rather than assuming the original purchase webhook runs again.

## Email configuration → actual Customer delivery

1. As Organizer, configure the supported Venue/Event/Membership email customization: actual available subject, reply-to, message, branding or banner fields.
2. Save and reopen. Use preview to check content/layout, but label it preview-only.
3. Complete the relevant real test purchase/booking/adjustment and inspect the actual email in the controlled recipient inbox.
4. Compare recipient, Event/date/timezone, Customer versus Attendee name, Membership/Package composition, amounts, branding, language, and actual link destinations.
5. Follow the delivered ticket/account links. Correct-looking text is insufficient if the recipient cannot obtain the purchased items.
6. Change a supported override in an independent scenario and test actual inheritance/fallback. Venue, Event, Membership Group, basket customization, and branding do not all resolve identically.

Repeated resend should follow the actual policy, not create new admission. For a controlled send failure, distinguish whether the order succeeded and whether notification recovery is safe; never retry payment simply because email is missing.

## Website and external-integration journey

| Stage | Concrete check |
| --- | --- |
| Organizer edit | Save/reopen supported website/integration settings; preserve unrelated configuration and secrets. |
| Publish | Open the actual owned published destination; compare with preview and intended visibility/cache behavior. |
| Customer action | Follow the intended Event/Product/Membership/Guestlist link and complete the relevant supported flow. |
| External handoff | Inspect the approved test endpoint/provider record for the correct unique business identity and allowed data. |
| External processing | Verify the downstream system applied the update, not merely that Showpass sent a request or received an HTTP success. |
| Failure/retry | In a sandbox, delay/fail/repeat the update; verify visible status, allowed retry, deduplication, and no loss of successful local work. |

## How a ticket buyer joins the Organizer’s Mailchimp audience

The Organizer selects one audience for their connected Mailchimp account. At public checkout the purchaser chooses whether to subscribe to the Organizer. Showpass uses the email on the basket and the Mailchimp settings for the Venue taking payment. A purchaser buying two tickets for two people gives rise to one purchaser email to sync. The purchase receipt and the marketing audience member are separate records. Mailchimp sends any later marketing campaign. [Cached Help Centre guide](https://help.showpass.com/hc/en-us/articles/6501056838423-Organizer-integration-guide-Syncing-ticket-buyer-emails-to-Mailchimp)

| Proposed check | What to verify |
| --- | --- |
| Organizer setup | In the Organizer Dashboard open Organization → Integrations → Mailchimp settings. Under **Audience sync**, select an **Audience**, save and reopen. Compare the saved audience with the approved test audience at Mailchimp. |
| Customer identity and consent | Complete two test orders with separate, previously unused, non-company purchaser emails. Opt one purchaser in and leave the other opted out. Use an attendee email different from each purchaser’s. For the opted-in basket, expect a request for that purchaser’s email in the payment Venue’s audience. Expect no subscriber request from the opted-out basket or for either attendee. Each buyer should still get their own order. |
| Repeat or missing setup | With a simulated provider, process the opted-in basket twice. Both requests should address the same audience member. Repeat with no selected audience or no basket email and expect no member request. For a purchaser name, the service prefers the linked user’s first and last names, then the checkout fields, then the name on the ticket, separately for each name part. |
| Provider receipt | In an approved test audience, look up the opted-in purchaser after the sync and verify their email, name and subscribed status. Look up the second purchaser and both attendee emails as negative controls. Record the order references, audience and observed member result. An order confirmation alone leaves audience membership unverified. |

The cached guide warns that extra required fields in the audience can stop a sync. The current client sends `skip_merge_validation` with the member request. An audience with a required custom field is therefore a provider compatibility check. Verify the member in that audience before treating the guide’s warning or the client’s setting as the outcome.

**Source and status.** Proposed checks, not run. Backend `ee602aa231cb`, `apps/tickets/models/order_management/order_basket.py` (queues the task after the database transaction commits), `apps/venues/services/marketing/subscribe_basket_customer_to_venue_mailchimp.py` (identity and consent), `apps/integrations/models/provider_configuration.py` (destination) and `apps/core/mailchimp/clients.py` (`add_customer_to_venue_list`). Frontend `19ae62e87b5b`, under `packages/core/src/app-contexts/`, see `dashboard/features/organization/integrations/ui/pages/MailchimpSettingsPage.web.tsx` (save audience) and `public/shared/checkout/components/steps/payment/components/PurchaserInfoSection/PurchaserInfoSection.web.tsx` (save purchaser consent).

## Senior-QA variations

Old/new form clients, mobile keyboard and accessibility, partially saved edits, refresh/back, required-field changes during checkout, Event versus Venue override, purchaser different from Attendee, transfer after email, localization/timezone, marketing consent, permission scope, cache invalidation, and webhook messages arriving out of order.

Use owned websites, approved inboxes and sandbox endpoints only. Do not send test marketing or transactional content to real Customers. Preserve the first order/job reference and mask personal information in evidence.

For every sale, account for enabled analytics, Customer/profile synchronization, referral notifications, abandoned-cart suppression, external admission/booking and outbound webhooks using [[00 Start Here/Showpass QA Handbook/14 Checkout and Post-Purchase Coverage|the purchase completion checklist]]. Check opt-out behavior against the specific channel; consent controls are not universal across all services. Provider payment callbacks are not proof that the Organizer's external system received its purchase update.

**Source route:** B24, B25–B27 and the affected backend form/integration owner in [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance|the source map]]. Transactional previews use dedicated builders; they are not the normal send path. Generic integration instructions must be bound to that integration's current payload, authentication, retry, and processing contract before execution.

## Source-backed cautions and automation reference

**Business risk:** required customer information is lost, branding/content differs after saving, tickets/emails reach the wrong person, or third-party updates stop while the initiating request succeeds.

**Automation:** Playwright form round-trip and approved inbox/download/endpoint evidence where feasible; backend validation, serialization, authorization, webhook retry/deduplication. Transactional email previews use their own builders and do not prove actual delivery. Source route: B24; affected frontend forms/website/integration callers.

## Organizer Info coverage reference

2026-10-16: [[03 Test Cases/Organizations/organization-settings-qase-test-cases#Legacy-tab audit — 2026-10-16; finance cases published|Legacy Organizer Info tab audit]] maps all15 visible tabs plus conditional entries, with focused finance candidates and duplicate-preservation decisions. The approved finance changes are **published and readback verified, not executed**: five enhancements,18 new cases SPT-5517–5534 and two unchanged-content moves. Count legacy business functions as well as new sidebar destinations; related cases elsewhere do not establish a matching folder, navigation or full tab behavior. Reuse existing payout, refund-text and checkout calculation cases rather than copying them. The hierarchy now uses Finance → Custom Fees1180 / Fee Settings1181 and Organization → Settings → Payment Details and Authorization1182 / Shipping & Fulfillment1183. Existing cases were moved rather than copied. The note retains the earlier Dashboard Custom Fees access finding and unresolved migrated Customer Pays requirement; saved definitions do not resolve those parity gaps.

2026-10-17: [[03 Test Cases/Organizations/organization-settings-qase-test-cases#Embedded Organization — migration coverage and suite alignment, 2026-10-17|Embedded Organization migration audit]] published15 cases SPT-5680–5694 and enhanced8 existing cases; full-field readback verified the approved23-case batch and reuse of suite1162 as Enabled modules → Transfers. All21 visible menu destinations reuse existing owners. Workday’s22 organization fields now have parameterized save/clear, discard, HTML-rejection and separate replacement-access definitions; Analytics reuses5449 for minimum-role contexts and adds5694 for denied editing/token exposure. Definitions are published, not executed; Workday replacement access, Analytics role intent and downstream accounting/integration proof remain open.
