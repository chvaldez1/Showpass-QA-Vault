# TA – FAN EXPO Cleveland · Affirm to card

## Overview

Deep QA · 31 December 2026 · [Beta event](https://beta.showpass.com/ta-fan-expo-cleveland/) · Codex Browser · deployed build unknown.

**The buyer could not switch to Credit card after leaving Affirm.** The form opened briefly, then closed before card entry. The error refers to a purchase already in progress. There was no card submission, so this run cannot establish the Stripe rejection initially suspected.

## Setup and plan R2

R1 covered basket IDs and the card response. Browser lacked Network access. The requester removed API checks for R2. Compare the visible cart and timer after Back. These cannot establish the basket ID or prove payment intent reuse.

Use the buyer's existing Beta tab and a clean cart. Create one temporary paid basket eligible for Affirm. Let unused holds expire. Preserve any resulting Beta order. Never complete Affirm or use live payment data. Stop if Affirm is missing, the basket changes, or the payment state is ambiguous.

## Test index

- [TC-01 · Checkout eligibility](#tc-01)
- [TC-02 · Stripe test mode](#tc-02)
- [TC-03 · Affirm and Back](#tc-03)
- [TC-04 · Card selection and purchase outcome](#tc-04) · [BUG-01 draft](#bug-01)

## Walkthrough

1. **TC-01 · Start signed in as a Customer on [TA - FAN EXPO Cleveland](https://beta.showpass.com/ta-fan-expo-cleveland/)** for March 15, 2030. Select **BUY TICKETS**, add one **SATURDAY ADULT - Single Day Pass**, and choose **Checkout 1**. Keep **Pickup** and choose **Continue**.

   **Expected** — Only that pass appears at Review and the total carries to Payment. **Actual** — Passed. The one-item cart showed $54.88 USD on both screens.

2. **TC-02 · Verify test mode before submission.** Check the Stripe payment frame for test mode, select **Pay with Affirm**, and search for `showpass` in **Billing address**. Choose **Showpass, Macleod Trail, Calgary, AB, Canada**. Stop if the option or test indicator is missing.

   **Expected** — Affirm stays selected with a test quote. **Actual** — Passed. Four payments of $13.72, total $54.88 USD. No SMS opt-in.

3. **TC-03 · Click Complete transaction once.** On Stripe’s **Affirm test payment page**, leave the payment unfinished and use Browser **Back**. Compare Review, then choose **Continue**.

   **Expected** — The existing selection is available without rebuilding. **Actual** — Passed for the visible cart. The test page showed $54.88 USD and required further action. After Back the pass, quantity, Pickup and all amounts matched. The timer read 9:10 before redirect and 59:13 after returning to Payment. The longer hold is consistent with the asynchronous payment flow. No provider approval or rejection was selected.

4. **TC-04 · Select Credit card.** Wait for the form to settle. If it remains available, verify Stripe test mode before using the approved test card once.

   **Expected** — The buyer can enter a card or sees how to resolve an unfinished payment safely. **Actual** — Failed at selection. The initial selection left the panel closed. Two further selections in the same checkout showed the card fields briefly, then both payment options collapsed. No card entry or submission was possible. The visible alert and notification at 57:13 remaining read as follows.

   > Error. Sorry! your basket has already initiated purchase and cannot be updated.

   Browser captured the alert text and the transition from expanded to collapsed. The notification cleared before the screenshot. No image of the error was retained.

<a id="bug-01"></a>

### BUG-01 — Card selection fails after leaving Affirm

**Draft only. No Jira issue has been created.**

**Title** — fix (checkout) | Credit card closes after returning from unfinished Affirm checkout

**GIVEN** I’m signed in on [TA - FAN EXPO Cleveland on Beta](https://beta.showpass.com/ta-fan-expo-cleveland/) and have one Saturday Adult single-day pass for pickup at $54.88 USD, with Stripe in test mode.

**WHEN** I choose **Pay with Affirm**, enter a billing address, click **Complete transaction**, and use Back on the Affirm test page without approving payment, I return to Review. I choose **Continue** and select **Credit card**.

**THEN** The card form opens briefly and closes. I see “Sorry! your basket has already initiated purchase and cannot be updated.” I can’t enter a card. Checkout should let me switch safely or explain how to resume or cancel the pending payment before switching.

## Assessment and evidence

The Customer cannot finish by card from this checkout. Proposed severity **Major** for this recovery path. High confidence in the visible failure on one Beta cart. The exact recovery design needs Product confirmation. No evidence of a duplicate payment or of an order completing. The purchase lock itself may be intentional.

- Backend Master · `web-app@ee602aa231` · `apps/tickets/constants/lifecycle.py:160–167` associates the exact message with editing a purchase in progress. `apps/integrations/tests/test_payment_intent_race_conditions.py:151–173` expects that protection on a basket update. `apps/tickets/models/order_management/order_basket.py:233,704,4001–4013` describes extended expiry and the separate Stripe intent settings. No live endpoint or saved status inferred.
- Frontend Master · `showpass-frontend@19ae62e87b` · `usePaymentOptions.ts:205–213,413–441` checks the $50 minimum, venue and redirect eligibility and restores the previous selection on error. `AffirmPaymentHandler.ts:31–32` and `PaymentManager.ts:999` explain the extended timer.
- Release Engineer and QA Lead approved R1 and the R2 browser-only revision, including the timer comparison. Signed-in Customer Tester used the existing tab. Independent QA Lead approved the R2 evidence and draft for the visible failure only. Basket identity, the provider error and the final order outcome remain unverified.

**Finish** — One Beta test basket and an unfinished Affirm attempt, left at Payment for the hold to expire. No card submission, order confirmation, refund or production activity. Expiry, capture, order creation and ticket issuance were not independently verified. No second purchase or release assessment.

## Results

| Check | Expected | Actual |
| --- | --- | --- |
| <a id="tc-01"></a>TC-01 | Paid selection reaches checkout. Check total and Pay with Affirm. | Passed. One Saturday Adult pass for pickup. $46 + $5.20 host fee + $3.68 tax = $54.88 USD. Affirm showed four payments of $13.72. |
| <a id="tc-02"></a>TC-02 | Confirm Stripe test mode. | Passed for the Affirm frame. Stripe showed `keyMode=test`. |
| <a id="tc-03"></a>TC-03 | Open Affirm, leave without approval and go Back. Compare the visible cart. | Passed for the visible cart. The same selection and total returned. |
| <a id="tc-04"></a>TC-04 | Select Credit card and check whether the buyer can continue. | Failed at selection. [BUG-01](#bug-01). Card submission and order checks were not run. |
