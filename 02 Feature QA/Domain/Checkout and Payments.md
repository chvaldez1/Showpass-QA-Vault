---
title: Checkout and Payments
domain_id: SP-CHECKOUT-PAYMENTS
tags: [qa/domain]
aliases: [Cart, Basket, Paid order, Payment Intent, Box Office checkout]
---

# Checkout and Payments

## QA checks

The existing Event, purchasable items and applicable Venue configuration come first. Selection creates or updates a Ticket Basket. A completed purchase links it to a new invoice and financial lines and initiates issuance and delivery. Start with the exact guest, Customer or Box Office entry and confirm the enabled gateway and allowed payment fixture. Use an eligible control journey. Verify the final amount, one paid order, exact issued items and the order visible to the correct person. Test pending, decline, cancellation, retry and expiry only where the client or gateway supports them. During pending, preserve the first attempt and observe the approved status until it resolves. Confirm that retry never creates an extra charge, invoice or entitlement. Stop at Review when payment is out of scope.
- When an expired basket loses an item, match the recovery order and reported recovered amount to the remaining line.

## Identity and channels

| Starting path | Rule or limitation |
| --- | --- |
| Guest or signed-in Customer Event → Buy Tickets → Review → checkout | Shared frontend repository selection uses the user-based basket for both guest and signed-in paths. Ownership and permitted basket lookup are enforced in the user endpoint. Guest checkout derives from the payment Venue, with separate anonymous purchase access checks. A configured single-Event purchase rule can prevent combining two Event occurrences. |
| Embedded checkout or popup | Verify the authorized host, the specific instance, and recovery or confirmation on that host. Shared components do not establish feature parity for wallet, redirects, processing or resizing. |
| Venue Employee → Box Office → Checkout | Uses a venue-scoped basket and requires Use Box Office. Hold actions have a separate permission. Payment options depend on staff, payment method and purchase context. Cash, Square Terminal, web card and other flows require their own proof when the acceptance outcome differs. Electron, kiosk and physical terminal support is environment- and configuration-dependent. |

## Purchase lifecycle

| Record or milestone | Required distinction |
| --- | --- |
| Ticket Basket and item groups | The saved cart is a reserved selection. Compare exact type, variant, seat and quantity and which edits persisted. Eligible uninvoiced baskets are checked against expiry and status before release. An active cart or HTTP success from validation does not prove a sale. |
| Provider attempt | Provider and application state can diverge while checkout is pending. For Stripe payment intent success, the handler resolves the intended basket and delegates finalization. Square Terminal has a separate callback path. Match the eventual state against the same attempt rather than sending another purchase immediately. |
| Invoice and Invoice Items | The purchase service locks the basket and checks for an existing invoice. An already-finalized webhook replay can return that invoice and a second direct purchase is rejected. At successful save the basket links to the invoice and becomes paid, the total is reconciled and financial lines save. Waitlist enrollment can return before invoice creation. |
| Fulfillment | Issued tickets, any delivery, wallets and admission are later proof targets. A recovered receipt can locate the order. Use the original reference to verify item identities, recipient and enabled delivery separately. |

**Observed previously.** A Beta browser check exercised public dialog transitions and recorded accessible-name failures. Payment and embedded isolation were outside the evidence available for that run. Use the exact result rows to distinguish a confirmed UI outcome from purchase readiness. [[03 Test Cases/Event Discovery/Beta discovery and checkout dialogs - 2026-12-06#Results]]

For checkout totals and participant checks, use [[02 Feature QA/Domain/Pricing and Promotions]] and [[02 Feature QA/Domain/Questions and Purchaser Information]]. Use [[00 Start Here/Showpass QA Handbook/14 Checkout and Post-Purchase Coverage]] for completion milestones and [[03 Test Cases/Checkout/Checkout Money Movement Test Drafts]] for candidate scenarios. Check the selected product's published cases and current execution before claiming coverage.

## Recovering a basket with changed stock

**Documented.** A recovery link rebuilds the available portion of an expired basket. If one of two Ticket Types sells out, check the remaining line and the amount collected on the replacement order. The original basket value and the recovered amount answer different questions on the Organizer’s Abandoned carts page. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/44546823236887-Organizer-guide-Abandoned-carts)

## Source evidence

- web-app | apps/tickets/api/user_based/viewsets/baskets.py | UserBasedTicketBasketViewSet uses permitted basket scope, enforces anonymous access and supports validation-only purchase checks
- web-app | apps/tickets/api/venue_based/viewsets/baskets.py | VenueBasedTicketBasketViewSet scopes basket and permissions and treats validation separately
- web-app | apps/tickets/models/order_management/order_basket.py | TicketBasket.allow_guest_checkout reads payment Venue setup
- web-app | apps/tickets/models/order_management/order_items.py | TicketItemGroup.validate_single_event_purchase_only
- web-app | apps/tickets/services/holds/expire_eligible_ticket_baskets.py | ExpireEligibleTicketBasketsService._expire_candidate checks eligible status, cutoff and absence of invoice
- web-app | apps/tickets/services/purchase/ticket_basket_purchase_service.py | BaseTicketBasketPurchaseService.purchase and _finalize_and_save_invoice_and_basket
- web-app | apps/integrations/services/stripe/webhook_handlers/payment_intent/payment_intent_succeeded.py | PaymentIntentSucceededService._process binds the callback to the intended basket
- web-app | apps/integrations/services/square/webhook_handlers/checkout/checkout_updated.py | SquareTerminalCheckoutService.process_webhook_event
- web-app | apps/tickets/services/fulfillment/issued_ticket_post_purchase_finalization.py | IssuedTicketPostPurchaseFinalizationService.finalize
- showpass-frontend | packages/core/src/shared/modules/basket/factory/BasketRepositoryFactory.ts | Shared guest, Customer and venue repository selection
- showpass-frontend | packages/core/src/app-contexts/public/features/checkout/ui/pages/CheckoutPage.web.tsx | Public checkout wizard, payment provider and redirect handling
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/box-office/checkout/hooks/checkout/useCheckout.ts | Box Office payment options and seller restrictions
- showpass-playwright | docs/playwright-handbook/guides/checkout-payments.md | Assigned test purchasing setup and regression checks, execution unverified in this audit
- Documented, accessed 2026-12-09. [Organizer Box Office sales guide](https://help.showpass.com/hc/en-us/articles/26289111537303-Organizer-guide-Box-Office-Sell-tickets-products-and-memberships)
- Pinned revisions and freshness workflow. [[01 Repositories/Showpass QA Source Map]]
