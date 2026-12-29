---
title: SHOWPASS-NEXTJS-C2A - Stripe card authentication failure
date: 2026-12-21
tags: [qa/sentry, qa/checkout]
aliases: [Sentry 7910651147]
status: Production failure confirmed. Error mapping reproduced offline. Beta checkout not run.
---

# SHOWPASS-NEXTJS-C2A · Stripe card authentication at checkout

## Overview

**Stripe could not authenticate the card during payment confirmation.** Showpass treats Stripe’s `invalid_request_error` as a processing error, sends it to Sentry and supplies the generic buyer message **“We had trouble processing this transaction”**. The more specific reason and suggestion to change payment method are lost in the buyer message.

The [production issue](https://showpass.sentry.io/issues/7910651147/?environment=production) grouped **30 reports from 24 baskets at 11 Venues** in the snapshot. One widget URL identified a specific performance. There is no evidence that a particular Event caused the failures.

| Lookup | Confirmed details |
| --- | --- |
| [Event-specific capture](https://showpass.sentry.io/issues/7910651147/events/83f6e6db30bc4cf490890efc8a8a5096/) | **Rapid Fire Theatre** · Venue ID **3745** · [The Blank Who Stole Christmas](https://www.showpass.com/the-blank-who-stole-christmas-110/) · Event ID **1587861** |
| Performance | **December 23, 2026, 9:30–11:15 p.m. Alberta Time** · Rapid Fire Exchange, 10437 83 Ave · [Public Event record](https://www.showpass.com/api/public/events/the-blank-who-stole-christmas-110/) |
| Payment attempt | Basket ID **39284709** · Stripe PaymentIntent ID `pi_2Up7JwXn26GibY8t0rpvBX27` · payment gateway ID **14** · Chrome Mobile on iPhone · Showpass widget from rapidfiretheatre.com |
| [Latest in snapshot](https://showpass.sentry.io/issues/7910651147/events/308200b1893d422fbe6e3ae8d394f3a4/) | **VanDusen Festival of Lights** · Venue ID **11281** · Basket ID **39292904** · Stripe PaymentIntent ID `pi_2UpBaiXn26GibY8t0drkDrTb` · Mobile Safari · web checkout. The Event and timeslot are unknown. |
| Customer and purchase | Rapid Fire capture has no Customer name or ID. Email is redacted. Sign-in state, specific Ticket Type, item IDs, quantity, amount and contents of the basket are unknown. The widget identifies the entry Event only. |
| Order outcome | Invoice ID and order reference unknown. No confirmed charge, refund or issuance evidence. No exchange or replacement records apply. |

**Confidence** is high on the Stripe failure code and Showpass handling. The reason authentication failed at the bank or in the browser is unresolved. A failed 3D Secure challenge is a controlled way to exercise this path. Sentry does not establish that a challenge appeared, was closed, timed out or was rejected by the issuer.

## Test index

- [TC-01 · Fail card authentication on Beta](#tc-01-fail-card-authentication-on-beta)
- [TC-02 · Check the error mapping offline](#tc-02-check-the-error-mapping-offline)
- [Production evidence](#production-evidence) · [Source and follow-up](#source-and-follow-up) · [Results](#results)

## Setup

Use your own signed-in Beta Customer with an empty test cart. No access to the original buyer or production Venue is needed. The [existing Beta fixture](<../03 Test Cases/Events/Afterglow Pop Festival - Beta Automation Fixture.md>) records **Music Festival Day 1** in **Organization For System Gateway Payment Intent**. This is a historical setup reference. Current availability, build, Stripe test mode and gateway settings were not checked live.

Use a non-production Stripe **PaymentIntents** checkout with an approved test payment method. Confirm the active Stripe form is in test mode from the test indicator or the test environment owner before entering card details. A Beta hostname or Organization name alone is insufficient. Stop if the venue uses legacy Charges, another gateway or unverified payment mode. Do not change settings. Prefer Safari on iPhone for the common device, or use desktop web. A widget is optional for the shared payment path.

## TC-01 Fail card authentication on Beta

**What this tests** · What message does the Customer see after failed authentication, and does a new order appear?

**Start here** · [Showpass Beta homepage](https://beta.showpass.com/) in English. **Changes test data** from ticket selection onward. A basket can reserve stock and create or update a Stripe test PaymentIntent. Make one attempt. No screenshots are available because the browser steps have not been run.

1. Choose **Log In** and sign in with the test buyer. Open the [Beta checkout](https://beta.showpass.com/checkout/) and check that the cart is empty. Open [Music Festival Day 1](https://beta.showpass.com/music-festival-day-1/) and check the name, Organizer and July 17, 2035 date.

   **Expected** · The Beta listing matches Event **651320**, Venue **1547**. Stop if another cart is present, the listing is unavailable or the host changes to production.

   **Actual — Not run.**

2. Select **BUY TICKETS**, set **General Admission** to **1**, then select **Checkout** with a count of one. On **Add-ons**, leave all extras at zero and select **Continue** if shown.

   **Expected** · **Review** contains one paid General Admission ticket (Ticket Type **1631761**, historically CAD 69 before fees). No extras or upgrade are selected.

   **Actual — Not run.**

3. Choose electronic delivery if prompted and select **Continue**. Complete any required purchaser fields with the test buyer’s details. On **Payment**, choose **Credit card** or **Use another card** if a card is saved.

   **Expected** · The name and card number fields appear. Confirm Stripe test mode and a positive balance. Stop if those conditions cannot be verified.

   **Actual — Not run.**

4. Enter **QA Tester** for **Name on card**, Stripe test Visa **4000 0000 0000 3220**, expiry **12/34**, CVC **123** and the test buyer’s billing address if requested. Leave card saving off, decline optional Refund Protection if offered and accept the required test checkout terms.

   **Expected** · The form accepts the details and enables **Complete transaction**. This [Stripe test card requires 3D Secure](https://docs.stripe.com/testing#three-ds-cards).

   **Actual — Not run.**

5. Select **Complete transaction** once. In Stripe’s test challenge choose the failure option, usually **Fail authentication**. Do not approve the payment or simply close the dialog. Allow up to 60 seconds for the challenge and another 60 seconds after choosing failure. These limits bound a single attempt. Stripe may take longer.

   **Expected** · Correct handling would explain that the card could not be authenticated and offer another payment method. An **Order confirmed** screen should not appear for the failed attempt. The current code predicts **“We had trouble processing this transaction”** instead. Record the exact message and local time. If the challenge never appears, the page stalls or checkout succeeds, stop and record that outcome without resubmitting.

   **Actual — Not run.**

6. Open [My Orders](https://beta.showpass.com/account/my-orders/) for the same buyer in another tab. Check for a new paid or processing order for this Event and time. Keep the original checkout open.

   **Expected** · No new paid order or usable ticket. If the outcome is pending or unknown, preserve the attempt and stop. An empty list alone cannot establish the Stripe result. Once the test attempt is confirmed failed, return to **Review**, choose **Remove** on the test ticket and confirm **Remove** if the cart is editable. Reload and check for an empty cart. Otherwise leave the reservation to expire.

   **Actual — Not run.**

**Exact match** · For the test Basket ID, open your browser’s developer tools before submitting and select **Network**. After the attempt, filter for `payment-intent` and read only the number after `/baskets/` in the request path. If using Sentry alone, filter the test environment by time and Venue ID and check the `basket_id` tag. If multiple baskets match and you cannot identify yours, leave the correlation open. Look for `StripePaymentGateway.adaptSdkError` and the final `handlePaymentError` breadcrumb. Its `metadata.error` must show type `invalid_request_error` and code `payment_intent_authentication_failure`. The shared reporting issue can have a different ID on Beta. A generic message alone, a `card_declined` response or a `card_error` with the same code is inconclusive for this exact issue. If Sentry is disabled, verify the same pair in the authorized test diagnostics or record the UI result only. Never copy payment secrets or full payloads.

## TC-02 Check the error mapping offline

**What this tests** · Why the customer gets a generic message and the issue reaches Sentry.

**Start here** · Local frontend revision below. **No data change.** An in-memory Node check ran the actual TypeScript adapter method, error classes, type guards, reporting rules and error handler. It replaced the logger, reporting, display, translation and metadata dependencies with local stand-ins. Verbose reporting was off. No Stripe, browser or Sentry calls were made by this check.

1. Supply the captured error type, code and authentication message to `adaptSdkError`. Pass its error to `handlePaymentError`.

   **Expected** · If classification depends on type, the processing branch calls the reporter once and chooses the generic message.

   **Actual — Passed** · `PaymentProcessingError`, one call to the reporting stub, **“We had trouble processing this transaction”**. This verifies the Showpass handling only.

2. Hold the authentication code and message constant and change the type to `card_error`, then `validation_error`. Separately use `invalid_request_error` with `parameter_missing`.

   **Expected** · The first two keep the specific message and skip normal alerts. The unrelated invalid request remains reportable.

   **Actual — Passed** · Both confirmation cases produced zero reports and retained the specific message. The unrelated invalid request produced one report and the same generic text. All four assertions matched the code.

## Production evidence

[SHOWPASS-NEXTJS-C2A](https://showpass.sentry.io/issues/7910651147/?environment=production) was unresolved, priority High, in `showpass-nextjs`. The 30 production reports reviewed span December 21, 2026, **4:47:05 a.m.–1:00:58 p.m.** [Alberta Time, UTC−6](https://www.alberta.ca/albertas-new-time-system-abt) (`10:47:05.625Z–19:00:58.002Z`). The counts are a snapshot. Six baskets appear twice. They do not establish a count of lost orders or unique buyers.

- All 30 reported `manual_card_entry` as the confirmation strategy, `payment_intent_authentication_failure` in the nested Stripe error and the same adapter frame at line 747. **16** were tagged web and **14** widget. **29** had iOS tags and one had macOS. Device mix alone cannot establish a browser cause.
- The Rapid Fire capture at **8:16:29 a.m.** (`14:16:29.498Z`) explicitly records manual card selection, a valid form, token creation, then HTTP 200 for basket purchase validation (`14:16:26.304Z`) and PaymentIntent preparation (`14:16:26.884Z`). Stripe reported failed authentication about 2.6 seconds later. The latest VanDusen report came about 190 seconds after preparation. There is no consistent timeout to reproduce.
- The Rapid Fire widget path ends with `the-blank-who-stole-christmas-110`. Its public Event record links to the captured Venue and gives `2026-12-24T03:30:00Z` as the start. The other 29 captures identify a generic checkout route. An Organizer name or referring website cannot identify a particular performance.

### All affected Venues

Names link to public Showpass Venue records. Basket IDs are for lookup only. Do not reuse them for testing.

| Venue | Venue ID | Reports | Distinct Basket IDs |
| --- | ---: | ---: | --- |
| [Cowboys Music Festival](https://www.showpass.com/api/public/venues/1600/) | 1600 | 9 | 39292864, 39290840, 39291076, 39290270, 39290308, 39289460, 39289098, 39288292 |
| [VanDusen Festival of Lights](https://www.showpass.com/api/public/venues/11281/) | 11281 | 4 | 39292904, 39291099, 39287109 |
| [Vancouver Christmas Market](https://www.showpass.com/api/public/venues/10944/) | 10944 | 4 | 39291597, 39291494, 39287403, 39284277 |
| [Holiday Wonder](https://www.showpass.com/api/public/venues/16834/) | 16834 | 2 | 39293193 |
| [Real Love Winnipeg](https://www.showpass.com/api/public/venues/2439/) | 2439 | 2 | 39291795 |
| [RAD Torque Raceway](https://www.showpass.com/api/public/venues/5731/) | 5731 | 2 | 39291070, 39285919 |
| [Oakville Blades](https://www.showpass.com/api/public/venues/14758/) | 14758 | 2 | 39287669 |
| [Timmins Festival & Events Committee](https://www.showpass.com/api/public/venues/21139/) | 21139 | 2 | 39283561 |
| [The Murray Theater](https://www.showpass.com/api/public/venues/15795/) | 15795 | 1 | 39286358 |
| [Courtyard Events](https://www.showpass.com/api/public/venues/17253/) | 17253 | 1 | 39285382 |
| [Rapid Fire Theatre](https://www.showpass.com/api/public/venues/3745/) | 3745 | 1 | 39284709 |

## Source and follow-up

**Why the two successful requests matter.** For this Stripe flow the client sets `no_purchase=true` on `POST /api/user/tickets/baskets/{basketId}/purchase/`. The server can return 200 after validation alone. `POST /api/user/tickets/baskets/{basketId}/stripe/payment-intent/` prepares or retrieves the payment attempt. The client then calls Stripe’s `confirmCardPayment`. [Validation flag](../../showpass-frontend/packages/core/src/shared/modules/payments/gateways/StripePaymentGateway/StripePaymentGateway.ts#L1940) · [Backend validation](../../web-app/apps/tickets/api/user_based/viewsets/baskets.py#L362) · [Intent endpoint](../../web-app/apps/tickets/api/user_based/viewsets/baskets.py#L503) · [Confirmation sequence](../../showpass-frontend/packages/core/src/shared/modules/payments/gateways/StripePaymentGateway/StripePaymentGateway.ts#L1071)

**Why the error is reported.** [Stripe’s code](https://docs.stripe.com/error-codes#payment-intent-authentication-failure) identifies failed authentication. The [gateway adapter](../../showpass-frontend/packages/core/src/shared/modules/payments/gateways/StripePaymentGateway/StripePaymentGateway.ts#L730) recognizes only `card_error` and `validation_error` as customer-facing declines. The [payment manager](../../showpass-frontend/packages/core/src/shared/modules/payments/PaymentManager.ts#L892) attempts to reset the basket on the unconfirmed path. The [handler](../../showpass-frontend/packages/core/src/shared/modules/payments/utils/errors/handlePaymentError.ts#L130) records the processing error and uses its generic message. The [payment strategy](../../showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/components/steps/payment/hooks/usePurchaseFlow.ts#L66) can also represent saved cards. The explicit selection and token breadcrumb establish the Rapid Fire example. [Card control](../../showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/components/payment-type-accordion/CardPaymentType/CardPaymentType.web.tsx#L198) · [Submit button](../../showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/components/steps/payment/components/PurchaseButton.web.tsx#L61)

**What remains unknown.** A matching [failure webhook](../../web-app/apps/integrations/services/stripe/webhook_handlers/utils/stripe_intent_failure_handler.py#L94) can return an ordinary uninvoiced basket to pending. A [success webhook](../../web-app/apps/integrations/services/stripe/webhook_handlers/payment_intent/payment_intent_succeeded.py#L48) can finalize an order. Neither final state was verified. To distinguish a challenge failure from another authentication issue, the missing evidence is the matching Stripe attempt’s authentication result and reason, the last payment error, and the final charge and order state. See [Stripe’s authentication flow](https://docs.stripe.com/payments/3d-secure/authentication-flow). No Datadog, private order lookup, payment submission or production change was performed.

**Suggested fix** · Handle this specific authentication code as a customer-correctable failure, give clear guidance to use another method and retain diagnostics. Keep unrelated invalid requests reportable. Verify the failed attempt, a clean authenticated success and a recovery only after reconciling the first attempt. Confirm one paid order and one issued ticket on success. These checks need separate authorized sandbox runs.

**Source versions** · Backend `web-app` develop `c1595ca001ee`, 26 commits behind the locally tracked remote branch with an unrelated untracked rollout test. The relevant basket endpoint and webhook files matched that tracking ref. Frontend `showpass-frontend` develop `6fd4ca1327`, clean. The gateway and error handler matched local `origin/main` at `9bc4dc9387`. Sentry supplied no release. The captured frame matches the adapter, but the exact deployed revision and any new regression are unverified.

**Review** · The independent QA Lead found the written investigation ready to use. The review confirmed the two-field match and prompted clearer Basket ID lookup instructions. Live execution remains unrun.

## Results

| Check | Result |
| --- | --- |
| [Production investigation](#production-evidence) | Confirmed Stripe authentication failures. Bank or browser trigger and final order outcomes unresolved. |
| [TC-01 · Beta checkout](#tc-01-fail-card-authentication-on-beta) | **Not run**. The proposed challenge may return a different error type. |
| [TC-02 · Offline error mapping](#tc-02-check-the-error-mapping-offline) | **Passed** for four simulated input combinations. No live payment or UI proof. |
| [Successful payment and recovery](#source-and-follow-up) | **Not run**. |
