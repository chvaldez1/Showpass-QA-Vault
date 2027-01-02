---
title: Basket QA Library
tags:
  - qa/test-cases
---

# Basket QA Library

A basket holds a mutable selection before a completed order exists. Inventory reservations, customer identity, discounts and fees can change during this stage. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Start with a fresh basket and record its items, quantities, totals and intended Customer. Change one control or let its timer expire. Compare both the visible basket and what happens to reserved inventory or later checkout.

## What happens when a buyer returns through an abandoned-cart email

The email lets the buyer rebuild a selection against current stock. The old basket tells the Organizer what the buyer left behind. A later paid basket reached through the recovery link tells the Organizer how much was recovered.

**Example.** Use a subscribed test buyer and a general admission Event scheduled at least a day ahead, with recovery emails enabled. The eligibility check allows for the one-hour email delay and a further four-hour buffer. The buyer leaves one $30 ticket and one $20 ticket in a basket. Wait for the recovery email to arrive. Before the buyer opens it, sell the last available $20 ticket to another buyer. The $30 ticket remains available. For this example there are no fees, taxes or discounts. [Abandoned carts guide](https://help.showpass.com/hc/en-us/articles/44548497066647)

| What the person does | What to check |
| --- | --- |
| The buyer lets the original basket expire. | The original has $50 of abandoned items and no paid order. The email must correspond to that basket. Use a separate hold as a control: an expiring hold follows a different process. |
| The buyer opens the recovery link. | Checkout rebuilds only the $30 selection. Opening the link alone leaves recovered revenue at zero. |
| The buyer completes the $30 purchase. | Match the new order reference and issued ticket to that $30 item. In **Promote → Abandoned carts**, reopen the original basket row and compare its $50 basket amount with its $30 recovered amount. A separate purchase through an unrelated link must not increase this row. |

**Source notes.** Backend `ee602aa231cb`, `apps/emails/models/abandoned_cart.py:248` checks eligibility. `apps/emails/managers/abandoned_cart.py:14` counts paid baskets for the same recovery link and Venue. Frontend `19ae62e87b5b`, `useAbandonedCartsColumns.tsx:138–164` displays recovery status and the two amounts separately. On the buyer side, `CheckoutTrackingLinkReview.test.tsx` describes the message for an item that can no longer be added. **Not run.**

## Connected features

- [[03 Test Cases/Checkout/Checkout Money Movement Test Drafts]]
- [[03 Test Cases/Holds/Holds QA Library]]
- [[03 Test Cases/Gift Cards/Gift Card Test Cases]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-244](https://app.qase.io/case/SPT-244) · Web - Public - Cart - Verify Basket Clearing (Web UI) After Tab Closure and Timer Expiry
- [SPT-3294](https://app.qase.io/case/SPT-3294) · Core - Inventory - Change regular ticket quantities in the cart
- [SPT-3339](https://app.qase.io/case/SPT-3339) · Core - Gift Cards - Apply gift card credit at checkout with sufficient or partial balance
