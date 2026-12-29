# QA Automation - showpass-test-automation

Start at the [showpass-test-automation repository root](../../showpass-test-automation/). Read [AGENTS.md](../../showpass-test-automation/AGENTS.md) and the [team workflow](../../showpass-test-automation/docs/agent-workflows/team.md) for task ownership and review. Shared [test data](../../showpass-test-automation/test-data/) lives at the repository root.

For Playwright work, open [playwright/](../../showpass-test-automation/playwright/) and follow the [Playwright author and reviewer checks](../../showpass-test-automation/playwright/docs/agent-workflows/playwright-team.md). Find specs in [playwright/tests/](../../showpass-test-automation/playwright/tests/), page objects in [playwright/pages/](../../showpass-test-automation/playwright/pages/), and checkout helpers in [playwright/lib/checkout/](../../showpass-test-automation/playwright/lib/checkout/). See [[00 Start Here/Showpass QA City#Playwright handoffs|Playwright handoffs]] for the City workflow.

Use [[00 Start Here/World-Class Software Quality Standard]] as the canonical quality policy. Repository workflow documents are implementation references and upstream evidence; they are not separate local standards.

## What QA Should Inspect

- Existing tests for similar workflows
- Page objects and locator conventions
- Fixtures, setup, and teardown patterns
- Playwright config files and projects
- Helpers, utilities, and test data builders
- Assertions and retry patterns

## QA Notes

- Follow existing structure before adding new patterns.
- Prefer stable selectors and user-facing assertions.
- Keep automated scenarios focused on high-value behavior.
- Preserve coverage-ledger visibility for behavior that remains browser-verified, manual-only, deferred, or blocked after automation.

## Beta payment gateway event fixtures

The Organizer Tester created and verified these five records in **Beta** on December 5, 2026. Use the exact event ID and slug to distinguish them from similarly named fixtures.

| Event | Organization | Event ID | Exact slug | Public General Admission ID | Hidden General Admission ID | Public VIP ID | Setup evidence |
| --- | --- | ---: | --- | ---: | ---: | ---: | --- |
| [TA Event for Custom Gateway (Payment Intent)](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-payment-intent/basic-info/) | Organization For Custom Gateway Payment Intent | 651370 | `ta-event-for-custom-gateway-payment-intent` | 1631854 | 1631855 | 1631856 | [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft\|Setup note]] |
| [TA Event for Authorize.net](https://beta.showpass.com/manage/events/ta-event-for-authorizenet/basic-info/) | Organization For Authorized Payments | 651371 | `ta-event-for-authorizenet` | 1631857 | 1631858 | 1631859 | [[03 Test Cases/Events/TA Event for Authorize.net - Beta Draft\|Setup note]] |
| [TA Event for Custom Gateway (Charge API)](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-charge-api-2/basic-info/) | Organization For Custom Gateway Charge API | 651372 | `ta-event-for-custom-gateway-charge-api-2` | 1631860 | 1631861 | 1631862 | [[03 Test Cases/Events/TA Event for Custom Gateway (Charge API) - Beta Draft\|Setup note]] |
| [TA Event for System Gateway (Charge API)](https://beta.showpass.com/manage/events/ta-event-for-system-gateway-charge-api/basic-info/) | Organization For System Gateway Charge API | 651373 | `ta-event-for-system-gateway-charge-api` | 1631863 | 1631864 | 1631865 | [[03 Test Cases/Events/TA Event for System Gateway (Charge API) - Beta Draft\|Setup note]] |
| [TA Event for Stripe Connect (Payment Intent)](https://beta.showpass.com/manage/events/ta-event-for-stripe-connect-payment-intent/basic-info/) | Organization For Stripe Connect Payment Intent | 651374 | `ta-event-for-stripe-connect-payment-intent` | 1631866 | 1631867 | 1631868 | [[03 Test Cases/Events/TA Event for Stripe Connect (Payment Intent) - Beta Draft\|Setup note]] |

### Playwright reference values

The five events follow the existing `ta-event-for-system-gateway-payment-intent-2` fixture for Event **651367**. In `checkoutEventReferences`, each exact slug is the key. All five entries use `parentEventId: null` and `termsRequired: true`. [Checkout references](../../showpass-test-automation/test-data/events/references/checkout-references.ts)

| Event ID | `venue` constant | Venue ID | Public GA seller inventory ID | `payment.gateway` for the matching purchase |
| ---: | --- | ---: | ---: | --- |
| 651370 | `TEST_VENUES.CUSTOM_GATEWAY_PAYMENT_INTENT` | 1870 | 1632059 | `paymentGateways.stripeCustomPaymentIntent` |
| 651371 | `TEST_VENUES.AUTHORIZED_PAYMENTS` | 1716 | 1632062 | `paymentGateways.authorizeNet` |
| 651372 | `TEST_VENUES.CUSTOM_GATEWAY_CHARGE_API` | 1879 | 1632065 | `paymentGateways.stripeCustomChargeApi` |
| 651373 | `TEST_VENUES.SYSTEM_GATEWAY_CHARGE_API` | 1432 | 1632068 | `paymentGateways.stripeSystemChargeApi` |
| 651374 | `TEST_VENUES.STRIPE_CONNECT` | 2187 | 1632071 | `paymentGateways.stripeConnect` |

The source purchase selects public General Admission Ticket Type **1631842** with `quantity: 1`. The new card cases use the owning Event ID and its **Public General Admission ID**. The seller inventory IDs for those same tickets were verified through the Beta Event API and supply `baseInventoryId` for Web Box Office and Electron. [Checkout references](../../showpass-test-automation/test-data/events/references/checkout-references.ts) · [Ticket Type reference](../../showpass-test-automation/shared/types/events.ts) · [Box Office checkout](../../showpass-test-automation/playwright/lib/checkout/journeys/box-office-checkout.ts)

The Beta Event API returned these per-channel card projections for one **CAD $60.00** public General Admission ticket. The existing System Gateway Payment Intent fixture served as the control for Web and Web Box Office totals. The checkout paid-order checks are **Not run**. [Payment purchases](../../showpass-test-automation/test-data/checkout/payment-purchases.ts) · [Venue constants](../../showpass-test-automation/test-data/organizations/test-venues.ts) · [Gateway constants](../../showpass-test-automation/test-data/payments/gateways.ts)

| Event IDs | Web and Widget Service Fees / total | Web Box Office fees and taxes / total | Electron fees and taxes / total |
| --- | --- | --- | --- |
| 651370, 651371, 651372, 651374 | $3.19 / $63.19 | $3.19 / $63.19 | $3.19 / $63.19 |
| 651373 | $3.38 / $66.38, including a separate $3.00 Facility Fee | $3.26 / $63.26 | $5.32 / $65.32 |

The [core processor tests](../../showpass-test-automation/playwright/tests/core/checkout/payments/processors/) and [Electron processor tests](../../showpass-test-automation/playwright/tests/desktop/checkout/payments/processors/) use [shared payment purchases](../../showpass-test-automation/test-data/checkout/payment-purchases.ts) for these five card cases.

At the original fixture check, TypeScript, scoped ESLint and Prettier checks, and fixture mapping checks passed. Playwright discovery retained **385 processor registrations** and **26 Electron registrations** against the local baseline.

### Verified setup values

| Ticket type | Base price (CAD) | Configured inventory | Visibility |
| --- | ---: | ---: | --- |
| General Admission | $60.00 | 1,000,000 | Public |
| General Admission | $65.00 | 1,000,000 | Hidden |
| VIP | $70.00 | 100,000 | Public |

- Each tier has a maximum of **8** tickets per online transaction and **8** per Box Office transaction.
- Each event uses **155 Wellington St W, Toronto** and **America/Edmonton**. Doors open **April 10, 2032 at 8:00 PM MT**, the event starts at **9:00 PM MT**, and it ends **April 11 at 2:00 AM MT**.
- Each event requires acceptance of the [Showpass terms of service](https://www.showpass.com/sell/terms-of-service). Order form uses **Standard Info** with zero custom fields.
- The first four Previews displayed the time announcement at setup. Stripe Connect Preview displayed the scheduled start time. For future copies, follow the [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft#Continuation handoff|saved start-time preference]].
- Preview displayed **$3.19** in fees for public General Admission and **$3.44** for VIP on events **651370**, **651371**, **651372**, and **651374**. Event **651373** displayed **$6.38** and **$7.30** respectively. These were CAD amounts shown in the ticket picker at setup.
- All five were **Draft** at setup. The later read-only Beta check verified each event was active and published for buyers and sellers. Completed checkout and payment routing remain unverified.

## Upstream Workflow References

- [Agent workflow index](../../showpass-test-automation/docs/agent-workflows/README.md#choose-the-procedure) for the current test writing, update, and review procedures.
- [Manual QA principles](../../showpass-test-automation/docs/qa/planning/manual-qa.md) and the [QA test case generator](../../showpass-test-automation/docs/agent-workflows/workflows/showpass-qa-test-case-generator.md) for manual case guidance.
- [Dashboard tests follow the menu](../../showpass-test-automation/playwright/docs/handbook/foundations/project-structure.md#dashboard-tests-follow-the-menu) for visible navigation and owning-screen placement.

The generator's [[06 Prompts/Showpass QA Test Case Generator#Source Context|tuning reference]] records the PR #458 revision reviewed. Prefer its relevant efficiency and browser-evidence practices without importing browser-guide exceptions that conflict with the vault's canonical standard or standalone Qase fields.

Their applicable cross-cutting quality rules are consolidated in [[00 Start Here/World-Class Software Quality Standard]].
