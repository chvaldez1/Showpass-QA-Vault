---
title: Test Ticket Delivery Attendee Check In Transfer and Resale
date: 2026-10-03
tags:
  - qa/system-handbook
status: Source-informed walkthrough; not an executed test result
---

# Test Ticket Delivery Attendee Check In Transfer and Resale

[[00 Start Here/Showpass QA Handbook/00 Index|Handbook index]] · [[00 Start Here/Showpass QA Handbook/12 Venue Client and Scenario Setup|Venue, client, and scenario setup]] · [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance|Source map]]

## What you are testing

The Customer receives the promised order. The Attendee can obtain and use the correct ticket. The Venue Employee admits only an eligible ticket and can see the real Check In history. Transfer and Resale change ownership or validity according to their own rules, not merely the displayed name.

Product pickup, Membership access, and Guestlist Check In are different workflows. Use their own guide rather than assuming every barcode or Guestlist entry is an Event admission ticket.

## Prepare separate tickets for each outcome

Prepare owned orders for first Check In, duplicate Check In, wrong Event, Refund/Void rejection, Transfer, and Resale. Record Event date/timezone, admission window, re-entry rules, ticket delivery timing, delayed barcode configuration, Package barcode mode, recipient, and Employee scan permission.

Use a purchaser Customer and a different controlled recipient/Attendee where supported. If the Event is future-dated, do not bypass admission rules; use a separate appropriately timed test Event for Check In.

## Delivery → real admission

| Step | Action | Data | Expected result |
| --- | --- | --- | --- |
| 1 | As the Customer, reopen the paid order and obtain the ticket through the configured account, email, PDF, print, or wallet option. | Original order and promised delivery timing | Correct Event/date, seat or Ticket Type, quantity, and intended recipient. Every promised item is available at the promised time. |
| 2 | Open the actual delivered link or barcode as the Attendee. | Controlled recipient account/inbox | The Attendee can access the item; Customer payment data is not unnecessarily exposed. |
| 3 | As the Venue Employee, open Check In and choose the intended Event. Look up or scan the ticket. | Correct Event and barcode | Matching ticket is found with correct eligibility. Lookup alone does not prove admission. |
| 4 | Complete the actual Check In action. Reopen its history or current count. | One eligible Attendee | Successful admission is recorded once with the correct Event and item. |
| 5 | Attempt another Check In for the same ticket. | Same barcode | Duplicate/re-entry result follows the configured rule, without an unintended extra admission. |
| 6 | In separate runs, present a wrong-Event or refunded/voided ticket. | Controlled invalid tickets | Clear rejection and no new admission. |

For delayed delivery, verify before and after the agreed release boundary using approved time-controlled tests. An invoice or preview is not proof that the Customer received an email or can obtain the barcode.

## Shipping choice → partial fulfillment → complete fulfillment

Use an order with at least two actual shipping-enabled items and known shipping charges. Include a separate electronic or pickup item only if that mixed basket is supported. Record the saved destination and each item's method. Shipping status is operational preparation/fulfillment, not a claim that a carrier delivered a parcel.

1. As Customer, choose the actual supported delivery method. Try an approved blocked destination on a separate validation attempt, then correct to an allowed controlled address. Compare shipping price/tax and retained item/variant selections; use different billing and shipping addresses in one valid purchase.
2. Reopen the paid order. Verify the saved shipping destination, exact items and quantities, shipping charge and initial fulfillment status. An electronic ticket is not automatically a shipped item; Will Call/Pick Up follows its own collection procedure.
3. As the permitted Venue Employee, open **Transactions → the order → Fulfillment**. Inspect Order Information, Shipping Address and all items; use **Load more items** if shown so omitted pages do not hide unfinished items.
4. Set only one eligible shipping item's status to **Fulfilled**, leave another **Unfulfilled**, select **Update** and complete the confirmation. Reopen the order and the dialog. The selected item persists; the untouched item remains Unfulfilled; the order shows **Partially Fulfilled** where that aggregation applies. Partial is an order-level result, not a selectable per-item status.
5. Fulfill the remaining eligible items through the same supported action. Reopen and compare **Fulfilled** order status, all quantities and the Employee attribution through approved evidence. Repeat/cancel a separate supported update to check persistence without extra stock, charge or admission.
6. On an independent shipping order, run the eligible Refund/Exchange branch before versus after fulfillment. Check shipping-money policy, retained destination, which items remain to fulfill, any replacement and reports. Do not assume Refund automatically recalls a parcel or resets fulfillment.

The reviewed shipping-update API uses the Ticket Item viewset's default **Scan Tickets** (`VP_SCAN_TICKETS`) authority. Reaching the order through Transactions also requires its actual viewing/access authority, such as **Manage Transactions** (`VP_MANAGE_FINANCIALS`); these are not the same permission. Bind the effective role, Venue scope and fulfillment configuration for the deployed client; a visible action is not permission proof. Use a denied/other-Venue API check for the affected service. Membership fulfillment can change Member access and needs its own promised-access checks.

The actual shipping-status service accepts only supported per-item states and rejects changing an item whose current status is Shipping Not Selected to a shipping state. Use backend tests for mixed valid/invalid updates and rollback; the manual journey proves the supported Employee workflow.

## Transfer to a different Customer

1. As the original Customer, open the eligible ticket and its supported transfer action. Send only to a controlled recipient.
2. Verify pending status and notification before acceptance. Cancel a separate pending transfer when that client supports cancellation.
3. As the recipient, follow the actual acceptance flow and reopen the account/order.
4. Check both parties' access, ticket ownership, old/new barcode validity, admission, seat ownership, and Inventory according to the transfer rule.
5. Confirm transfer does not create a second sale or accidental duplicate admission. The purchaser's financial history and recipient's entitlement need not be identical records.

An order with required checkout questions carries the question wording saved at purchase. To test an Organizer edit, buy before the edit, verify the renamed question saved, then send the original ticket. On the recipient account, check that the original question starts blank, is still required, and shows the recipient’s answer when they open the received order. Pass the original order and pending transfer references between the sender and recipient jobs. [[03 Test Cases/Group Sales and Transfers/spw-21449-required-ticket-transfer-question-test-cases#TC-2: Keep the purchase-time question after an Organizer renames it|Historical question case]] · [[03 Test Cases/Events/02 Manage/05 Order form|Order form cases]]

## Resale as a separate lifecycle

With resale-enabled configuration, submit a separate eligible owned ticket through the supported Customer flow. Verify eligibility, submitted price/fees, pending state, and whether the original ticket remains usable while listed according to policy.

Complete purchase as another Customer through the supported public flow. The new Customer must receive one usable entitlement; the original ownership/validity and seat claim must follow policy. Reopen the resale status and both orders. Separately reconcile seller proceeds and payout eligibility using approved read-only test records; purchase completion is not proof a seller payout happened.

Test cancellation/expiry, sold-versus-cancel competition, and refund/dispute-generated Resale in isolated backend/sandbox tests where applicable. Do not create a real payout as a handbook verification step.

### Trace one seller ticket through a second purchase

Start with a resale-enabled Event and a signed-in Customer who paid $80 by card for two activated $40 GA tickets. Call the selected ticket A and its retained sibling B. For this example, use a Showpass-settled original payment within the refund window, the same $40 price for the resale Ticket Type, and zero fees, taxes, discounts or credits. Use another Customer to purchase A’s resale inventory. Record the original sale reference, both ticket IDs, resale submission, second sale reference and seller refund reference.

| Handoff | What the product records | What an integration or end-to-end check should prove |
| --- | --- | --- |
| Seller lists A | The existing Invoice remains the original $80 purchase. A enters **Resale pending**. The submission stores the selected ticket and calculated seller refund. B stays with the seller. Inventory availability follows the configured resale Ticket Type and waitlist. | In **My Orders → Order options → Resell your tickets**, select only A and review the refund amount. Reopen the order. A has the listing, B remains usable and no seller refund has been paid merely for listing. Use a resale fixture where the second buyer can reserve that exact listing. |
| Second Customer completes payment | The purchasing basket supplies a new sale, its own Invoice Item and an issued admission. The per-ticket resale row retains A’s original invoice line and the new buyer’s sale line. Finalization marks original A **Resold** and excludes it from the original group’s active quantity. | Reopen both accounts and match the new buyer’s ticket to the intended Event and Ticket Type. For assigned seating also match the seat. In **Operations → Check-in**, original A must be refused, the new ticket must admit once, and B must remain available to its original holder. |
| Seller refund completes | For a Customer-originated listing the refund uses the original invoice, selected resale tickets and their saved refund amounts. A refund adjustment carries the resale reason. | Match the $40 seller refund to A on the original order and its approved payment evidence. The buyer’s $40 receipt and the seller’s listing status alone cannot prove the seller received funds. The other $40 ticket stays paid and usable. |
| Finance reconciles the Organizer | The original sale, second buyer’s sale and seller refund are distinct contributions. Under this fixture they contribute **+$80, +$40 and −$40**, leaving **$80** across the three entries. | In **Operations → Transactions**, find both sale references and the refund adjustment. In **Insights → Reports → Settlement Report**, select the payout invoice for each applicable period and compare the signed contributions to **Finance → Payouts → View Detail**. If the original sale settled earlier, its $80 belongs to the earlier payout. Keep the seller’s refund reference separate from the Organizer’s Payout ID. |

**Branches that need a different expectation**

- **Withdrawal.** On separate listings, withdraw before allocation and again while a buyer holds an allocation. With no allocation, verify the original ticket is restored and its released resale inventory is withdrawn. With an active allocation, check the withdrawal request, release the buyer basket and verify final restoration once. B remains unchanged in both paths. [Buyer resale guide](https://help.showpass.com/hc/en-us/articles/20631252201623-Ticket-buyer-guide-How-to-resell-your-tickets) · [[02 Feature QA/Domain/Orders and Ticket Lifecycle#Withdrawing a ticket from resale]]
- **Seller refund failure.** In a controlled payment-integration test, a provider rejection can leave an internally recorded refund, a resold original ticket and a submission in **Refund failed**. Check the buyer’s ticket, failure state, recovery notification where enabled and eventual seller payment separately. Verify recovery pays the seller once. For an original invoice past the Stripe refund window, the source also allows Venue credit when resale bank refunds are disabled. Check that destination against the Customer’s credit balance.
- **Fees and gateways.** Use the saved resale refund quote and the new buyer’s sale-line fees to calculate expected amounts. In the backend’s absorbed $2 resale-fee fixture, Organizer proceeds on the resale are reduced by $2 and ordinary items in the basket carry no resale fee. For an Organizer-owned processor, reconcile externally collected amounts with the processor and match applicable Showpass fee or credit lines to settlement. A system-originated resale following a refund or void skips a second refund to the original holder.

**Implementation proof, Not run.** At `web-app` revision `ee602aa231cb`, `apps/tickets/models/ticket_lifecycle/ticket_resale.py` links the individual ticket to `original_invoice_item`, `sale_invoice_item` and the purchasing basket. In `apps/tickets/services/resale/`, `process_resale_submission.py` calculates the original-ticket refund and lists the selected items, `basket_resale_refund_finalization.py` selects resale work for the paid basket, and `refund_resale_submission.py` writes the refund result and ticket status. `apps/tickets/tests/resale/test_resale_fee.py` contains the resale fee assertions. `apps/financials/services/payout_service/base/base_aggregator.py` aggregates the saved resale fee statistics into settlement. [[02 Feature QA/Domain/Reporting and Connected Services]]

## Senior-QA variations

Mixed Package barcodes; multiple Attendees on one order; required attendee information; authorized Employee reprint; transfer limits; partial Refund after one admission; scan on two supported devices; stale saved PDF after Transfer; wrong Venue/Event selected; public app/webview delivery; and repeated resend requests.

Use actual scanner/camera/print quality and native-wallet evidence when affected. Browser lookup assertions cannot replace those checks.

**Source route:** B4, B10, B19 and backend terminology. Record exact identities and ticket references, not just total count.

Use [[00 Start Here/Showpass QA Handbook/14 Checkout and Post-Purchase Coverage|the complete purchase checklist]] to retain related information, messages, analytics, external admission and reporting outcomes. Shipping sources: B28, the [Ticket Item API](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/venue_based/viewsets/ticket_items.py>) and the [Fulfillment dialog](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/transactions/ui/components/modals/UpdateFulfillmentModal/UpdateFulfillmentModal.web.tsx>). Pass generation and a usable installed wallet pass are separate evidence.

## Source-backed cautions and automation reference

**Business risk:** a valid paid ticket is not obtainable, wrong barcode is printed, duplicate scan admits someone twice, or transferred/resold tickets retain the wrong owner/validity.

**Automation:** supported order/delivery/ownership journeys and browser check-in where applicable; backend barcode/eligibility/idempotency/payout tests. Physical camera/scanner, print quality, and native wallet behavior need separate evidence. Source route: B4, B19, B10.

## Maintained legacy Check In coverage

2026-10-16: [[03 Test Cases/Check In/check-in-qase-test-cases|Legacy Check In cases and remaining gaps]] records 29 published additions (SPT-5473–5501) and updates to SPT-1663/1664 in [suite 184](https://app.qase.io/project/SPT?suite=184), with complete field readback. Membership cases in suite 185 remain unchanged. The product-only preset mismatch and held revisions are explicit. Publication is not admission, export, recovery or physical-device execution proof.

## Maintained digital wallet branding coverage

2026-10-16: [[03 Test Cases/Organizations/organization-settings-qase-test-cases#Branding → Deliverables → Digital Wallets|Digital Wallets cases and retained gaps]] records **SPT-5502–5513**, enhanced **SPT-65**, and unchanged-content **SPT-4742** in [Digital wallets (1179)](https://app.qase.io/project/SPT?suite=1179): 14 direct cases verified by full readback. Organization-only inherited pass refresh and a supported failure/retry recipe remain held; SPT-4899 is unchanged. Published definitions do not establish native pass appearance, admission or release readiness.

## Maintained Orders wallet-saving coverage

2026-10-30: [[03 Test Cases/Digital Wallets/orders-digital-wallet-qase-test-cases|Orders wallet cases and remaining gaps]] records **14 new cases SPT-5848–5861** and updates to **SPT-3794/4129** in [Wallet, Barcodes & Receipts (1015)](https://app.qase.io/project/SPT?suite=1015). All written fields were verified by readback. Ticket and product saving have separate selected-item and whole-order cases; one membership-saving case covers different benefits. Android app bulk saving and first-time NFC linking remain unresolved. No product tests were executed; publication does not prove installed-pass behavior or admission.

The same parent suite now contains seven child folders, **1233–1239**, grouping all **30 cases** into Tickets, Products, Memberships, NFC Tickets, Orders and Receipts, Wallet Access and Recovery, and Pass Updates and Validity. The organization changed only case folder assignments; all 30 cases were read back and their content verified unchanged. The linked note records the exact destinations.

All 30 titles now use **Core - User - My Orders -** followed by a short action matching the owning folder. This separately approved title-only cleanup was read back and verified; folder assignments and every other case field remained unchanged. The linked note retains the previous and published titles.
