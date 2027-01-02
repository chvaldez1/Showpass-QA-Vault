---
title: Event — Donations
date: 2026-10-04
tags:
  - qa/test-cases
  - events
status: Local review draft; not executed or pushed
---

# Donations

**Qase location:** [Events > Manage > Donations](https://app.qase.io/project/SPT?suite=1133)

[[03 Test Cases/Events/event-management-qase-test-cases|Events case index]]

## Migration coverage

Existing SPT-780/782/783/3300 cover setup, currency rejection, attractions and prior-order preservation. SPT-5112/5113 add native-page eligibility intent, but their current steps have missing/misaligned expected results; use the concrete cases here, not their titles as proof.

Native access additionally checks Manage Financials, a supported system gateway, CAD/USD, and a non-child event. Fields: charity search/selection/clear, Suggested donation amount (excluding Other), Display verbiage (1024 characters), Save/Discard. Record the currency and gateway before execution; never change an organization's live gateway to make the page available. A saved charity is not proof of a completed donation payment.

Sources: [charity validation called by event serializer](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/venue_based/serializers/events.py>), [native eligibility](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/donations/utils/event-donations-utils.ts>), [donation fields](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/donations/utils/event-donations-form-fields.ts>).

## Follow a donation from checkout to Finance

An Organizer chooses a charity and suggests an amount. The buyer decides how much to give. Finance needs to distinguish money collected for the charity from the Organizer’s ticket proceeds. [Organizer setup](https://help.showpass.com/hc/en-us/articles/360040023673) · [Buyer donation choices](https://help.showpass.com/hc/en-us/articles/360043062454)

**Example.** Use an eligible Canadian-dollar Event with one $30 ticket, a $5 suggested donation and no fees or taxes in this fixture. Reopen **Charitable Donations** and confirm the intended charity. In public checkout, replace the suggested amount with $8. Review should show $38. On a separate clean basket, remove the donation and confirm that the ticket remains available for $30.

For the completed $38 purchase, match the buyer’s receipt to one issued admission and an $8 donation for the intended charity. A second admission or an $8 increase in ordinary Organizer ticket proceeds would both be wrong. For native donations, the payout process groups eligible donation lines by charity. Its separate donation payout record carries the donation total and zero paid to the Organizer on those lines. Match the original donation line to that record when due. A generated record alone does not establish that the charity’s bank received the funds.

**If the ticket is refunded.** Open the refund preview for the same $38 order. With this setup, a full refund of the eligible ticket should show $30. The $8 donation stays on the original order. Once only the donation remains, staff should have no further refund option for it. The backend examples in `apps/financials/tests/services/refunds/test_refund_options.py` cover the mixed order and the donation-only remainder.

**Source notes.** Backend `ee602aa231cb`, `apps/financials/services/payout_service/donation/donations_selector.py:11` selects due native donations. `donation_payout_service.py:26` checks the payout amounts. Frontend `19ae62e87b5b`, `useDonationsAddon.ts:117` resolves the charity from an eligible basket Event and `DonationsInput.web.tsx:53` presents the amount choices. **Not run.**

## Existing Qase coverage

| Case | Current Qase suite | Local handling |
| --- | --- | --- |
| [SPT-780](https://app.qase.io/case/SPT-780) | Donations (1133) | Existing case preserved; migration notes below apply |
| [SPT-782](https://app.qase.io/case/SPT-782) | Donations (1133) | Existing case preserved; migration notes below apply |
| [SPT-783](https://app.qase.io/case/SPT-783) | Donations (1133) | Existing case preserved; migration notes below apply |
| [SPT-3300](https://app.qase.io/case/SPT-3300) | Donations (1133) | Existing case preserved; migration notes below apply |

### SPT-780: Dashboard - Events - Configure charitable donations

**Description:** Validates the source-backed Charitable Donations controls for supported CAD and USD venues: one charity, one suggested default amount, and checkout display verbiage.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Preconditions:** The organizer has Manage Financials; the venue uses the system payment gateway and `Currency`; a future event and searchable test charity exist.

**Postconditions:** Clear the test charity or restore the original donation settings; release the basket.

**Tags:** dashboard, donations, checkout

**Parameters:**

Currency: CAD, USD

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Charitable Donations** for the event. | Venue currency `Currency` | Select a Charity, Suggested Donation Amount, and Display Verbiage are available. |
| Select the test charity and configure its display. | Suggested amount `10`; verbiage `Support our charity <suffix>` | Amount and verbiage become editable after charity selection. |
| Save once and reopen the section. | Same event | Charity, suggested amount, and verbiage persist. |
| Start public checkout. | One event ticket | The selected charity, exact verbiage, and suggested `10 Currency` donation appear. |
| Change the donation to a valid custom amount without purchasing. | `15 Currency` | Checkout accepts the custom donation amount in the venue currency. |

### SPT-782: Dashboard - Events - Hide charitable donations for unsupported currencies

**Description:** Validates the source-backed visibility rule: Charitable Donations is available only when the system gateway venue currency is CAD or USD.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:** The organizer has Manage Financials; an editable event belongs to a system-gateway venue using `UnsupportedCurrency`.

**Postconditions:** No data is changed.

**Tags:** dashboard, donations, edge-case

**Parameters:**

UnsupportedCurrency: EUR, GBP, OtherNonCADOrUSD

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the full event editor for the unsupported-currency venue. | `UnsupportedCurrency` | The correct event and venue are shown. |
| Review the edit navigation and page sections. | None | **Charitable Donations** is absent; no enabled charity/amount controls are exposed. |
| Reopen the event after a normal no-op navigation. | Same event | Donations remain unavailable and no donation configuration was added. |

### SPT-783: Dashboard - Attraction Event - Configure charitable donations

**Description:** Validates donation persistence and buyer output on an attraction-style event without expanding attraction configuration itself.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Preconditions:** A supported CAD or USD venue uses the system gateway, the organizer has Manage Financials, and an editable attraction event exists.

**Postconditions:** Restore the attraction event's original donation configuration.

**Tags:** dashboard, donations, attraction

**Parameters:**

Currency: CAD, USD

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Charitable Donations** for the attraction event. | Venue currency `Currency` | The standard charity, suggested amount, and verbiage controls are available. |
| Select the test charity and save a suggested amount and verbiage. | `10 Currency`; `Attraction charity <suffix>` | The values are accepted. |
| Save once and reopen the event. | Same attraction event | Donation values persist after a fresh read. |
| Start the attraction buyer flow and reach checkout without purchasing. | One eligible date/time and ticket | The configured charity, verbiage, and suggested amount appear in `Currency`. |

### SPT-3300: Dashboard - Events - Change donations without rewriting a prior order

**Description:** Validates that an active event's new donation configuration reaches later checkouts while a completed prior donation remains financially unchanged. This repairs the current case's shifted and missing expected results.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Preconditions:** An active CAD or USD event has charity A, suggested amount `10`, verbiage A, and one completed order containing a `10` donation.

**Postconditions:** Restore the event's original donation display. Retain the financial test order for audit.

**Tags:** dashboard, donations, transactions

**Parameters:**

Currency: CAD, USD

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Record the completed order's charity and donation amount. | Order A; `10 Currency` | The historical donation is known before editing. |
| Change the event's Suggested Donation Amount and Display Verbiage. | `20 Currency`; `Updated charity message <suffix>` | The new display values are accepted. |
| Save once and reopen **Charitable Donations**. | Same event | The updated `20` and verbiage persist. |
| Start a new public checkout without completing it. | One ticket | Checkout shows the updated message and suggests `20 Currency`. |
| Reopen Order A in Transactions. | Recorded order | Its charity, `10 Currency` donation, and totals remain unchanged. |
