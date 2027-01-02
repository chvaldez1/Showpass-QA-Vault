---
title: Orders and Ticket Lifecycle
domain_id: SP-ORDERS-TICKET-LIFECYCLE
tags: [qa/domain]
---

# Orders and Ticket Lifecycle

## QA checks

- Start with a paid original order and name the exact issued item, original Invoice line, and current owner. For a refund, void or exchange, predict money/credit, entitlement, seat or stock and downstream reporting separately. Check the affected line and one untouched sibling. Pair an exchange quote with saved original/replacement orders and the agreed credit or new payment.
- For a partial transfer, distinguish the existing sender order and selected tickets, pending transfer, and newly received order/items. Reopen both accounts after claim, compare retained versus received quantities, and verify required recipient answers at the right scope. An accepted request can still be processing.
- For shipping, compare one changed eligible item with an unchanged item, then reopen the order aggregate. For Check In, prove the selected item, one saved History entry and the count change. Try a valid duplicate control on the same authorized test item and verify there is no extra admission.
- For resale withdrawal, distinguish an unallocated listing from one in a buyer basket. For shipping corrections, check the selected order and an untouched order, then compare unfulfilled and partially fulfilled orders.
- Compare sibling tickets before and after delayed barcode release.

## Refund, void and exchange

An **Invoice** represents a financial transaction. An **Invoice Item** is one financial line. The corresponding issued Ticket or Product entitlement has its own state. A refund can return money or issue credit under policy. A void changes the entitlement according to the action, with financial consequences determined by the actual void workflow. An exchange applies eligible credit toward replacement items. Start from **Account → My Orders → Order Options** for a Customer, or from the authorized **Transactions** or **Box Office** route for staff. [Transactions page FAQ](https://help.showpass.com/hc/en-us/articles/42608113720215-Transactions-page-FAQ) · [Configure ticket exchanges](https://help.showpass.com/hc/en-us/articles/15277304630551-Organizer-guide-How-to-enable-and-configure-ticket-exchanges)

- **Verified from source.** Customer self-refund eligibility and amounts are checked by distinct services. The venue policy rollout, self-refund setup, policy enabled state, mixed-cart mode, item settings and cutoff can change eligibility. The service evaluates Package descendants and linked Product constraints. Compare an eligible selection with a different blocked selection on dedicated test orders. For staff refund types, the authorized choices can depend on both the invoice and the Employee's refund-type permission.
- **Verified from source.** The staff invoice **Void** action validates the invoice and selection, then returns a job reference. Check the final Invoice and selected issued items after the job. For a ticket-only void entered through Check In, check the item's separate History action and validate any inventory and order effects required by that path. Reconcile the payment and reporting outcomes with the authorized void policy.
- **Verified from source.** A completed protection-only refund can leave a positive admission balance eligible for a standard exchange. The classification checks all invoice lines including hidden Package children, compares refund totals across channels, and rejects unfinished refunds or non-protection amounts. The quote also checks the sale, positive amount and current eligibility. Use an otherwise eligible order with a protection-only refund, and a matched order with a ticket refund. Reopen the original and replacement orders, reconcile the credit and residual payment, then verify each original and replacement ticket's usability under the approved policy.
- **Historical discrepancy.** October's SPW-21227 recorded that enabling customer self-refunds hid **Exchange items** in a prior frontend trace. At the pinned frontend revision `OrderOptionsList` uses the Exchanges module and visibility helper plus `canExchange` and item predicates. The traced button predicates have no direct `enable_automated_returns` check. The October ticket's product expectation and the current deployed behavior remain open. Compare two approved fixtures with known settings before reusing the October symptom as current behavior. The reported Web Box Office error needs its own evidence. [[02 Feature QA/Refunds and Exchanges/SPW-21227-customer-refunds-block-exchanges]]

## Transfer and delivery

**Verified from source.** The existing sender order supplies the exact issued items. **Transfer to a friend** creates a pending transfer. Recipient acceptance checks the signed-in receiver and that the transfer is pending, then submits a claim job. Group Sales can have different receiver rules under the email-check switch. The worker independently checks recipient, consent and required responses before claiming. The transfer Venue must enable both the Next.js Order Form and post-purchase question flags for the custom-question path. The requirements service uses paid form evidence and maps responses to recipient item groups. Confirm the recipient's new order, the exact received items and their saved answers. Confirm the sender's retained items, original answers and completed status in a fresh view. Separate hidden child and full single-barcode Package cases where applicable. [[02 Feature QA/Domain/Offerings and Memberships]] · [Transfer tickets or products](https://help.showpass.com/hc/en-us/articles/360023831873-Ticket-buyer-guide-How-to-transfer-tickets-or-products)

For an ordinary completed claim, follow the original paid invoice to the recipient’s transfer invoice and the original selected ticket to its new recipient copy. Verify the untouched sibling and reconcile the original sale proceeds once. The [[03 Test Cases/Group Sales and Transfers/Transfer Group Sales#A paid ticket moves to a new holder|two-ticket transfer example]] includes pending cancellation, duplicate claim, door and payout proof.

**Observed** in beta on November 23, 2026. The sender-side pilot showed one pending group of three items and one available item after sending three of four. In the acceptance run, user-supplied recipient evidence supported receipt of three items on each of the Public and Web Box Office paths. Missing-answer rejection before acceptance and the third per-ticket saved answer remain unverified. A fresh check needs an authorized recipient session and both flags verified for the same Venue. [[03 Test Cases/Group Sales and Transfers/Partial Ticket Transfer Pilot - 2026-11-23]] · [[03 Test Cases/Group Sales and Transfers/SPT-6025 Transfer Acceptance Browser Run - 2026-11-23]]

**Verified from source.** Shipping updates apply to eligible `TicketItem` and `Member` records in the active Venue and save operator attribution. An item with shipping not applicable cannot be moved into a shipping state. Eligible item states aggregate to order **Fulfilled**, **Unfulfilled**, or **Partially Fulfilled**. From a paid order with two eligible items, update one through **Update fulfillment status**, reopen the item and aggregate, then confirm the second is unaffected. Electronic delivery, shipping preparation, carrier delivery and Product pickup require their own proof. [[00 Start Here/Showpass QA Handbook/Playbooks/15 Delivery Check-In Transfers and Resale]]

**Verified from source.** A paid order can exist while staff ticket codes are still being prepared. The invoice ticket-code handler waits for `post_purchase_completed`. A separate scheduled path activates delayed barcodes and can enqueue a new purchase-confirmation email based on the group's delivery context and the basket email setting. For delayed delivery, record what the order shows before the release window, then compare item readiness and the approved test inbox after the window. First issuance, barcode activation and email arrival have different evidence.

**Verified from source.** A resale submission marks selected tickets as resale pending and applies inventory and seat updates. When a buyer's basket pays for a resale, refund finalization for the seller has its own processing boundary. Reopen the listing, original ticket and buyer's received ticket, then use approved evidence for the seller's financial result. A completed buyer purchase alone can miss a failed seller refund. [[00 Start Here/Showpass QA Handbook/Playbooks/15 Delivery Check-In Transfers and Resale#Resale as a separate lifecycle]]

## Check In and entitlement use

**Verified from source.** Staff Check In resolves the item using the active Venue and intake selection. The lookup rejects pending-transfer tickets and ambiguous single-barcode Package children. A separate History write applies the admission or pickup and revalidates the item, active Venue and permitted action. `TicketHistory` updates item state and saves the action under locks. For a one-use ticket, reopen **Item History** and confirm one result and one count change, even if a retry returned a successful response. Match any multi-scan retest to its authorized allowance. A Product pickup records an operational handoff. A Product Return can undo that handoff. [Organizer guide to Check In](https://help.showpass.com/hc/en-us/articles/44548335493143-Organizer-guide-Check-in)

**Observed** in October beta. The new Check In view recorded one admission, a rejected duplicate, and one Product pickup with an independent Return/re-scan proof. The smoke also saw earlier rows during a selection change, without submitting an action from those rows. Wrong-item admission under a stale selection and restricted-role denial remain unverified. [[03 Test Cases/Check In/check-in-beta-new-page-smoke-2026-10-22]]

## Buyer shipping address corrections

**Verified from source** at the revisions cited in the [[03 Test Cases/Customer Accounts/Customer Accounts QA Library#Shipping address corrections|shipping address cases]]. The Customer action targets the selected transaction. The service validates fulfillment and destination, then writes a new address for the invoice and its purchased baskets. The manual country selector uses the Venue’s allowed destinations. Compare two orders that begin with the same address and reopen both after a correction. Partially fulfilled orders need a separate check against an editable order from the same session.

## Withdrawing a ticket from resale

**Conflicting Help guidance, corroborated self-service path.** One article directs the seller to Support. Another describes **Cancel Resale** on the order. The pinned frontend shows the cancel control for a pending submission. The backend can record a withdrawal request while a buyer holds the ticket in a basket. Compare an unallocated listing with a listing held by a buyer who later releases it. Reopen the original seller’s order and check when the ticket becomes usable again. [Official resale guide](https://help.showpass.com/hc/en-us/articles/18150792867479-Ticket-Buyer-Guide-Showpass-Official-Resale) · [Buyer resale guide](https://help.showpass.com/hc/en-us/articles/20631252201623-Ticket-buyer-guide-How-to-resell-your-tickets)

Pinned source: `showpass-frontend` → `InvoiceResalesDetail.web.tsx` (`isCancelResaleVisible`), and `web-app` → `apps/tickets/services/resale/cancel_resale_submission.py` (`request_withdrawal`, `release_allocations`). See [[01 Repositories/Showpass QA Source Map]] for revisions.

## One order with two barcode release times

**Documented and corroborated in source.** Delivery mode and delay hours each resolve from Ticket Type to Event to Venue. For an ordinary electronic ticket, an explicit **Default** on its Ticket Type can give it immediate activation while a sibling inherits the Event delay. Scheduled release changes the existing ticket’s activation state. The buyer already owns the ticket. [[01 Repositories/Showpass QA Source Map#Coda product documentation|Coda – Delayed Barcode Delivery]]

| Handoff | Worked example and expected evidence |
| --- | --- |
| Organizer setup → purchase | Use a preconfigured Event starting Saturday at 18:00 local time with a 24-hour release window. **Balcony** inherits the Event setting and **Floor** explicitly uses Default. Buy one of each on Thursday in one order. Record the transaction reference, both issued ticket IDs, their types and the Event time zone. |
| Purchase → release job | Before Friday at 18:00, both issued items belong to the purchaser. Floor is active and Balcony is withheld. After the window opens and the release job finishes, re-read the same IDs. Balcony is active, Floor remains active and the original order still contains two items. A separate Balcony purchase inside the window should activate at issuance. |
| Release job → buyer | From the signed-in buyer’s account menu, open **Orders** and the matching transaction. Inspect each ticket’s code availability before and after the window. Match by ticket identity or type without retaining barcode contents. For email delivery proof, check the eligible basket’s test inbox separately. The release job can request one confirmation per eligible basket with `send_receipt=False`. |

**Source at `web-app` `ee602aa231cb`.** In `apps/tickets/models/event_management/{event_ticket_types,event}.py`, see `validated_barcode_delivery` and `validated_barcode_delivery_delay`. In `apps/tickets/models/ticket_lifecycle/ticket.py`, `TicketItem.set_barcode_delivery_delay` handles purchases inside the window. `ActivateDelayedTicketBarcodesService.activate_due` in `apps/tickets/services/fulfillment/activate_delayed_ticket_barcodes.py` updates due items and groups eligible email requests by basket. The times above describe an example fixture. **Execution: Not run.**

## Source evidence

Revisions and checkout locations are recorded in the [[01 Repositories/Showpass QA Source Map]]. Public Help links were accessed 2026-12-09.

- web-app | apps/financials/services/invoice/customer_return_eligibility.py | `CustomerReturnEligibilityService.evaluate`, `_apply_package_blockers`, `_apply_linked_product_blockers`
- web-app | apps/financials/api/user_based/viewsets/invoices.py | Return quote and `customer_return_eligibility`
- web-app | apps/financials/services/refunds/refund_type_permissions.py | `RefundTypePermissionService`
- web-app | apps/financials/api/venue_based/viewsets/invoices.py | `VenueBasedInvoiceViewSet.void`, `tickets`
- web-app | apps/financials/services/invoice/exchange_refund_policy.py | `only_protection_fee_refunded`
- web-app | apps/financials/api/exchange_quote.py | `get_exchange_quote`
- web-app | apps/tickets/api/user_based/viewsets/transfers.py | `claim`, `_custom_question_collection_enabled`, `response_requirements`
- web-app | apps/tickets/services/transfers/claim_ticket_transfer.py | `is_ticket_transfer_recipient`, `ClaimTicketTransferService.claim`
- web-app | apps/tickets/services/transfers/transfer_response_requirements.py | `validate_and_normalize_responses`, `map_responses_to_recipient_item_groups`, `get_paid_group_forms`
- web-app | apps/tickets/services/shipping_fulfillment/fulfillment_service.py | `UpdateShippingFulfillmentStatusService`
- web-app | apps/financials/models/base/shipping_status.py | `update_shipping_fulfillment_status`
- web-app | apps/tickets/services/fulfillment/activate_delayed_ticket_barcodes.py | `ActivateDelayedTicketBarcodesService.activate_due`
- web-app | apps/tickets/services/resale/process_resale_submission.py | `ProcessResaleSubmissionService.execute`
- web-app | apps/tickets/services/resale/basket_resale_refund_finalization.py | `BasketResaleRefundFinalizationService.finalize`
- web-app | apps/tickets/services/scan/services/ticket_retrieval.py | `TicketRetrievalService.retrieve_ticket`, `_get_relevant_tickets`
- web-app | apps/tickets/api/venue_based/serializers/ticket_items.py | `VenueBasedTicketHistorySerializer.validate`
- web-app | apps/tickets/models/ticket_lifecycle/ticket.py | `TicketHistory.save`, `_add_ticket_history`, `_update_ticket_item`
- showpass-frontend | packages/core/src/app-contexts/user/features/account/features/my-orders/ui/components/OrderOptionsList.web.tsx | Exchange, return and transfer controls
- showpass-frontend | packages/core/src/app-contexts/user/features/account/features/my-orders/utils/order-actions/order-action-availability.ts | `areExchangesEnabled`, `canExchangeInvoiceItems`
- showpass-frontend | packages/core/src/shared/modules/financials/domain/invoice/exchange/specifications.ts | `canExchange`
- showpass-frontend | packages/core/src/app-contexts/public/features/checkout/components/checkout-accept-transfer/CheckoutAcceptTransfer.web.tsx | Requirements, claim and recipient shipping prompt
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/transactions/ui/components/modals/UpdateFulfillmentModal/UpdateFulfillmentModal.web.tsx | `Update fulfillment status` control
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/check-in/hooks/useCheckInTicketHistoryActions.ts | `performTicketAction` and fresh remote state

For actor and settings selection, use [[02 Feature QA/Domain/Actors Channels and Controls]]. For independent adjustment fixtures and expenses, use [[00 Start Here/Showpass QA Handbook/Playbooks/08 Refunds Voids and Exchanges]].
