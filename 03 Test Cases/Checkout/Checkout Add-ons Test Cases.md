---
title: Checkout Add-ons Test Cases
date: 2026-12-09
tags:
  - qa/test-cases
  - qa/checkout
status: Ready to use. Execution not run.
---

# Checkout Add-ons Test Cases

**Owner:** Customer Tester. Organizer Tester owns saved setup evidence. Guest Tester supports the eligible Widget or signed-out start.

**Goal:** Verify every offer family in the checkout wizard and the outcomes that change what a buyer gets or pays. Start at an editable checkout with a base ticket or Membership and finish at Review, with a single planned paid test that follows the order through issuance. Each case is **Not run**. Use a named authorized environment and fixture on execution.

This suite covers the checkout wizard's **Add-ons** step. The Event page's separate **Add-ons** popup, **My Orders** post-purchase extras, payment-method recovery, package component selection, Box Office checkout and native screens outside the purchase WebView are separate journeys. The widget cases cover the wizard where the host actually embeds it.

## Draft cases

### TC-1: Public Checkout - Add-ons - Skip the step only when the basket has no offers

**Title:** Public Checkout - Add-ons - Skip the step only when the basket has no offers

**Description:**

Verify the wizard reaches Review with the same ticket whether it skips an empty Add-ons step or the buyer chooses to continue past an optional offer.

Run both scenarios in fresh carts. `NoOffers` checks the automatic skip. `OptionalProduct` checks that a displayed offer stays optional.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Prepare two published Events in an approved test Organization. For `NoOffers`, the Organizer supplies an Event ID with no charity, no checkout Product applicable to its Ticket Type, no linked ticket offer, and no eligible recommended Event. For `OptionalProduct`, supply an Event ID and Ticket Type with one active, in-stock ordinary Product eligible in **Products → Availability → Checkout add-ons**, and the other offer types absent.
- Record each Event's page/date, exact base Ticket Type, and independently expected ticket-only total and currency. Name the Product for OptionalProduct. Use a signed-in Customer, a fresh cart per run, one paid GA ticket, and the assigned Event page for the selected scenario.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, public

**Parameters:**
Scenario: NoOffers, OptionalProduct

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Follow the selected scenario to **Review**. | NoOffers: allow checkout to load. OptionalProduct: leave quantities at zero and use **Continue**. | NoOffers goes directly to Review with no blank Add-ons step. OptionalProduct shows its prepared Product and proceeds when skipped. Review contains the original ticket and no add-on in both runs. |
| Compare the ticket and total on Review with the fixture's prepared ticket price and charges. | One GA ticket and its expected total | The correct Event, Ticket Type, quantity and ticket-only total are shown. |

### TC-2: Public Checkout - Add-ons - Finish loading without losing the base ticket

**Title:** Public Checkout - Add-ons - Finish loading without losing the base ticket

**Description:**

Verify offer lookup recovery keeps checkout usable, including a surviving offer when another lookup fails.

Run each lookup scenario separately. Exercise delayed availability before a successful offer, an empty failed source, and a failed Product source with a healthy donation source.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use an assigned isolated test fixture with controllable offer reads. The run input must name the Event ID, base Ticket Type, the sole eligible Product and the supplied control and action that hold and release its initial lookup. For the failure runs, the same fixture must have named controls to fail just the Product lookup and to restore it. If those controls are unavailable, block the affected scenario before checkout.
- For `OnlySourceFails`, no other offer is eligible. For `OtherSourceSucceeds`, the Organizer supplies the Event ID and named, independently verified charity configured in **Edit event → Donations**. For `DelayedProduct`, no other offer is eligible.

**Postconditions:**

- Restore normal test fixture reads. Remove only the test cart selections and leave payment unsubmitted.

**Tags:** checkout, products, edge-case

**Parameters:**
Scenario: DelayedProduct, OnlySourceFails, OtherSourceSucceeds

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Use the Event's **Find Tickets** or **Buy Tickets** button, add the specified base ticket and open **Checkout** with the selected test fixture control set. | Named Event and one ticket. DelayedProduct: hold Product lookup. Failure scenarios: fail only Product lookup. | DelayedProduct: while availability is unresolved, checkout has loading state and cannot advance to Review prematurely. Failures leave the base selection intact. |
| Resolve the scenario and reach **Review**. | DelayedProduct: release lookup, then skip the Product. OnlySourceFails: let failure settle. OtherSourceSucceeds: let failure settle, verify the prepared charity's preset amount button is enabled, and choose **Continue** from Add-ons. | The delayed Product becomes selectable. An empty failure reaches Review. A partial failure keeps **Add donations** and the named charity usable. Each Review still contains the original ticket and no added item. |
| Restore normal Product lookup and start a fresh checkout on the same Event. | Prepared Product, no new selections | The Product appears. The earlier failure did not create a cart line. |

### TC-3: Public Checkout - Add-ons - Respect the eligible checkout start

**Title:** Public Checkout - Add-ons - Respect the eligible checkout start

**Description:**

Verify offers appear on ordinary eligible paid hold checkout and are skipped on special reservation paths that suppress Add-ons.

Use a separately provisioned link for each listed start. For a Waitlist run, open the issued claim or checkout link from the assigned controlled test account. PaidStaticHold offers the Product. DynamicHold, ComplimentaryHold and Waitlist skip Add-ons.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- From the approved fixture handoff use the saved checkout link for the named Event and exact hold or waitlist record, plus the ordinary published Event page for the same Event and Ticket Type, with an active eligible checkout Product. Handoff must identify whether the link is a paid static hold, a dynamic hold, a complimentary hold or a waitlist fulfillment link, and confirm that the link is active and contains one reserved GA ticket. Record the exact Event occurrence and Ticket Type for each link and the action needed if it opens an intermediate claim screen. If the exact assigned link or its saved mode is absent, block that scenario.
- Use the approved Customer for the link. In a separate fresh cart first use its **Find Tickets** or **Buy Tickets** button and **Checkout** for the ordinary control and confirm the prepared Product appears in Add-ons. End that cart before opening the assigned link.

**Postconditions:**

- Leave the assigned hold or waitlist record in its documented retained state and record its safe reference. Leave payment or complimentary order submission unsubmitted.

**Tags:** checkout, holds, waitlists

**Parameters:**
CheckoutStart: PaidStaticHold, DynamicHold, ComplimentaryHold, Waitlist

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned test link and follow its visible checkout steps until Add-ons or Review. | PaidStaticHold, DynamicHold, ComplimentaryHold or Waitlist | PaidStaticHold shows the eligible Product. The other scenarios reach Review without an Add-ons stop. |
| If Add-ons opened, leave the Product unselected and use **Continue**. Inspect the Review summary. | Original reserved Event and quantity | The correct reserved ticket is present and no Product has been inserted. Stop at Review. |

### TC-4: Public Checkout - Add-ons - Apply saved Product visibility to the Event and Ticket Type

**Title:** Public Checkout - Add-ons - Apply saved Product visibility to the Event and Ticket Type

**Description:**

Verify the Organization's checkout availability rules admit only the Products configured for the selected Event and Ticket Type.

Run Event A with VIP, Event A with Standard, and Event B with Standard independently. The expected Product sets are mapped in the steps.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- In the test Dashboard, open **Products → the prepared Product → Availability → Checkout add-ons**. Organizer evidence keyed to Product ID must show **Add to event checkout process** and **Event checkout visibility**, including selected Event and Ticket Type where applicable. Reopen it through **Build → Products → All products → the Product**.
- Prepare Event A with Ticket Types `Standard` and `VIP`, and Event B with `Standard`. In the same Organization prepare four separately named, active, in-stock ordinary Products in the same currency: `Open` for every Event, `VIP extra` included only for Event A VIP, `Except A` excluded for Event A, and `Disabled` with the event checkout toggle off. The Customer needs the two Event page references and the saved Product settings. Block comparison if any setting or record is missing.
- Use an independent fresh signed-in cart for each of the three rows.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, products, organizer

**Parameters:**
StartingTicket: EventAVip, EventAStandard, EventBStandard

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Start the named Event with **Buy Tickets**, add one ticket of the mapped type, then choose **Checkout**. | Event A VIP, Event A Standard, or Event B Standard | The wizard shows the specified base Event and Ticket Type and the **Add-ons** step. |
| Read the eligible Product cards and compare them with the saved rules. Scroll through the grid if needed. | A VIP: Open and VIP extra. A Standard: Open. B Standard: Open and Except A. | The exact expected set is present. VIP extra and Except A respect their different restrictions, and Disabled is absent in every cart. |
| Continue with zero Products selected. | One base ticket in each cart | Review contains only the selected base ticket. |

### TC-5: Public Checkout - Add-ons - Keep Product variants separate when editing or dismissing the selector

**Title:** Public Checkout - Add-ons - Keep Product variants separate when editing or dismissing the selector

**Description:**

Verify Product changes stay local until Add and saved quantities remain attached to the intended variants.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

- Use a signed-in Customer on the assigned test Event. The Event has one GA ticket and an active optional Product `QA shirt`, with saved Description text in the fixture handoff, Red and Blue variant rows with separately recorded one-unit prices, Inventory at least 4 per row, and Purchase Limit at least 3 per row. Organizer evidence ties the Product ID to Event checkout availability and gives both saved variant labels and expected Review amounts including the base-plus-Blue-only total.
- Start a fresh cart with one base ticket and zero Products. For the Mobile view use a narrow browser viewport.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, products, mobile-view

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the named Event, use its ticket button, select one GA ticket, and choose **Checkout**. In Add-ons open `QA shirt`. Open **Description**, then return to **Buy product**. | Prepared Product and its Description | **Select your product!** shows the correct Product and the two distinct variant rows. The expected Description renders, and **Buy product** returns to the quantities. |
| Set Red to 2 and Blue to 1, then dismiss using X. Reopen `QA shirt`. | Red 2 and Blue 1 | Red and Blue both reopen at zero. The unsaved selection did not change the cart. On Desktop, repeat the check using **Cancel**. |
| Set Red to 2 and Blue to 1, choose **Add** once and reopen the same Product. | Red 2 and Blue 1 | The modal closes after saving. Reopened Red is 2 and Blue is 1. The basket keeps the original ticket. |
| Set Red to 0, keep Blue at 1, choose **Add**, and continue to **Review**. | Remove Red only, Blue 1 | Only the Blue Product amount and one unit remain with the original ticket. The Review total excludes both Red units. |

### TC-6: Public Checkout - Add-ons - Enforce variant stock and per-purchase limits

**Title:** Public Checkout - Add-ons - Enforce variant stock and per-purchase limits

**Description:**

Verify that the smaller of Inventory and Purchase Limit bounds the quantity for each available variant, without letting unavailable variants enter Review.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use a paid GA Event with one eligible Product `QA cap`. Organizer evidence from **Build → Products → All products → QA cap → Inventory** gives configured stock, sold quantity or approved remaining-unit readback, Purchase Limit and price by variant SKU. The named rows are `Stock bound` with 1 available and Purchase Limit at least 2, `Limit bound` with at least 3 available and Purchase Limit 2, and `Unavailable` with zero remaining. Use prepared stock and a fresh signed-in cart.
- When Dashboard validation requires the saved Purchase Limit to be at most configured Inventory, use a previously sold unit to bring the Stock bound variant's remaining inventory below its saved cap. Use distinct variant prices to verify Review.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, products, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Open `QA cap` and inspect Buy product choices. | Stock bound, Limit bound and Unavailable | Both available variant rows are offered. Unavailable has no purchasable quantity control. |
| For Stock bound, set 1 and try one more increment with **+**. For Limit bound, set 2 and try one more increment. Choose **Add**, reopen the same Product, confirm the counts, and close without another save. | Stock bound 1, Limit bound 2 | The selector stays at the two allowed maxima. Reopening the Product reports quantities 1 and 2 respectively. |
| With the Product dialog closed, use **Continue** and reconcile the Product amounts in **Review**. | Two variant amounts, one base ticket | Amounts correspond to exactly the permitted quantities. No unavailable or excess unit is present. |

### TC-7: Public Checkout - Add-ons - Recover from a failed Product Add without duplicating it

**Title:** Public Checkout - Add-ons - Recover from a failed Product Add without duplicating it

**Description:**

Verify a rejected Product save leaves the last saved cart intact and one successful retry adds only the intended Product quantity.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Record the assigned test Event, GA Ticket Type, Product name and exact $10 variant in the run inputs. Use that Event with one GA ticket, the named Product and a clean signed-in cart. The fixture handoff must identify the named control and action in the approved test harness that pauses the next Product Add, then returns a failed save without creating a line. It must also specify how to remove that condition. If this preflight is missing, block the recovery check before testing.
- Have the prepared independent ticket-only total and Product line total after one unit. Use an isolated fixture with reserved stock for the retry.

**Postconditions:**

- Restore the fixture's normal save or lookup control. Remove only test cart selections and leave payment unsubmitted.

**Tags:** checkout, products, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Open the Product, set the variant to 1 and use **Add**. With the fixture holding the save, try **Add** a second time before releasing it. | One Product unit. Product Add held. | The Product dialog stays on the save in progress. A second Add cannot submit while it is pending. |
| Release the failed save, then dismiss and reopen the Product. | Failure response configured to leave the cart unchanged | The failed save leaves the Product dialog open. Close and reopen the same Product. The original ticket remains, and the Product shows the last saved quantity, zero. |
| Remove the failure condition, set quantity to 1, use **Add** once and continue to **Review**. | Same Product and variant | There is one Product unit and one base ticket. The Product amount and final total agree with the prepared one-unit result. |

### TC-8: Public Checkout - Add-ons - Keep a ticket-required Product attached to its selected ticket

**Title:** Public Checkout - Add-ons - Keep a ticket-required Product attached to its selected ticket

**Description:**

Verify that each individual ticket keeps its own Product quantity and that removing one ticket removes only its dependent Product.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Prepare one Event with two distinct eligible GA Ticket Types at quantity 1 and one separate ineligible GA Ticket Type as a control. Prepared fixture evidence must give the Product ID and its saved Requires ticket value as ON. In the Dashboard, Organizer evidence keyed to the same Product ID and Event ID must show the active Product included for the eligible Ticket Types under **Products → Availability → Checkout add-ons → Select tickets to include**. Prepare a single variant with at least 4 available and a per-purchase limit of at least 3, so one unit on the first and two on the second can coexist. Use individually selectable tickets with different Ticket Type labels or named seats, not a Package.
- Use a signed-in Customer. Select quantity 1 on each of the three separate GA Ticket Types. Add the three prepared tickets and go to Checkout Add-ons. Record each eligible ticket's label from **Choose the ticket for this extra** when first shown, distinguishing the ticket selected for one unit from the ticket selected for two units. If the eligible tickets cannot be individually identified, block this case before pressing **Add**.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, products, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the prepared extra and inspect the ticket selector before choosing a ticket. | Two eligible individual tickets and one ineligible ticket | With several individual candidates and no selected ticket, **Add** is disabled. Choose the ineligible GA ticket in the selector. After the compatibility result settles, the dialog says **Select a compatible individual, non-package ticket to add this extra.** Add stays disabled and the cart stays unchanged. |
| Select the first eligible ticket, set the variant to 1, and choose **Add**. Reopen the extra, select the second ticket, set it to 2 and choose **Add**. Reopen the Product, switch between the two tickets to read their quantities, then close without saving. | First ticket 1, second ticket 2 | Reopening and switching between saved ticket selections shows 1 for the first and 2 for the second. |
| Use **Continue** to open **Review**. Compare **Extras** on the three tickets. | First ticket 1, second ticket 2, third ticket 0 | The first and second entries display their respective **Extras**. The third ticket has no Extras line. |
| In **Extras** on the second ticket, use **Remove** on its Product and confirm if prompted. Select **Add-ons** in the checkout progress steps, choose the second ticket and add its two units again. Reopen **Review**. | Second ticket's Product only, remove and restore | Removing the Product leaves all three tickets and the first ticket's Product. After restoring, only the second ticket regains two units. |
| Use **Remove** on the first eligible ticket and confirm **Remove** in **Remove items from cart?**. | Remove the first ticket and its one unit only | The first ticket and its one unit are gone. The second ticket still shows its two units under **Extras**, and the third ticket remains. |

### TC-9: Public Checkout - Add-ons - Recover an extra's ticket compatibility check

**Title:** Public Checkout - Add-ons - Recover an extra's ticket compatibility check

**Description:**

Verify a ticket compatibility failure gives the Customer a way to retry without adding an unlinked Product.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use one Event with one eligible individual Ticket Type and one active Product that requires a ticket, explicitly included for that Ticket Type under **Products → Availability → Checkout add-ons**. Use a signed-in Customer and one prepared base ticket.
- The isolated fixture handoff must identify the exact test control that fails only the Product's ticket compatibility lookup and how to restore it. The Product card must still appear. Record the Product, variant and one available unit. Reopen its saved Event and Ticket Type targeting through **Build → Products → All products → the Product → Availability → Checkout add-ons**, and get the Requires ticket ON evidence for that Product ID. Block before the Product selection if the fixture cannot control that lookup.

**Postconditions:**

- Restore the fixture's normal save or lookup control. Remove only test cart selections and leave payment unsubmitted.

**Tags:** checkout, products, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Open the extra with the compatibility failure enabled. | Named Product and one eligible ticket | The dialog reports **Could not verify this extra for your ticket.** and offers **Retry**. **Add** is disabled and the original ticket remains in the cart. |
| Restore the compatibility lookup, use **Retry**, add quantity 1 for the eligible ticket, and use **Continue** to open **Review**. | Same Product and eligible ticket | The single compatible ticket is selected. Add saves only one linked extra. Review shows one base ticket and one Product amount in that ticket's **Extras** section. |

### TC-10: Public Checkout - Add-ons - Keep Product choices when another page of offers loads

**Title:** Public Checkout - Add-ons - Keep Product choices when another page of offers loads

**Description:**

Verify the wizard appends more Product cards as the buyer scrolls and does not duplicate the first page or change the cart.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Prepare one Event and 21 or more distinct active, sellable Products at the same Organization, all in scope in **Products → Availability → Checkout add-ons**. Provide the exact first-page control Product and an eligible Product confirmed to sort after the first 20 in the assigned environment. Block pagination if the assigned fixture has too few sellable entries or the target page is unknown.
- Use a fresh signed-in cart and a single GA base ticket. Set the desktop browser viewport so the initial Product grid extends beyond the visible area before scrolling. Prepare the exact variant names and expected one-unit amounts for both Products.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, products

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Before scrolling to the end, record the first group of Product cards, including the control, and verify the later target is absent. Save one unit of the control using **Add**, then scroll to the bottom of the Product grid until the next set loads. | Named first-page Product and later target | The later Product card becomes selectable. The first-page cards stay available and the named control appears once. |
| Open the later Product, add one unit, and continue to **Review**. | One unit of each Product | Review shows both intended Products once, one base ticket and the expected combined amount. |

### TC-11: Public Checkout - Add-ons - Issue the Event ticket and Product on one paid order

**Title:** Public Checkout - Add-ons - Issue the Event ticket and Product on one paid order

**Description:**

Verify a clean mixed checkout keeps the base ticket, selected Product variant, amounts and pickup details together on one order.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use an isolated, published test Event with GA quantity 1 available and an active Product eligible for that Event in **Build → Products → All products → the Product → Availability → Checkout add-ons**. Use a Product with two variants of different prices and saved **Fulfillment → Product Delivery Method(s)** set to the available pickup option. Record whether the Organization's delivery wording is **Pick up** or **Will Call**. Use that exact label at the Product delivery row in **Review** and the Product's **Delivery method** field in **My Orders**. In the Organizer handoff record the Event ID, ticket name, Product ID, chosen variant and SKU, quantity 1, pickup label, starting stock for each variant, and independent ticket, Product, fee/tax and final totals in the saved currency.
- Use the assigned signed-in Customer and an approved sandbox payment method in the authorized environment. Establish distinctive run data and the pre-run order list. If test payment authorization or gateway mode is missing, stop at Review and mark order and issuance proof Blocked. Have the Organizer's permitted **Finance → Transactions → matching order → Breakdown** readback and a pre-cart **Build → Products → All products → Product → Inventory** capture of both SKU rows available for the same test order.

**Postconditions:**

- Record the safe order reference, issued ticket count, Product SKU and Organizer evidence. Retain the authorized sandbox order for review. Leave pickup, Refund and Void unstarted.

**Tags:** checkout, products, payment

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Open the named Product, set only the chosen variant to 1 and select **Add**. Continue to **Review**. | Base ticket 1, chosen variant 1, unchosen variant 0 | Review contains the original Event admission and the one expected Product amount. The fee, tax, currency and total match the independent fixture calculation. |
| Continue to **Payment** and submit once with the approved sandbox method. Record the resulting order reference. | Exact expected final total and assigned Buyer | One successful order shows that total. The result links to the tested order. |
| Open **Account → My Orders** and reopen that order. Compare the ticket, Product and the Product's **Delivery method** label. Match the Organizer readback to the same order reference and reopen both variant counts. | Prepared Event/Ticket Type, chosen SKU, qty 1, pickup instructions, stock baselines | One issued Event ticket can be opened and one paid Product of the chosen variant is recorded with the expected Pick up or Will Call delivery label. The purchased SKU's Sold count is one higher than the pre-cart baseline. The other SKU's Sold count and both configured Inventory values remain the same. The order and paid amount match the confirmation. |

### TC-12: Public Checkout - Add-ons - Limit linked ticket extras to the qualifying ticket quantity

**Title:** Public Checkout - Add-ons - Limit linked ticket extras to the qualifying ticket quantity

**Description:**

Verify the direct ticket offer under Complete your experience depends on the qualifying ticket and respects the prepared quantity rule.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use isolated test Event and Ticket Type records in one Organization. The run handoff must name qualifying `Base`, unqualified `Control` and `Linked extra`, their Event and Ticket Type identifiers, the saved link from Base to Linked extra in **Upgrades → Upsells** with **Match source quantity** ON, and the supported target quantity for one Base and for two Base tickets. Include the supplied Venue-specific `show_ticket_upsells` enabled value. Use a Match source quantity rule where one Base permits one Linked extra and two Base tickets permit two. Prepare expected independent amounts. The linked offer must be configured to appear before payment on that test checkout. Block if the prepared link, current rollout state or expected maxima are missing.
- Use a fresh cart for the negative Control-only check and a separate signed-in cart for Base. Use agreed fixture prices and no competing recommendation using the same target name.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Start a Control-only purchase on the named Event and inspect checkout before Review. | One unqualified ticket, no Base | Linked extra does not appear in **Complete your experience** and no extra line is present. |
| Start a fresh checkout with one Base and find Linked extra. | One qualifying ticket and the confirmed one-base maximum | The linked card appears with the correct target Event and Ticket Type. Set it to the prepared one-base maximum and attempt one more with the increment control. The quantity stays within that maximum. |
| In a third fresh cart, open the same Event, choose **Find Tickets** or **Buy Tickets**, select Base quantity 2, and use **Checkout**. Set Linked extra to 2, try one additional increment, then use **Continue** to open **Review**. | Two Base tickets and the confirmed extra limit | Review keeps both Base tickets and the exact extra quantity as separate lines. The larger source quantity admits two extras and blocks a third. Both Base tickets remain. |

### TC-13: Public Checkout - Add-ons - Keep a linked booking extra on the qualifying location

**Title:** Public Checkout - Add-ons - Keep a linked booking extra on the qualifying location

**Description:**

Verify the direct linked booking card identifies its location and adds only the extras allowed by the originating booking.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Provide an isolated Event and the exact prepared base booking/ticket at a named date/time and location. The handoff must identify the active linked booking offer, target Ticket Type/Event, expected location and permitted additional quantity for the selected booking. Use a second distinguishable booking or location with a different allowance as the control. Confirm the checkout rollout supports the booking card. Block before checkout if either location or the allowed quantity cannot be identified.
- Use a signed-in Customer, select the prepared booking through the Event ticket picker, and use a separate fresh cart for each location.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, tickets, assigned-seating

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Start from the qualifying booked location and enter checkout. | Named base booking and location | **Complete your experience** displays the exact target card plus the expected booking/location details. |
| Set the linked extra to the allowed quantity and try one more where the selector permits. Continue to **Review**. | Exact permitted additional quantity | The extra cannot go above the prepared ceiling. Review contains the base booking and the target item at the requested location and allowed quantity. |
| Start a fresh Event checkout using the second booking's exact date, time and location. Under **Complete your experience**, set the same target to this booking's confirmed cap, try one more increment and continue to **Review**. | Second location's documented allowance | Review displays the second booking and the named linked target at the second location with the prepared quantity. Increment cannot exceed its cap. The first booking and allowance do not carry into this cart. |

### TC-14: Core - Add-ons - Show only eligible recommended Events and browse their cards

**Title:** Core - Add-ons - Show only eligible recommended Events and browse their cards

**Description:**

Verify the recommendation list follows Organization settings and excludes the current or ineligible Event, including in the widget that starts empty.

Use Desktop WebPublic for all three modes. Repeat Curated on WebPublic Mobile and Widget Desktop/Mobile for the fresh-widget and carousel behavior. For an automatic filtering check, prepare the named ruled-out Event to rank within the first five candidates by time and record the specific disqualifier and the exact expected remaining card order from that fixture.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |
| Widget | Desktop |
| Widget | Mobile |

**Preconditions:**

- Prepare test Organization evidence from **Organization → Organization settings → Enabled modules → Event upselling** for the selected RecommendationMode. `Curated`: **Enable event upselling** on and **Show specific events** already contains the base and two eligible paid GA Events. If validating a now-ineligible curated Event, use a previously saved list with a distinct Event that has since become ineligible. Supply the saved list and current reason for ineligibility. `Automatic`: enable the setting, leave the specific list empty, and prepare at least six eligible upcoming standalone Events with different start times under that Organization. Use separate automatic comparisons for sold-out, password-protected, all-free, recurring and out-of-sale candidates when the setup owner can verify the candidate and its independent eligible control. `Disabled`: the setting is off and one known eligible Event exists.
- Supply the base Event ID, exact expected ordered recommendation names and the named exclusions for each run, and the Widget host and launch button/embedded Event when selected. Use independent carts. In Widget guest mode remain signed out and use **Continue as guest** only if prompted.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, events, widget

**Parameters:**
RecommendationMode: Curated, Automatic, Disabled

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned public Event or fresh Event widget. Select one base GA ticket, then enter checkout through its ticket selector. | Selected mode and base Event | When enabled and eligible Events exist, **You may be interested in** shows after the base ticket is selected. In Disabled mode, no event recommendation section appears. |
| Compare cards against the prepared names and exclusion list. Where multiple cards are present, browse forward and back using the carousel arrows or swipe on mobile. | Curated: prepared eligible controls only. Automatic: the prepared first five eligible names in the all-eligible fixture, or the named expected remaining cards in the controlled exclusion fixture. | The eligible cards are identifiable by Event name and date. The base and the listed ineligible Events are not offered. With six eligible automatic candidates, the first five by start time are shown and the sixth is absent. If an earlier fetched candidate is ineligible, confirm it is absent and use the eligible card list defined for that fixture. Browsing returns to the original offer without adding anything. |
| Use **Continue** to reach **Review** if Add-ons opened, otherwise inspect the Review step reached directly. | One base ticket | Review shows the original Event and no recommended ticket. |

### TC-15: Public Checkout - Add-ons - Add a recommended GA Event to the same cart

**Title:** Public Checkout - Add-ons - Add a recommended GA Event to the same cart

**Description:**

Verify the recommended Event's GA selection uses the correct Event and preserves the base basket when the picker is closed.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Provide a test Organization with Event upselling enabled under **Organization settings → Enabled modules → Event upselling**. Base Event and distinct recommended Event must have currently sellable GA Ticket Types with different names and prices. Provide the Organizer's expected standalone amounts and combined fees/tax. Use a signed-in Customer, fresh cart and one base ticket.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, events, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Open the recommended card under **You may be interested in**. Close with **Cancel** before changing quantity, then reopen the same card. | Prepared recommended Event | **Select tickets** shows the recommended Event's correct Ticket Type after it loads. Closing before selection leaves only the original base ticket. |
| Set the recommended Ticket Type to 1 and use the picker's **Continue** after the change settles. Use the Add-ons **Continue** to reach **Review**. | One base and one recommended GA ticket | The picker closes back to the wizard. Review shows both Event names, exact Ticket Types and respective quantities in the same cart with the expected combined amount. |
| In **Review**, use **Remove** on the recommended Event line and confirm **Remove** in **Remove items from cart?**. | Recommended Event line only | The recommended line is removed and the base Event remains quantity 1 with its ticket-only amount. |

### TC-16: Public Checkout - Add-ons - Return from a recommended Event seat map with the exact seat

**Title:** Public Checkout - Add-ons - Return from a recommended Event seat map with the exact seat

**Description:**

Verify the recommended Event can add a real assigned seat without replacing the base Event ticket or leaving checkout.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Under **Organization → Organization settings → Enabled modules → Event upselling**, the Organizer supplies saved evidence for **Enable event upselling** and **Include assigned seating events** ON. Supply the base Event, separately recommended assigned-seat Event, seat label, Ticket Type and known amounts. Use an eligible seat confirmed available and choose the prepared checkout that supports either the seat-picker Continue path or the nested cart Checkout path.
- Use a signed-in Customer with one GA base ticket. Block the seat check before selection if the exact recommended seat is unavailable or the required Event settings cannot be established.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, events, assigned-seating

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Open the named recommended Event and inspect the map. Close without selection once, then reopen. | Correct recommended Event and exact prepared seat | The seat map belongs to the recommended Event. Closing before selection returns to Add-ons and leaves the base cart unchanged. |
| Select the exact seat and its Ticket Type. Complete the picker using **Continue**, or **Checkout** in the seat cart when that is the supported visible action. | Recorded section, row and seat, quantity 1 | The seat flow returns to the same Add-ons checkout. There is no second cart and no added seat on the base Event. |
| Continue to **Review** and verify the separate ticket lines and totals. | Base GA and one stated assigned seat | Both Events and Ticket Types match. The assigned-seat line in **Review** shows the expected section, row and seat, and the prepared amount. |

### TC-17: Public Checkout - Add-ons - Add, change and remove the optional donation

**Title:** Public Checkout - Add-ons - Add, change and remove the optional donation

**Description:**

Verify the configured charity appears, the donation is optional, and amount changes affect one donation line with the correct currency and total.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

- In **Build → Events → All events → Edit → Donations**, verify the prepared Event's **Select a charity**, **Suggested donation amount** of 5 in the fixture currency and **Display verbiage**. Use a test Event with one selected charity. Organizer evidence gives the Event ID, charity name, suggestion/message, and independent ticket-only and donation-inclusive expected totals. Use a fresh signed-in cart and one base ticket.
- Use two fresh carts on the same Event, one for the skip control and one for the amount changes. The assigned Event offers the donation without any other eligible add-on, so its donation is also the reason Add-ons appears.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, donations

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the assigned Showpass Event page and use its ticket button, normally **Find Tickets** or **Buy Tickets**. Set the named base Ticket Type to the prepared quantity and choose **Checkout**. Use the signed-in test Customer. | Named Event occurrence, base Ticket Type and quantity from the preconditions | The named base ticket is in checkout. If Add-ons is expected for this fixture, the **Add-ons** wizard step opens before **Review**. |
| Check the donation section in the fresh control cart. With a fixture description that exposes **Read more**, expand it and use **Show less**. Then skip using **Continue**. | **Add donations (Optional)**, prepared charity and suggested amount | The correct charity, checkout message and suggested amount are visible. An expandable charity description opens and collapses without adding anything. Review has no donation line and shows the ticket-only total when skipped. |
| Start a fresh checkout, select the preset amount 5 under **Select donation amount**, and wait for the summary to settle. | Amount 5 in the displayed configured currency | The same cart shows one donation for 5 and the ticket stays quantity 1. The total matches the prepared 5-inclusive amount. |
| Enter 7.25 in the custom donation field and press Tab. Wait for the Add-ons summary to settle. | Custom amount 7.25 | The single donation changes to 7.25. It replaces the earlier amount and the total matches the prepared result. |
| Select the 0 amount under **Select donation amount**. Wait for the summary and use **Continue** to **Review**. | Donation line only | The donation is gone and the base ticket and ticket-only total remain. |

### TC-18: Public Checkout - Add-ons - Reject an above-limit custom donation

**Title:** Public Checkout - Add-ons - Reject an above-limit custom donation

**Description:**

Verify the custom donation control prevents an above-limit amount from being saved to the cart.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use an approved test Event with one charity under **Build → Events → All events → Edit → Donations**. In a fresh signed-in checkout with one ticket, enter Add-ons, choose the preset 5 donation and confirm 5.00 in the summary. The fixture must offer the custom donation field. Use English web checkout for the decimal input. This test uses 9,999.99 as the web input cap. Prepare the ticket-only and one-donation totals. Stop the entire test before payment.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, donations, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Add-ons**, replace the custom amount with 9,999.99 and press Tab. Let the summary settle. | Valid maximum, unpaid cart only | The single donation line shows 9,999.99. The original ticket remains. |
| Select the entire custom amount and paste 10000.00 in one action, then press Tab. | Above-limit paste, then focus outside the field | The above-limit value is not saved. The last valid amount and original ticket remain, and there is only one donation line. |
| Enter 7.25 and press Tab. Wait for the summary, then use **Continue** to **Review**. | 7.25, one base ticket | Review has exactly one donation for 7.25 in the correct currency and the base ticket. The amount does not include any rejected input. |

### TC-19: Public Checkout - Add-ons - Offer the correct Product for the Membership Level

**Title:** Public Checkout - Add-ons - Offer the correct Product for the Membership Level

**Description:**

Verify a Membership checkout Product uses its saved Membership Level restriction and remains optional.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use an approved test Membership Group with two purchasable Levels, `Premier` and `Standard`, sharing the same payment currency. Organizer readback starts at **Build → Memberships → All memberships → the named Group**. Obtain the supplied enabled value for `show_membership_product_addons` with its Venue ID. The Organizer supplies saved evidence from **Products → Availability → Checkout add-ons** for an active Product with **Add to membership checkout process** ON and **Membership checkout visibility** including only the prepared Premier Level via **Select membership levels to include**. Also supply one Event-only Product as a negative control with **Add to membership checkout process** OFF. If the Membership Product option is unavailable for the assigned Organization, block this check.
- Use independent signed-in carts for each Level. Provide the published Membership page, exact Level names and the expected one-unit Product and Membership amounts.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, memberships, products

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| From the published Membership page use **Buy Memberships** or the named customized buy button, choose Premier, then enter checkout. | Premier Level | Add-ons shows the Membership Product. The Event-only Product is absent. |
| Select one unit of the Membership Product and continue to **Review**. | Premier and the named Product | Review retains the Premier Membership and one Product with the prepared totals. |
| Start a fresh checkout for Standard and compare its offers. If there is an Add-ons step for another offer, leave it unselected and use **Continue** to reach **Review**. | Standard Level | The Premier-only Product is not offered and no Product is present in its Review summary. |

### TC-20: Core - Add-ons - Use the wizard and Product picker with keyboard and on a narrow screen

**Title:** Core - Add-ons - Use the wizard and Product picker with keyboard and on a narrow screen

**Description:**

Verify a buyer can identify, enter and leave the Product picker and advance the wizard at supported Desktop and Mobile widths.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |
| Widget | Desktop |
| Widget | Mobile |

**Preconditions:**

- Use an approved published test Event and a sellable optional Product with a description, one available variant and one GA base ticket. Supply the public Event or the approved Widget host containing it. Use a fresh cart. For narrow web use 375 CSS pixels or the assigned comparable mobile viewport, and for Desktop use 1280 CSS pixels or wider. Use browser accessibility inspection to check the dialog's accessible name.

**Postconditions:**

- Remove the test selections from the same cart where supported and end the session at the Event or empty cart. Leave payment unsubmitted.

**Tags:** checkout, mobile-view, widget

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Enter checkout through the Event ticket selector and reach Add-ons. Tab to the prepared Product card and activate it using Enter. | Selected Platform and View with keyboard input | The card is reachable with visible focus. The dialog opens with the visible title **Select your product!** as its accessible name and keeps focus in the open dialog. |
| Use Tab and Shift+Tab through the variant quantity, **Description** and **Add**, from the last focusable control back to the first and in the opposite direction. Close without saving via Escape. Reopen and use the close button (X) once. | Keyboard-only path, no Add submission | Tab from the last focusable control wraps to the first inside the dialog, and Shift+Tab from the first wraps to the last. After closing, focus returns to the invoking Product card and the wizard remains navigable. |
| Use the visible **Continue** action in the checkout summary or the Widget footer and inspect **Review**. | Base ticket only | Continue is reachable without horizontal scrolling at the tested width. Review shows the original ticket and no Product. |

### TC-21: Public Checkout - Add-ons - Share one qualifying ticket across competing linked extras

**Title:** Public Checkout - Add-ons - Share one qualifying ticket across competing linked extras

**Description:**

Verify that two linked offers share the qualifying ticket's allowance and that removing the last qualifying ticket cannot leave a restricted extra in the cart.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- The Organizer supplies the source Event and Ticket Type, the independent control Ticket Type and two distinct named target Ticket Types (map each saved label to target A or B in the run), and saved setup from the Event's **Upgrades → Upsells**. Both targets are eligible in checkout, use **Match source quantity**, and draw from the same allowance of one for one source ticket. Also record the independent control-only total. Use qualification-dependent targets, and supply `show_ticket_upsells` enabled for the fixture's Venue ID. Record the expected source and target titles and amounts.
- Use a signed-in Customer with one source ticket and one independent control ticket in a fresh isolated cart. Verify that both linked offers are visible under **Complete your experience** before proceeding. If the prepared target rules or allowed maximum cannot be established, block this case.

**Postconditions:**

- Remove the linked extra first, then the source and control test tickets. Leave payment unsubmitted.

**Tags:** checkout, tickets, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Under **Complete your experience**, set target A to one and wait for the summary. Try to add target B as well. | One source ticket, one control ticket, two competing targets | The first extra is saved. The second does not get an additional unit from the same source allowance. |
| Continue to **Review** and use **Remove** on the last source ticket while target A remains. If the confirmation opens, confirm **Remove**. | Leave the restricted target in the cart | Checkout prevents removal and identifies the dependent item the buyer must remove. The source, control and target A lines stay in the cart. |
| Remove target A, then remove the source ticket using **Remove**. Confirm the removal dialogs for each line. | Keep the control ticket | Both permitted removals succeed. Only the independent control remains and the total reflects that one ticket. |

### TC-22: Public Checkout - Add-ons - Let only one cart reserve the last Product unit

**Title:** Public Checkout - Add-ons - Let only one cart reserve the last Product unit

**Description:**

Verify a stale Product offer in a second cart cannot reserve the same last unit or remove the second buyer's base ticket.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use two approved signed-in tester accounts in separate browser sessions with two independent carts. Use one published test Event with at least two GA tickets, one ordinary eligible Product, exactly one available unit of the named variant and no third-party sales or reservations. Organizer evidence identifies the Product ID/SKU, Event ID, starting sellable quantity and independent ticket-only and mixed totals.
- Open the prepared Product modal with quantity zero in both carts before either buyer saves. Stop before the contention check if the test accounts, isolated sessions or exact one-unit stock cannot be verified.

**Postconditions:**

- Release only the two test carts' selections with supported Remove controls. Confirm the last unit becomes selectable again in a fresh eligible cart. Leave payment unsubmitted.

**Tags:** checkout, products, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In cart A, set the variant to 1 and choose **Add**. Let it finish, then verify the mixed amount in **Review**. | Cart A, one base ticket and one Product | Cart A has the one reserved Product and its own base ticket. |
| In cart B, attempt to add one unit from the already open modal. If still open after a rejection, close the picker with X. Use **Continue** to open Review. | Cart B, same variant and its independent base ticket | Checkout disables or rejects the unavailable choice. Cart B's Review shows the original ticket at its prepared ticket-only amount. |
| Compare the two Review summaries by their separate test sessions before cleanup. | Exact Product and base ticket in A and B | A and B together account for one reserved Product, with both original tickets intact. |

### TC-23: Public Checkout - Add-ons - Apply the Organization's assigned-seat recommendation setting

**Title:** Public Checkout - Add-ons - Apply the Organization's assigned-seat recommendation setting

**Description:**

Verify the documented effect of **Include assigned seating events** using the same eligible seat Event and a GA control. This verifies the buyer-visible result of a saved setting.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use the same approved base GA Event and two distinct eligible recommended Events in one isolated Organization. The Organizer supplies readback from **Organization → Organization settings → Enabled modules → Event upselling** showing **Enable event upselling** ON. For the OFF snapshot, **Show specific events** contains the GA recommendation. For the ON snapshot, the Organizer adds the prepared assigned-seat Event to that list and reopens it to verify both names. Record the GA Event and assigned-seat Event names and IDs and confirm each is sellable.
- The controlled fixture must allow the authorized Organizer to verify the two snapshots and saved lists specified above. Start ON with both Events so the Organizer can record the original setup. Then uncheck the setting, save and reopen to capture the GA-only list. To return to ON, explicitly re-add the assigned-seat Event and save and reopen the list. The buyer uses a fresh signed-in cart for each snapshot. Block the comparison if the fixture or required saved setting readback is unavailable.

**Postconditions:**

- Restore the original saved toggle and curated list and reopen them for readback. Remove buyer test selections and leave payment unsubmitted.

**Tags:** checkout, assigned-seating, organizer

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| After the Organizer confirms the saved setting OFF, enter checkout from **Buy Tickets** with one base ticket and inspect **You may be interested in**. | Include assigned seating events OFF, exact GA and assigned-seat control IDs | The eligible GA recommendation is present. The assigned-seat recommendation is absent under the documented setting. |
| After the Organizer confirms the saved setting ON, start a fresh buyer checkout on the same Event and reopen the recommendation list. | Include assigned seating events ON, the reopened list with both eligible recommendations | Both eligible recommendations appear. The assigned-seat card opens the seating map for the named Event and the GA control still offers the GA picker. Close before selection. |

### TC-24: React Native Public - Add-ons - Reach Review with the selected Product in the buyer app

**Title:** React Native Public - Add-ons - Reach Review with the selected Product in the buyer app

**Description:**

Verify the Showpass buyer app opens the correct purchase experience and carries an Add-ons selection into Review.

| Platform | View |
| --- | --- |
| React Native Public | Mobile |

**Preconditions:**

- Use the approved Showpass test app build on the assigned iOS or Android device, the signed-in test Customer, and one searchable published test Event on the matching environment. The fixture handoff includes Event name and date, one GA Ticket Type, and one active optional Product with one available variant. Supply the ticket and Product amounts and their combined expected Review total, including any Buyer-paid charges. Organizer evidence from **Products → Availability → Checkout add-ons** confirms the Product is offered for that Event.
- Confirm the app is signed into the intended test account before opening Explore. If the approved app, account or fixture is unavailable, block before the purchase check.

**Postconditions:**

- Remove the test items from the same checkout using supported controls. Leave payment unsubmitted and record device and app build.

**Tags:** checkout, products, mobile-view

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In the buyer app, search for the exact Event and date from **Explore**, open it, then use its **Find Tickets** or **Buy Tickets** button, select quantity 1 for the prepared GA Ticket Type and use **Checkout**. | Named Event occurrence, one base ticket | The app shows the purchase experience for that Event. Add-ons shows the prepared Product. |
| Open the Product, add one unit using **Add**, and use **Continue** from Add-ons. | One named Product variant | The checkout proceeds to **Review** and keeps both the Product and the original ticket. Quantity and total agree with the prepared values. |

### TC-25: Public Checkout - Add-ons - Honor a Product sales cutoff without dropping retained stock

**Title:** Public Checkout - Add-ons - Honor a Product sales cutoff without dropping retained stock

**Description:**

Verify a Product stops appearing for new purchases at its saved sales end time while one unit already in an active cart can still reach Review.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- In **Build → Products → All products → the Product → Availability → Sales end time**, reopen **Stop selling this product = At a fixed date and time** and record the exact **Sale ends on** value with timezone against the Product ID. Obtain the supplied `enable_product_sales_end_time` enabled value for the test environment. The Product must be eligible for the named Event and have at least two units available so sold-out status cannot explain its disappearance.
- Use two independent signed-in test accounts/carts. Use the same live base Ticket Type, quantity 1, in both. Cart B stays empty until after cutoff. Give both carts a separate always-eligible Product so the Add-ons step is still reachable, and record the exact variant, currency and separate expected ticket-only and retained-Product totals. Plan the check so cart A will still be active just after the cutoff. If its expiry is too early, the setting or switch evidence is missing, or the cutoff time cannot be observed in the test window, block the comparison before reserving stock.

**Postconditions:**

- Remove only the test selections. Leave the Product cutoff setting as prepared and both payments unsubmitted.

**Tags:** checkout, products, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Before the recorded cutoff, open Add-ons in cart A, add quantity 1 of the named variant, and note the active cart countdown. Reopen the same Product picker before the cutoff and leave it open. | Prepared Product and base Event | The Product and original ticket appear with the prepared amounts. The reopened picker shows one unit. The cart timer extends past the cutoff. |
| After the cutoff, try to increase the saved variant from 1 to 2 in the already open picker and use **Add** if available. | Cart A, same active cart, before expiry | The additional unit is disabled or rejected. The saved Product quantity remains 1. If the cutoff closes the picker and no supported stale-picker action remains available, record that comparison as unavailable and continue with the retained and fresh-cart checks. |
| Close the picker if it remains open, then continue from cart A to **Review** before that checkout expires. Hold the retained-stock check if its cart expires. Start cart B's checkout using a fresh Event selection after the cutoff. | Cart A has one saved unit. Cart B has none. | A's Review retains one unit of the exact Product variant and the expected mixed total. B's Add-ons shows the always-eligible control Product and omits the expired Product. |
| In cart B, leave the always-eligible Product unselected and continue to **Review**. | Base ticket only | Review shows one base ticket and the independently expected ticket-only total. |

### TC-26: Public Checkout - Add-ons - Keep all four offer types and their amounts in one cart

**Title:** Public Checkout - Add-ons - Keep all four offer types and their amounts in one cart

**Description:**

Verify a Product, a donation, a linked ticket extra and a recommended Event can coexist with the qualifying base ticket. Verify that removing an unrelated recommendation does not clear any other offer or change its amount.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use a signed-in Customer and one published test Event with a GA base ticket. The Organizer's fixture pack identifies that Event and Ticket Type, one active checkout Product/variant, one charity enabled on the base Event only in **Edit event → Donations**, one source-qualified linked ticket under **Upgrades → Upsells**, and one other Event with a named, currently sellable GA Ticket Type in **Organization settings → Enabled modules → Event upselling**. The two ticket offers must have different Events or Ticket Types and prices. The linked ticket offer is enabled for this checkout.
- Use a clean fixture without a promotion, order credit, or order-wide repricing after item removal. Record the expected currency, five separate line amounts and all applicable charges. Use one unit of each ticket/Product and the preset 5 donation. Prepare independent final totals with and without the recommended Event. Block before selection if the authorized fixture cannot show all four offer types.

**Postconditions:**

- Remove the linked ticket extra before removing its qualifying base ticket. Clear only the test selections and leave payment unsubmitted.

**Tags:** checkout, basket, products

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the base Event through its **Find Tickets** or **Buy Tickets** button, select one base and choose **Checkout**. Inspect Add-ons. | Prepared Event and qualifying Ticket Type | The four prepared offers are visible within the same Add-ons step. |
| Choose 5 under **Add donations**, set the linked ticket to one in **Complete your experience**, open the Product and use **Add** for one variant, then open the named card under **You may be interested in**, select one of its prepared GA tickets and use the picker's **Continue**. Let each amount settle before the next action. | One of each named offer, 5 donation | Each selection adds the one prepared amount while preserving the previous amounts and the base. The Event picker returns to the same wizard. |
| Continue to **Review**, compare every line and the total, then use **Remove** on the recommended Event and confirm its removal. | Five lines before removal, four afterward | All five expected identities and amounts appear once. Removing the recommendation leaves the base, linked ticket, Product and donation at their original quantities and amounts. The new total matches the independent four-line calculation. |

### TC-27: Public Checkout - Add-ons - Hide linked ticket cards when the linked-offer flag is off

**Title:** Public Checkout - Add-ons - Hide linked ticket cards when the linked-offer flag is off

**Description:**

Verify the linked-ticket rollout applies to **Complete your experience** without disabling ordinary Products or Event recommendations.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- Use two prepared, isolated Organizations with matched checkout fixtures. For each, record the Venue ID and supplied `show_ticket_upsells` value (one ON, one OFF), the qualifying base Ticket Type, and saved linked target from the Event's **Upgrades → Upsells**. Record one ordinary eligible Product from **Products → Availability → Checkout add-ons** and one eligible recommendation from **Organization settings → Enabled modules → Event upselling** for each Venue.
- The named ordinary Product and recommended Event must already be sellable in both fixtures. Use one eligible base ticket and a fresh signed-in cart for each run. If the flag state or matched fixtures are unverified, block the comparison before proceeding.

**Postconditions:**

- Clear the two test carts, retaining the prepared Organizer fixtures. Leave payment unsubmitted.

**Tags:** checkout, tickets, organizer

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| On the ON fixture, open the named base Event and select the qualifying ticket through **Checkout**. Inspect Add-ons. | Flag ON, known linked target, ordinary Product and recommendation | **Complete your experience** shows the linked ticket. The ordinary Product and recommendation are also visible. |
| On the OFF fixture, repeat with the recorded qualifying ticket. Add one ordinary Product and advance with **Continue**. | Flag OFF, matched eligible Product and recommendation | The linked ticket card is absent while the recommendation and ordinary Product remain. Review shows the matched base ticket and one ordinary Product. |

## Evidence and coverage notes

| Business outcome and failure that could be missed | Draft proof |
| --- | --- |
| Checkout stays usable when offers are empty, delayed, partially unavailable, or turned off for the selected hold or rollout. | TC-1–3 and TC-27 pair offer and no-offer starts and preserve the exact base cart. |
| The right Product is available for the Event or Membership Level, the selected variant gets its own saved quantity, and only legitimate stock can be held. | TC-4–7, TC-10, TC-19, TC-22 and TC-25 check visibility, staging, retry, paging, stock, and cutoff. |
| An optional Product that requires a ticket follows the selected individual ticket. A linked ticket extra consumes a source-ticket allowance and can prevent removal of its source. | TC-8–9 verify the **Extras** association and its recovery. TC-12–13 and TC-21 prove quantity, location and qualified source constraints for linked ticket offers. |
| An Event recommendation adds tickets or seats from the named Event to the same cart. | TC-14–16 and TC-23 verify eligibility, host startup, picker and seat outcomes. |
| A donation stays optional and contributes one line with the intended amount. | TC-17–18 compare the base-only control, preset, custom amount and removal. |
| The total can be correct with the wrong line, missing item, or broken entry point. | TC-11 verifies paid and issued records independently. TC-26 reconciles all four offer families through a cart edit. TC-20 and TC-24 cover distinct navigation and accessibility surfaces. |

- Source revisions: backend `6fc62d8095838b87b29aff4d7b3ed507a02a1b8d`, frontend `661bb93ca763ac2f3e4bf4b9cd72a56b95ecb203`, Playwright `1790133600850eda3005d4edcebe2b464f4dab50`. See [[01 Repositories/Showpass QA Source Map]].
- Backend: `apps/inventory/managers/products.py` filters Event/Membership availability and applies cutoff. `apps/tickets/services/purchase/product_ticket_links.py::validate_product_ticket_links` and `test_api_user_based_basket_product_links.py` establish the relationship and owner-specific removal. `apps/tickets/api/serializers/general.py::clean_product_sales_period` allows retained units past a cutoff and blocks increases. `test_api_user_based_basket.py::test_update__admitted_product_after_cutoff__preserves_existing_quantity` and `test_products.py::test_sales_ended_product__is_absent_from_selection_but_retains_basket_metadata` give the two cutoff controls. `apps/tickets/api/user_based/ticket_upsells.py` and `test_api_ticket_upsells.py` establish the linked ticket quantity and source dependencies.
- Frontend: `CheckoutSteps/AddonsStep.web.tsx`, `useCheckoutAddons.tsx` and `AddonsStep.wizard.test.tsx` establish wizard gating and loading. `ProductAddonsModal.tsx`, `useProductAddonTicketAssociation.ts`, and `ReviewItemGroupExtras.web.tsx` distinguish selection, compatibility and review. `DonationAddons.web.tsx`, `DonationsInput.web.tsx` and `DonationsContainer.web.tsx` distinguish display, amount limits and save timing. `TicketUpsellCards.web.tsx`, `EventAddons.web.tsx` and `eventFilters.ts` distinguish linked tickets from Event recommendations. Mobile uses `packages/mobile/src/screens/BuyerScreens/PurchaseScreen/PurchaseScreen.tsx`.
- Local evidence: [[03 Test Cases/Checkout/Checkout Money Movement Test Drafts#TC-CHK-005: WebPublic - Checkout Add-Ons - Verify Ticket And Product Fulfillment|mixed purchase draft]], [[03 Test Cases/Event Discovery/Beta discovery and checkout dialogs - 2026-12-06|December 6 Event popup run]], and [[03 Test Cases/Products/inventory-qase-test-cases|Product inventory and availability cases]]. The wizard Product dialog stages changes until **Add**. The standalone Event Add-ons popup's historical rapid-quantity behavior is a different entry path.
- Current Playwright assertions in `tests/web/checkout/event-upsells.steps.ts` cover recommended GA and assigned-seat Events, the carousel, combined basket totals, and invoice tickets for guest WebPublic/Widget fixtures (SPT-3092 and SPT-2921). `tests/core/checkout/donations/purchase-donations.config.ts` includes SPT-3297. `tests/core/checkout/products/checkout-products.steps.ts` covers opening a ticket checkout and then purchasing a Product. Product/order checks there do not by themselves prove the base ticket's issuance. The saved Qase cases and current execution were not refreshed in this draft task.
- Public product references describe supported setup and expected behavior. [Product availability and checkout add-ons](https://help.showpass.com/hc/en-us/articles/44548408290071-Organizer-guide-Product-availability-and-checkout-add-ons) · [Upselling events](https://help.showpass.com/hc/en-us/articles/44548447165847-Organizer-guide-Upselling-events-new-Dashboard) · [Collecting charitable donations](https://help.showpass.com/hc/en-us/articles/360040023673-Organizer-guide-collecting-charitable-donations)
- **Open rollout checks.** TC-23 proves the curated setting and its saved-list edit. The pinned public recommendation lookup does not directly read the assigned-seating preference. Whether turning it off suppresses seated Events in automatic mode needs its own paired ON/OFF run with an empty curated list and the same eligible GA/seated controls. Membership seat-swap checkout skips this Add-ons step as a separate exchange entry. Source-supported recommendations for ordinary WebPublic/Widget do not establish deployed native-device behavior. The buyer app case needs the assigned app fixture.
- Vault knowledge applied: [[02 Feature QA/Domain/Checkout and Payments]] · [[02 Feature QA/Domain/Offerings and Memberships]] · [[02 Feature QA/Domain/Tickets and Inventory]] · [[02 Feature QA/Domain/Pricing and Promotions]]. [[00 Start Here/Showpass QA Handbook/02 Early Risk Review and Test Design#Use risk combinations instead of every permutation|Risk combinations]] drove the linked-versus-independent controls. [[00 Start Here/Showpass QA Handbook/03 Evidence and Expected Results#Build expected results that can catch a wrong system|Expected results]] drove per-line reconciliation. [[00 Start Here/Showpass QA Handbook/14 Checkout and Post-Purchase Coverage#1. Keep the completion milestones separate|Checkout completion milestones]] drove the separate paid and issued checks.
- Retrieval trial: City matched Checkout and Payments and the risk combinations section on the user's exact wording. It did not match Offerings and Memberships for “add ons.” The Customer Tester recovered the needed Product/eligibility context from the domain index and checkout source.

## Draft review

- **Release Engineer decision:** Ready for QA Lead review after the scope and fixture revisions. Distinct checks cover ticket dependencies, shared stock, the Product cutoff and simultaneous offers.
- **Qase Police:** Copy-to-Qase review passed for each of the 27 submitted cases.
- **Independent QA Lead:** Ready to use. The reviewer checked the exact final fields, including curated setup, the cutoff branches and the four-offer removal comparison.
- **Local parser:** The preview-only batch accepted 27 cases and 88 step rows, with Single parameters on five cases. No external test records were written.
- **Reviewed fields:** File revision at approval `cf26f4725e8ab9a4bf75cbbbb1eefa8c8ef9816c`. Submitted case section SHA-256 `a63b6d849c17137d95e441ccd7296b1a699b58381427052bed617194157b19ab`.
- **Execution:** Not run. Live fixture readiness, deployed behavior and the applicable observation windows belong to the authorized execution plan.

