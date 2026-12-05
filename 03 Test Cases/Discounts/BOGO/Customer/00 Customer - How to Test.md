---
title: "Customer \u2014 How to Test"
date: 2026-10-04
tags:
  - qa/bogo
status: Develop drafts updated 2026-12-02. Not run.
---

# Customer — How to Test

## Start with these three tests on develop

BOGO means **Buy One, Get One** in these tests. With a $20 ticket, the customer still picks **two** tickets. The offer takes $20 off the ticket price. Fees and tax can still affect what the customer pays.

Use the assigned test environment in a desktop browser. The first two cases stop at checkout. The third creates a test order. Each case starts with a test Event and an active offer that already exist. [[03 Test Cases/Discounts/BOGO/Organizer and Venue/00 Organizer and Venue - How to Test#Before handing over a test Event|What the organizer supplies]]

### TC-1: Apply an automatic buy-one-get-one offer

**Title:** Public Checkout - Discounts - Apply an automatic buy-one-get-one offer

**Description:** A customer picks one $20 ticket, adds a second ticket to get $20 off automatically, then removes one ticket to check that the discount clears.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in with the assigned test customer and use an empty cart in the test environment.
* Use one published test Event in the assigned Organization. **General Admission** costs $20, has at least two tickets available, and lets a customer select one or two tickets without assigned seats.
* Match the regular public Event URL and ticket name to the Organizer Tester's setup record for that environment. The record must identify the Event, ticket type and saved offer by ID. It must show one active, public **Automatic** offer for online checkout. The same ticket type counts on both sides of **Buy 1, Get 1 at 100% off** with at least one reward available. Start without other offers or credits.
* The setup record must show `enable_bogo_discounts` and `enable_multi_auto_discount` ON globally, the Venue ID in `multi_auto_discount_venue_ids`, and a Standard or Premium Venue with **Allow auto discount** and **Allow multi discounts** ON. It must also show `enable_customer_basket_extend` ON for the Venue so ticket quantities are editable on **Review**. If the matching record is missing, mark the test **Blocked** before adding tickets.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the supplied Event page. Select the Event's ticket button (usually **Buy Tickets**), choose one **General Admission** ticket and select **Checkout**. | Quantity 1. Leave the code field empty. | Checkout's **Cart** shows one ticket and a **Subtotal** of $20. There is no **Applied discount** row. |
| On **Review**, use **+** beside the ticket to add one. Wait for **Cart** to update. | Quantity 2. Leave the code field empty. | **Cart** shows two tickets and a **Subtotal** of $40. **Applied discount** shows $20 off. |
| On **Review**, use **−** beside the ticket to remove one. Wait for **Cart** to update. | Quantity 1 | **Cart** shows one ticket and a **Subtotal** of $20. The **Applied discount** row disappears. |

**Postconditions:**

* On **Review**, select **Remove** beside the ticket and confirm **Remove**. Check that the cart is empty. Stop before payment.

### TC-2: Apply a buy-one-get-one code to two tickets

**Title:** Public Checkout - Discounts - Apply a buy-one-get-one code to two tickets

**Description:** The real offer code needs two eligible tickets. Even with both tickets selected, the customer has to enter the code to get the discount.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in with the assigned test customer and use an empty cart in the test environment.
* Use one published test Event in the assigned Organization. **General Admission** costs $20, has at least two tickets available, and lets a customer select one or two tickets without assigned seats.
* Match the regular public Event URL and ticket name to the Organizer Tester's setup record for that environment. The record must identify the Event, ticket type and saved offer by ID. It must show one active, public **Customer-entered code** offer for online checkout. The same ticket type counts on both sides of **Buy 1, Get 1 at 100% off** with at least one reward available. Start without other offers or credits.
* Use the exact customer code recorded for that offer. The setup record must show `enable_bogo_discounts` ON globally and `enable_customer_basket_extend` ON for the Venue so ticket quantities are editable on **Review**. If the matching record or code is missing, mark the test **Blocked** before adding tickets.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the supplied Event page. Select the Event's ticket button (usually **Buy Tickets**), choose one **General Admission** ticket and select **Checkout**. | Quantity 1 | Checkout's **Cart** shows one ticket and a **Subtotal** of $20 with no **Applied discount**. |
| In **Cart**, open **Add discount or gift cards**. Under **Add discount**, enter the offer code and select **Apply**. | The supplied code | Checkout shows **Invalid discount code!** at the discount field. The cart still has one ticket at $20 with no **Applied discount**. |
| Close the dialog with **×** if it stays open. On **Review**, use **+** beside the ticket to add one. Wait for **Cart** to update. | Quantity 2. Leave the code field empty. | **Cart** shows two tickets and a **Subtotal** of $40 with no **Applied discount**. |
| Open **Add discount or gift cards** and apply the same code again. | The same supplied code | **Cart** shows two tickets and a **Subtotal** of $40. **Applied discount** shows $20 off. |
| On **Review**, use **−** beside the ticket and wait for **Cart** to update. | Quantity 1 | **Cart** shows one ticket and a **Subtotal** of $20. **Applied discount** disappears. |
| On **Review**, use **+** beside the ticket and wait for **Cart** to update. | Quantity 2. Leave the code field empty. | **Cart** shows two tickets and a **Subtotal** of $40. **Applied discount** stays off. |

**Postconditions:**

* On **Review**, select **Remove** beside the ticket and confirm **Remove**. Check that the cart is empty. Stop before payment.

### TC-3: Complete a buy-one-get-one order with a code

**Title:** Public Checkout - Discounts - Complete a buy-one-get-one order with a code

**Description:** A signed-in customer uses a buy-one-get-one code, pays for one of two $20 tickets plus any applicable fees and tax, and gets both tickets on the same order.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts, payment

**Preconditions:**

* Sign in with the assigned test customer in the test environment. Start with an empty cart.
* Use one published test Event in the assigned Organization. **General Admission** costs $20 and lets a customer select two available tickets without assigned seats. Use email delivery and an individual barcode per ticket so you can count the tickets in the completed order.
* Match the regular public Event URL and ticket name to the Organizer Tester's setup record for that environment. The record must identify the Event, ticket type and saved offer by ID. It must show `enable_bogo_discounts` ON globally and one active, public **Customer-entered code** offer for online checkout. The same ticket type counts on both sides of **Buy 1, Get 1 at 100% off** with at least one reward available. Start without other offers, credits or extras.
* Use the recorded customer code and approved test card. The setup record must name the payment provider's test account and the verifier who can find all payments for this test customer during the run. Use the test customer for this purchase only during the run.
* Before checkout, read the expected charge from the Organizer Tester's setup record. It must list the $20 ticket amount after discount, the fees and tax based on the saved Event and Venue pricing, the final charge, and the currency.
* If the matching offer record or code is missing, mark the test **Blocked** before adding tickets. Stop before **Complete transaction** if the test card, verifier, or charge breakdown is missing, or if **Total** differs from the expected charge.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Record the checkout start time. Open the supplied Event page, select the Event's ticket button (usually **Buy Tickets**), choose two **General Admission** tickets and select **Checkout**. | Quantity 2 | Checkout's **Cart** shows two tickets and a **Subtotal** of $40 with no **Applied discount**. |
| In **Cart**, open **Add discount or gift cards**. Under **Add discount**, enter the code and select **Apply**. | The supplied code | **Cart** still shows two tickets. **Applied discount** shows $20 off and **Total** matches the expected final charge. |
| On **Review**, select **Continue** and fill in the required checkout and test card fields. Skip optional extras. If **Total** still matches the expected charge, select **Complete transaction** once and record the **Order ID**. | Approved test payment for the expected final charge | Checkout shows **Order confirmed** with an **Order ID** and the expected **Total paid** in **Order Summary**. |
| Open **My Orders**. Select **View order** for any new entries for the test Event and compare their **Order IDs**. In the matching order, count the **General Admission** tickets using the counter under each ticket. If a card has two tickets, use the right arrow to see the second one. | Checkout start time and confirmed **Order ID** | There is one new **Order ID** for the test Event and it matches confirmation. **Paid** matches the expected charge. The order has two issued **General Admission** tickets across its ticket cards. |
| Give the named payment verifier the **Order ID**, test customer and checkout start time. Ask for all matching attempts in the provider's test account. | Each matching payment reference, amount, currency and status. Match the successful payment to this **Order ID**. | Exactly one attempt succeeded for the expected amount and currency. Mark payment proof **Blocked** if the verifier can't confirm the full list or match the charge to the order. |

**Postconditions:**

* Keep the new order and payment reference as evidence. If checkout times out, give the verifier the test customer and checkout start time. Include the **Order ID** if it appeared. Wait until the first attempt's result is known before trying another payment.

## Develop source references

- Backend `67c2cf776127` defines Automatic and Customer-entered code, checkout eligibility, and the Organizer API. The tests cover code entry, removal when the cart stops qualifying and saved purchase attribution. [Feature overview](https://bitbucket.org/showpass/web-app/src/67c2cf776127b0a8750a1f6a17a831a8869549ae/docs/knowledge/bogo_admin_mvp_rollout.md) · [Basket test cases](https://bitbucket.org/showpass/web-app/src/67c2cf776127b0a8750a1f6a17a831a8869549ae/apps/tickets/tests/test_api_buy_get_discounts.py)
- Frontend `3a832dbe7a5e` displays ticket amounts and discount in the existing Cart and enables Review quantity controls for the saved Venue setting. [Checkout Summary](https://github.com/showpass/showpass-frontend/blob/3a832dbe7a5e9db046a90ab6086fb7ce3714a653/packages/core/src/app-contexts/public/shared/checkout/components/CheckoutSummary/CheckoutSummary.web.tsx) · [Review](https://github.com/showpass/showpass-frontend/blob/3a832dbe7a5e9db046a90ab6086fb7ce3714a653/packages/core/src/app-contexts/public/shared/checkout/components/steps/review/Review.web.tsx)

## October planning and extended cases

The following walkthrough records the October source snapshot. Use the cases above for the current develop checkout path.

Start at the public page of the event supplied by the Organizer. The customer needs no employee permission. The administrator prepares a complete promotion using [[03 Test Cases/Discounts/BOGO/Admin and Support/00 Admin and Support - How to Test|Admin setup guide]]; each copied case repeats the essential setup.

1. Identify ticket types by their displayed names and prices. Select every ticket, including the Get reward; use the quantity controls to choose the stated totals.
2. Continue to checkout and review the order summary. On mobile select **Show order summary**. Compare selected quantities, ticket amounts, combined discount, fees, tax, credits and payable total separately. Use **View discounts** where the ordinary multi-discount presentation exposes it; do not assume a new BOGO badge or separate free row.
3. For a basket-only case, change quantities and review the latest result without submitting payment. Reload proves saved display, but a GET alone does not recalculate eligibility.
4. For a purchase case, use the approved test payment supplied for that deployment, complete required purchaser/attendee fields, submit once, and save the order reference. Open My Orders and the delivered ticket/receipt; the Organizer checks Transactions and inventory for that same reference.

| Preparation | Independent expectation |
| --- | --- |
| Same $20 type on Buy and Get; Buy 2/Get 1 at 100% | Quantity 2: $0 discount; quantity 3: $20; quantity 5: $20; quantity 6: $40 |
| Buy 1/Get 3 | Incremental rewards: quantities 2/3/4 reward 1/2/3 |
| Two $40 Buy and one $20 Get, separate types | $100 original ticket amount minus $20 = $80; source-supported supplementary V1 check; PRD phase distinction documented |
| Buy 2/Get 1 at 25% on $20 | One $5 reward reduction; ticket amount $55 |
| Buy 2/Get 1 at $7 on $20 | One $7 reward reduction; ticket amount $53 |

Fees/taxes must come from the saved event/venue rules and their calculation bases, not from the displayed checkout result. Start with a no-fee/no-tax configuration only if legitimately available. For nonzero charges, the setup owner must supply the independent component worksheet before execution. BOGO itself does not waive fees, invent shipping, or override credit rules.

**Run first:** TC-C01 quantities → TC-C02 clean purchase → TC-C03 basket mutations → TC-C06 manual identifier rejection → TC-C07 basket cap. Supplementary: benefit cap, mixed prices, separate/overlap pools, multi-BOGO competition, stacking and abandonment.

Public web source is traced through usePublicBasket and UserBasedTicketBasketRepository. Widget checkout shares public automation patterns but host/frame handoff is an additional entry path: repeat the customer basket and purchase proofs after selecting the event on an approved embedded Widget. Widget host setup is not supplied, so that entry path is Blocked in the ledger and is not silently treated as executed. React Native Public, Electron and Mobile Box Office remain compatibility/device targets until their exact UI consumers and provider flows are bound to the frozen build.

Keep customer change, seat change, out-of-date payment rejection, declined-payment retry and callback duplication in backend/controlled integration coverage until a safe fault setup exists. A delayed payment must be investigated using the first order/payment reference before retry. A success message alone cannot prove one charge.

At completion, empty unpurchased baskets; preserve completed orders and their receipts. No cases here were executed. Read [[03 Test Cases/Discounts/BOGO/Customer/SPW-20176-allocation]] and [[03 Test Cases/Discounts/BOGO/Customer/SPW-20177-baskets-and-checkout]].
