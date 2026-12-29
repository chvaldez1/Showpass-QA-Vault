# Overnight shipping methods checkout and SHOWPASS-BETA-KQR

## Overview

**The overnight purchase on basket `2099080` went through.** The supplied database result shows a paid basket linked to Invoice `1035307`. The customer still saw **Payment in progress** when Playwright timed out. The timestamp shown in the result lacks the seconds needed to compare invoice creation with checkout's final check.

The [December 22, 2026 Beta job](https://github.com/showpass/showpass-playwright/actions/runs/50969108246/job/157349848508) recorded two kinds of failure on the shipping Event between 05:34 and 05:44 UTC. In 16 attempts checkout stopped checking after ten basket requests without seeing an invoice. Six other attempts reached the order detail page but never showed **Download receipt** within the test window. Counts include retries. The other 15 stalled baskets have no verified final outcome.

| Lookup | Evidence |
| --- | --- |
| Organization | Organization For System Gateway Payment Intent, Venue ID `1547` |
| Event | [TA event for testing shipping methods](https://beta.showpass.com/ta-event-for-testing-shipping-methods/), Event ID `639089`. Event date not captured in the job. |
| Purchase | SPT-3089, Stripe system gateway Payment Intents, one **Fulfillment** ticket. The supplied basket line has Ticket Type ID `1595932`. The fixture uses Base Inventory ID `1596163`. |
| Customer | Authenticated and guest tests. Customer identifiers are unnecessary for these lookups. |
| Overnight sample | Mobile Safari, signed in, email delivery. Basket ID `2099080`, paid (status `2`), Invoice ID `1035307`. Creation displayed as Dec 22, 2026, 5:41 a.m. |
| Separate Slack example | Basket ID `2099987`, paid (status `2`), Invoice ID `1036742`. Creation displayed as Dec 22, 2026, 4:52 p.m. No exchange or replacement applies. |
| Separate recovery example | Basket ID `2093145`, Venue ID `2053`, Event ID `651810`. Its negative venue earnings explain that recovery error. |

## Test index

- [TC-01 · Checkout stays on Payment in progress](#tc-01)
- [TC-02 · View order opens without a receipt](#tc-02)

### Setup

The logged run used the Beta Major suite at [bc8adba304](https://github.com/showpass/showpass-playwright/tree/bc8adba304e6ec757b9d89175e107c6f4c57815b). The following checks use its saved evidence and make no data changes. No manual purchase was run. A manual retry would create a different basket and cannot reliably reproduce the overnight timing.

### TC-01

**What this tests** — Whether the checkout received a paid basket and invoice before the wait expired.

**Start here** — [Controlled suites log](https://github.com/showpass/showpass-playwright/actions/runs/50969108246/job/157349848508), search for `2099080`.

1. Check the first MobileSafari email attempt for the signed-in customer.
   - **Expected** — The test sees a paid basket (status `2`) with an invoice within its 50-second wait.
   - **Actual — Failed** — Playwright saw **Payment in progress**. Its last matching response showed status `15`, no invoice, and `requires_payment_method`. That response is Showpass's stored state at the time.
2. Compare the other delivery choices on the same attempt.
   - **Expected** — Standard delivery and Will Call also reach confirmation.
   - **Actual — Failed** — Baskets `2099081` and `2099082` ended the wait with the same state. The guest email case `2099083` passed on a fresh retry. The original basket's outcome remains unknown.

### TC-02

**What this tests** — Whether the signed-in customer can get the receipt from a confirmed order.

**Start here** — In the [same job](https://github.com/showpass/showpass-playwright/actions/runs/50969108246/job/157349848508), find `Download receipt should be visible` under DesktopSafari, SPT-3089, StripeSystemGatewayPaymentIntents, email, Authenticated.

1. Check which page the first attempt reached.
   - **Expected** — Checkout shows **View order** and the link opens the matching order.
   - **Actual — Passed in automation** — The test reached the expected order URL and started waiting for the receipt there.
2. Check for **Download receipt** in that tab.
   - **Expected** — The receipt control becomes visible.
   - **Actual — Failed** — Playwright timed out waiting for the control. The retry used a new basket, `2099043`, and stopped earlier during payment. The same switch occurred for standard delivery and Will Call.

## Evidence and limits

- The [Delivery Methods report](https://github.com/showpass/showpass-playwright/actions/runs/50969108246/artifacts/17516196482) contains 22 failed traces for this Event. Every stalled attempt had a Stripe confirmation request return HTTP 200 and ten Showpass basket reads return HTTP 200 over 23–25 seconds. The six receipt failures each had two basket reads. No HTTP 429 appeared in the 22 traces. The HTTP status alone does not establish that a charge succeeded. The report also had one Showpass 401 per trace and one 400 in the first desktop email trace. Their relationship to the failures is unknown.
- For basket `2099080`, the first and last basket requests started at 05:40:52 and 05:41:15 UTC. Playwright was still waiting when the app stopped checking. Increasing Playwright's timeout alone would not trigger another request. A delayed Stripe notification or slower invoice creation could explain the timing. The traces cannot establish which happened or whether test load caused it.
- On this Event, 10 test cases still failed after retry. Two passed on retry. The 16 stalled basket IDs were `2099038`–`2099047`, `2099049`, `2099050`, and `2099080`–`2099083`. Public web, Widget and Web Box Office all saw this state. Reaching a receipt check on a retry says nothing about the original basket.
- Searches of [KQR](https://showpass.sentry.io/issues/7840209636/) and [KRN](https://showpass.sentry.io/issues/7854967106/) returned none of those 16 IDs or the supplied Slack basket. Both returned `2093145` as a positive control. The [06:16 UTC capture](https://showpass.sentry.io/issues/7840209636/events/913a0823bd4e4f04a92a31861d719251/) shows the recovery task failing invoice validation with venue earnings of −4.30. Its timestamp dates the retry. The Sentry project is `showpass-beta` with environment tag `production`. There is no evidence to change Venue 1547's rates.
- The [original thread](https://showpass.slack.com/archives/C0BLL8PAMPH/p1797959368564799) and the supplied basket rows distinguish the two Events. The user supplied the saved statuses and invoice links. The output omitted seconds and time zone. The Datadog connector was disconnected. No direct database access, Admin access, purchase or rerun was used by the investigator.

### Source checks

- Playwright at the run revision — `test-data/events/delivery-methods.ts`, `playwright/tests/core/delivery-methods/delivery-methods-config.ts`, `playwright/pages/public/checkout/steps/PaymentStep.ts:911–984`, `playwright/lib/checkout/cases/events/single-ticket-type-checkout.steps.ts:158–180` and `playwright/pages/user/account/components/OrderSummaryActions.ts:101–109` establish the fixture, waiting condition, confirmation check and subsequent receipt check.
- Local backend `develop` at `c1595ca001` — `apps/tickets/constants/lifecycle.py:9–14`, `apps/integrations/services/stripe/webhook_handlers/payment_intent/payment_intent_succeeded.py` and `apps/tickets/services/purchase/ticket_basket_purchase_service.py:1066–1074` show how Stripe success leads to a paid basket with the invoice attached. `apps/tickets/tasks/purchase.py:117–125` and `settings.py:1863–1866` schedule a separate recovery check every five minutes.
- Local frontend `develop` at `6fd4ca1327` — `packages/core/src/shared/modules/payments/gateways/StripePaymentGateway/StripePaymentGateway.ts:1999–2157` checks up to ten times with two seconds between requests. If the gateway reports success or pending and the basket still lacks an invoice, it returns a pending state. `packages/core/src/app-contexts/public/shared/checkout/components/confirmation/Confirmation/Confirmation.web.tsx:203–219` displays **Payment in progress** in that state. The local source revisions are not verified deployments.

### Smallest follow-up

The supplied results confirm both basket-to-invoice links. The remaining check is the creation time of Invoice `1035307` in UTC. This read-only Beta PostgreSQL query formats the timestamp as text so the results keep the seconds. Source-checked against `Invoice` and `TimeStamped`, unexecuted.

```sql
SELECT to_char(created AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI:SS.MS') AS created_utc
FROM financials_invoice
WHERE id = 1035307;
```

Compare the time with the last basket request, which started at 05:41:15 UTC on December 22. An invoice created well after that request would explain why checkout missed it. If creation was earlier, check when the basket link became visible to the API. A timestamp near the request start needs the response timing too. The creation timestamp alone cannot establish when the database transaction committed.

## Results

| Check | Recorded automation | Manual reproduction |
| --- | --- | --- |
| [TC-01](#tc-01) | Confirmation timed out. The supplied lookup shows basket `2099080` paid. | Not run |
| [TC-02](#tc-02) | Receipt did not appear after View order | Not run |
