---
title: "Organizer and Venue \u2014 How to Test"
date: 2026-10-04
tags:
  - qa/bogo
status: Develop wizard and setup updated 2026-12-03. Not run.
---

# Organizer and Venue — How to Test

BOGO means **Buy One, Get One** in this guide. You start with a test Event that already sells **General Admission** tickets. The wizard creates a separate offer for that Event. You choose what the customer must buy, what gets discounted, and whether the customer types a code.

## Save and reopen a test offer

The **Organizer Tester** owns this Dashboard check. It saves a new inactive offer, then opens it again to make sure the settings were saved. Use the Organization's **Promote → Discounts** page.

### TC-4: Save and reopen a buy-one-get-one offer

**Title:** Dashboard - Discounts - Save and reopen a buy-one-get-one offer

**Description:** An organizer creates an inactive offer on an existing test Event. A customer would select two $20 General Admission tickets and enter a code to get $20 off after the offer is activated. Reopening the offer confirms its status, code, ticket selections, discount and checkout location.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the assigned test Dashboard with **Manage Events** for the test Organization, which must have the Events module.
* The setup record must identify the frontend build with the Discounts redesign and the backend build that supports saving BOGO offers. It must show `enable_discounts_redesign` ON for the selected Venue ID.
* Use one upcoming, one-time Event reserved for testing in that Organization. Have its name and date from the setup record. It has one ticket type, **General Admission**, at $20. These are individual tickets without assigned seats.
* Use a unique code beginning with `BOGOQA` followed by digits for this run. Use the code in the **Discount description** too so you can identify the new record.
* If the setup record is missing or you cannot match it to the test environment and Venue, mark the case **Blocked** before saving anything.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Dashboard → Promote → Discounts**. Select **Create discount**. Choose **Buy X, Get Y** and select **Next**. | Test Organization | **Buy X, Get Y** is available and opens the wizard at **Basic information**. If the option is absent with the verified setup, mark this step **Failed** and stop. |
| If the status at the top of the form is **Active**, open it and select **Deactivate**. | — | The status shows **Not active**. |
| On **Basic information**, select **Discount code** as the access method. Enter the code and **Discount description**, then select **Next**. | Your unique `BOGOQA` code. Description `BOGO checkout test` followed by the code. | **Customer buys** opens. |
| Set **Customer must buy** to **1**. Under **Select qualifying items**, set **Event Type** to **Single**. Use **Search event** to select the test Event by name and date. Check that **General Admission** is selected and select **Next**. | Existing test Event and its **General Admission** ticket | **Customer gets** opens. |
| Set **Get quantity** to **1** and enter **100** in **Discount Amount** with the **%** unit. Under **Select rewarded items**, set **Event Type** to **Single** and use **Search event** to pick the same Event. Check that **General Admission** is selected and select **Next**. | One **General Admission** ticket at 100% off | **Promotion limits** opens. |
| Leave the usage limits at **No limit**. Under **Accepted Locations**, leave **Online public checkout** selected and clear **Box office**. Select **Next**. | Online public checkout only | **Active dates** opens. |
| Leave the date and time fields blank and select **Next**. | No scheduled start or end | **Review** shows the correct code, one qualifying ticket and one reward ticket at 100% off. The same Event and **General Admission** appear under **Purchase requirement** and **Reward**. |
| Confirm the header still says **Not active** and select **Save** once. On **Discount Codes**, use **Search discount code** to find the new offer. | The exact new code | There is one new row for the exact code with type **Buy X, Get Y** and status **Not active**. |
| Select **Edit** from that row's menu. Use **Next** to go through the saved settings without changing them. | The same code and Event | **Basic information** has **Discount code** selected and shows the saved code and description. The status is **Not active**. **Customer buys** and **Customer gets** each show one **General Admission** ticket for the Event, with a 100% reward. **Promotion limits** shows **No limit** and only **Online public checkout**. The fields on **Active dates** are blank. |

**Postconditions:**

* Leave the new offer **Not active** and record its code and status. Exit without saving any further changes.

## Before handing over a test Event

For the checkout tests, an active offer must already exist. Use **Discount code** in the wizard for an offer that needs a code, or **Auto discount** for one that applies on its own. In either mode, find the offer in **Discount Codes**. For approved checkout setup, open its row menu, select **Activate**, and verify the row shows **Active** before handing it over. The wizard flag controls what the organizer can open. The pricing settings below control whether the customer receives the discount.

Give the Customer Tester one setup record for each offer. Use separate Events for the two modes so the automatic offer cannot affect the code test.

| Include in the setup record | Value for the starter cases |
| --- | --- |
| Test environment, Organization and Venue | Assigned test environment and Venue ID |
| Event and tickets | Regular public Event URL, Event ID and ticket type ID. **General Admission** is $20 and lets customers select one or two available tickets without assigned seats. |
| Saved offer | Offer ID, mode, active date window if set and online checkout allowed. The same ticket type qualifies and gets the reward. Buy 1, Get 1, 100% off and at least one reward available. No competing offer. |
| Activation | `enable_bogo_discounts` ON for both modes. Include the actual customer code for **Customer-entered code**. For **Automatic**, record the Venue's Standard or Premium plan, **Allow auto discount** and **Allow multi discounts** ON, `enable_multi_auto_discount` ON and the Venue ID in `multi_auto_discount_venue_ids`. |
| Ticket quantity changes during checkout | `enable_customer_basket_extend` ON for the Venue for the first two cases. Use the public Event URL. |
| Test purchase only | Approved test card, provider's test account and a verifier who can find all matching payments for the test customer. Use email delivery with an individual barcode per ticket. Supply the $20 ticket amount after discount, fees and tax from the saved pricing, final charge, and currency. |

If a setup record is missing, the affected test is **Blocked** at its first dependent step. [[03 Test Cases/Discounts/BOGO/Customer/00 Customer - How to Test#Start with these three tests on develop|Customer checkout cases]]

The wizard was added to frontend `develop` in SPW-20662. [Redesign Discounts management and add BOGO configuration](https://github.com/showpass/showpass-frontend/pull/7437)

## Beta theatre fixture

Verified December 14, 2026 in Showpass Beta, Organization **1859-qa-cad**. The Organizer Builder created **The Second Act — Improv Night (QA)**, Event **651566**, as a Draft with one **General Admission** ticket type, ID **1632169**. It is $20 CAD, has inventory of 40, allows one to four tickets per order, and stops sales at show start. The Draft Preview shows the cover and the saved one-night schedule for January 23, 2027, with doors at 7 p.m. and show at 7:30–9 p.m. Mountain time. The location is **Rapid Fire Theatre (QA reference)** at 10437 83 Ave NW in Edmonton. [Event editor](https://beta.showpass.com/manage/events/the-second-act-improv-night-qa/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/the-second-act-improv-night-qa/ticket-types/) · [Draft Preview](https://beta.showpass.com/preview/the-second-act-improv-night-qa/)

**Discount setup blocked.** The Organizer's **Buy X, Get Y** wizard was available. With **Event Type → Single** selected, searching **The Second Act** under **Customer buys → Search event** returned **No results found**. The Event remained Draft and the discount form was left unsaved. Publishing the Event as Hidden in Beta and activating a matching BOGO code are pending user approval. The checkout case was **Not run**.

### Expanded ticketing fixture

On December 14, 2026, I matched the renamed **The Second Act — Improv Night** to the same Draft, Event **651566**, in Beta **1859-qa-cad**. The Event still runs January 23, 2027, from 7:30 to 9:00 p.m. MT in Edmonton. The QA Lead approved Build Plan B1 before the saved changes. [Tickets](https://beta.showpass.com/manage/events/the-second-act-improv-night/ticket-types/) · [Current Draft Preview](https://beta.showpass.com/preview/the-second-act-improv-night/)

| Ticket type | Saved price and stock | What it gives QA |
| --- | --- | --- |
| General Admission **1632169** | $20 CAD, 40 | Original one-to-four-ticket comparison. Standard doors at 7:00 p.m. MT. |
| Group Admission **1632173** | $18 CAD per person, 24 | Online orders must select four to six. Draft Preview shows the minimum of four. |
| Priority Early Entry **1632174** | $32 CAD, 12 | Up to two per online order. Saved custom doors are January 23 at 6:40 p.m. MT. Show and scan times inherit the Event. |
| House Pass **1632175** | Free, 6 | **Sellers only**, with a limit of two per Box Office transaction. It is absent from the Draft Preview's ticket picker. |

Fresh ticket readback confirmed the three new types use electronic tickets. **Small Room Capacity** shares **28** across Group Admission and Priority Early Entry. **Edit pool** showed those two members, protected quantity zero on each, blank member maximums, and 28 available to share. The General Admission and House Pass types are outside the pool. Draft Preview showed the three customer ticket types and their fees separately from the base prices above.

**Important Info** in the Draft Preview shows the two arrival times. The **Order form** reopened with the saved post-purchase arrival message, and customer information collection still showed its existing settings. The Preview also displays inherited Organization contact copy for a different Event. [Important info](https://beta.showpass.com/manage/events/the-second-act-improv-night/legal/) · [Order form](https://beta.showpass.com/manage/events/the-second-act-improv-night/order-form/)

#### What this fixture can cover

- **Checkout and capacity.** Try three, four, six and seven Group tickets for the order-limit boundaries. Compare standard and Priority admission. A separate controlled run can fill the shared pool to 28 and compare its two members with General Admission.
- **Staff and fulfillment.** In a separate Box Office run, check the House Pass access and two-ticket limit. Use separately issued tickets if a later run needs to prove electronic delivery, transfers or check-in. Custom doors alone does not establish a scan restriction.
- **Promotions and selling options.** The same-Event upsell destination picker did not offer this Draft. With an eligible Event, compare a quantity-matched add-on, a ticket-replacing upgrade and a BOGO code on their own baskets. Each proves a different outcome. [Upsells](https://beta.showpass.com/manage/events/the-second-act-improv-night/upgrade-paths/?tab=upsell)
- **Other Event models.** Assigned seating needs a verified seat map and section allocations. Multi-date sales need separately dated occurrences. A package or membership needs its own included items or benefit rules. Use separate fixtures so the simple General Admission comparison stays useful.

The Event stays **Draft**. The three tickets, pool, and Event text were saved and reopened. Checkout, payment, actual delivery, and scanning were **Not run**.

## October planning and legacy discount check

The rollout and wizard detail below records the October source snapshot. Use the December case above for the current wizard.

### V1 delivery phases

Treat the project as phased work, as requested. **Backend V1** is automatic, internal-configuration, standalone tickets. **Organizer configuration delivery** adds Discounts Manage, guided setup and CRUD in SPW-20662–20666 / SPW-20743. **Buyer presentation delivery** is a separate area under SPW-19932. Broad discovery and product documents describe desired capabilities that may belong to another phase.

After the user's fresh pull, relevant source was re-read: HeaderActions still offers Discount Code, Bulk Discount Code and Auto Discount; AutoDiscountForm is a long form; organizer serializers have no nested buy_get_rule; BOGO is not an allowed serializer create type. Jira comments refer to another backend revision and a newer non-BOGO wizard. This is a local revision gap, not a confirmed deployed defect or a reason to stop backend V1 test design.

### October setup

The Organizer needs **Manage Events** for regular Discount management. A Bulk Discount Order is different: its write permission is **Manage Transactions** (manage_financials). BOGO CRUD's proposed permission is Manage Events, but its BOGO-only list filtering is a future contract not found locally. Transactions use Administer Transactions / View Transaction Totals; reports use Manage Reports.

Open Dashboard → Promote → Discounts. The October legacy case below checks the regular Discount Code form.

### When the BOGO wizard revision is supplied

Bind the actual fields/labels/defaults to source before writing executable Qase fields. The request's intended order is Basic information → Customer buys → Customer gets → Limits → Active dates / Locations → Review/save. Select one concrete event first. Buy and Get selectors are independent in the proposed CRUD contract; unsupported products/memberships and cross-event targets must not be represented as supported V1 choices.

The initial disabled default is a PRD requirement, not observed in a BOGO form here. Reuse and reopen one unused promotion; exercise Buy/Get/value save, independent selectors, Back preserving compatible state, Next validation, Cancel leaving saved values unchanged, and used-promotion edit restrictions only in the revision that implements them.

| Surface | Planned proof / status |
| --- | --- |
| Manage list | Tabs, active-tab create choice, search, filter, clear, pagination, empty/loading/error; edit, duplicate, activate/deactivate — current legacy checks; BOGO-specific actions Blocked on revision |
| Buy/Get wizard | Current/completed/upcoming steps; minimum 1 whole-number X/Y; empty, zero, negative, decimal, text and maximum boundary; missing targets — Blocked |
| Event/target selectors | Open/search/select/remove/clear, no result, loading/error, keyboard/Escape, event change resets invalid selections, independent Buy/Get sets — Blocked |
| Reward controls | Percentage 0/100/>100; fixed value 0/positive; at least one positive benefit; conditional inputs and preserved draft — Blocked |
| Limits | Blank/unlimited, zero, positive, invalid/negative/fractional; basket/customer/event/global semantics — backend coverage planned; wizard Blocked |
| Dates | Local date/time/timezone, end before start, equality boundary, omitted PATCH partner date, no forced future start — contract; wizard Blocked |
| Footer/review | Save/Cancel/Next/Back; disabled/saving/error/unknown outcome; reopen and no blind POST retry — Blocked |
| Responsive/translated/accessibility | Desktop/mobile layout, focus, keyboard, screen-reader names, translated labels/errors, no clipped footer — Blocked pending rendered wizard |

These are coverage charters, not copy-ready cases with invented fields. Canonical card notes below map every original Jira criterion. No public frontend change is implied by the Dashboard phase.

Read [[03 Test Cases/Discounts/BOGO/Organizer and Venue/SPW-20662-discounts-management]] → [[03 Test Cases/Discounts/BOGO/Organizer and Venue/SPW-20663-contract]] → [[03 Test Cases/Discounts/BOGO/Organizer and Venue/SPW-20664-wizard]] → [[03 Test Cases/Discounts/BOGO/Organizer and Venue/SPW-20665-persistence]] → [[03 Test Cases/Discounts/BOGO/Organizer and Venue/SPW-20666-rollout]]; proposed CRUD is [[03 Test Cases/Discounts/BOGO/Admin and Support/SPW-20743-organizer-api]].

## TC-L01 — Dashboard - Discounts - Save and reopen a regular discount without changing its behavior

**Title:** Dashboard - Discounts - Save and reopen a regular discount without changing its behavior

**Description:** Checks the currently implemented Discount Code form after nearby promotion work. Expected sections are code/details, amount and application, eligible items, limits, dates, Accepted Locations and Save. A saved description edit must retain eligibility and discount value.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* The Organizer has Manage Events in the selected venue.
* Select an unused regular Discount Code on one standalone ticket type, $5 applied to each ticket, and Online public checkout allowed. Record its code, description, selected event/ticket, limits, dates and locations.

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open Dashboard → Promote → Discounts. | Selected venue | Discount management and Create discount are shown. |
| Select Edit for the recorded regular code. | Recorded code | The existing form shows details, amount/application, eligibility, limits, active dates, Accepted Locations and Save. |
| Change Description. | Append a short distinguishable note to the recorded description. | Only the description is changed. |
| Select Save. | Same discount | The save succeeds. |
| Leave the form and reopen Edit for the same code. | Recorded code | The changed description persists and the recorded discount value, eligibility, dates, limits and locations remain unchanged. |

**Postconditions:**

* Restore the original description and reopen to prove restoration.
* No BOGO is configured by this case; no purchase or discount deletion is performed.
