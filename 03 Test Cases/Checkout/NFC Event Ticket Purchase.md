# NFC Event Ticket Purchase

## Qase case

### TC-1: Public Checkout - Tickets - Purchase a ticket for an NFC-only event

**Description:** A signed-in customer buys one paid ticket from a public NFC-only event page. Verify the correct paid order and issued ticket appear in My Orders and the ticket shows NFC Entry. NFC tickets support phone tap admission.

Start in WebPublic. Use Dashboard and Stripe to verify the payment for the same order.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| Dashboard | Desktop |

**Priority:** high

**Preconditions:**

- Obtain the fixture details from the Organizer before buying. Record the Beta public event URL, venue name, event name and date, available paid Ticket Type, and expected currency. Use an in-person admission ticket with **Email** delivery and no seat selection or required questions after checkout.
- Ask the Organizer to confirm the saved settings. The event is NFC-pass-only with zero post-purchase delay, the Ticket Type uses **Default** barcode delivery (available immediately), and the venue has NFC tickets on and Order Barcode off. Mark the test **Blocked** before buying if these details are unavailable.
- Use a signed-in test customer with an empty basket and approved test card details for the event's Stripe test gateway. Use an account assigned only to this purchase during the run.
- Arrange for a payment verifier who can view the venue's Beta Dashboard Transactions and has access to **Payments** in the matching Stripe test account.

**Postconditions:**

- Save the Order ID, payment reference, ticket name, amount and currency in the run evidence. Retain the order and ticket.
- If payment remains pending or its outcome is unclear, record the attempt and stop before submitting again.

**Tags:** public, checkout, nfc

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| While signed in on Beta, open the supplied public event page. Select **Buy Tickets** and set the prepared Ticket Type quantity to 1. | Recorded event and Ticket Type | The correct event is open and one ticket of the chosen type is selected. |
| Select **Checkout**, using **Continue** first if shown. Complete required buyer information, then check the ticket and quantity in the order summary and record the total and currency. | One ticket and the signed-in test customer | The summary contains one ticket for the chosen event and shows a payable total in the recorded fixture currency. |
| Enter the approved test card details and select **Complete transaction** once. Record the submission time with its time zone and the **Order ID** on confirmation. | Approved Stripe test card | **Order confirmed** appears with an Order ID. |
| Select **View order**. Compare the Order ID, event and paid total with confirmation and the recorded checkout amount. | Recorded Order ID, total and currency | The same order shows the intended event and date and the recorded amount next to **Paid**. |
| In the same account, open **My Orders** and check for new paid orders for the event from this run. Select **View order** for the recorded Order ID. Reopen it once if the ticket section still shows processing. | Recorded Order ID and Ticket Type | There is one new paid order for the event. Its ticket section shows the intended Ticket Type, **Ticket 1 of 1**, and **NFC Entry** under **Status**. Record a pending result if the ticket is still processing. |
| Give the payment verifier the Order ID, test buyer email, submission time and paid amount. In the venue's Beta Dashboard, the verifier opens **Operations → Box Office → Transactions**, enters the Order ID in **Transaction ID**, opens the matching sale and records its **Charge ID**. | Recorded Order ID and venue | The matching transaction has a Charge ID for the paid order. Mark this check **Blocked** if the verifier cannot obtain the Charge ID. |
| In **Payments** for the matching Stripe test account, the verifier opens the recorded Charge ID. Review successful charges for the test buyer email from the recorded submission time through this check. Record the matching references, status, amount, currency and charge count. | Charge ID, test buyer email and submission time | Exactly one successful charge is tied to this checkout. Its amount and currency match the paid order. Mark this check **Blocked** if the verifier cannot confirm the charge count or match the charge to the order. |

## Coverage and source

- SPT-3287 verifies a standard single-event purchase across multiple payment and view variants. TC-1 exercises one paid Web Public route with an NFC-only fixture and checks the NFC Entry result on the newly issued ticket.
- SPT-555 and SPT-3369 use a successful NFC purchase to check the email. SPT-3368 and SPT-4129 begin with an already purchased NFC ticket or order. TC-1 carries the newly recorded Order ID from checkout through paid order and ticket access.
- The backend requires venue NFC support and rejects NFC-pass-only events if Order Barcode is enabled. Even with zero post-purchase delay, a confirmation can arrive before issuance completes. See `web-app/apps/tickets/models/event_management/event.py`, `apps/tickets/services/purchase/ticket_basket_purchase_service.py`, and `apps/tickets/services/fulfillment/ticket_generator_service.py`.
- Checkout shows **Order confirmed**, **Order ID**, and **View order**. Order details show **NFC Entry** for an eligible NFC-only ticket. Dashboard Transactions displays the charge ID to correlate the Showpass order with Stripe. See `showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/components/confirmation/OrderStatus/OrderStatus.web.tsx`, `packages/core/src/app-contexts/user/features/account/features/my-orders/utils/order-detail/invoice-item-display.ts`, and `packages/core/src/app-contexts/dashboard/features/transactions/ui/components/transactions-detail/IdentifierRow.web.tsx`.

## Status

Published as [SPT-6116](https://app.qase.io/case/SPT-6116) in [Core - Checkout → Ticket Purchases](https://app.qase.io/project/SPT?suite=1283&view=2). QA Lead decision **Ready to use**. Qase readback matched the approved title, description, prerequisites, postconditions, tags, parameters and all seven steps. Execution **Not run**.

SPT-3287, SPT-3288, SPT-3290, SPT-4066, SPT-4069 and SPT-6037 moved from **Core - Events** to **Ticket Purchases**. Qase readback confirmed that each case kept its original ID and content. The new suite contains those six cases and SPT-6116.
