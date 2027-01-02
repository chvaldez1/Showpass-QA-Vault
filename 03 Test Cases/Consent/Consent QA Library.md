---
title: Consent QA Library
tags:
  - qa/test-cases
---

# Consent QA Library

An Organizer's saved checkout consent rules affect the Customer's purchase and the response later read in Reports. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Start with the saved consent item, including its required status, default and reporting label. Use the applicable Customer or Guest checkout. Match the resulting response to the order or transaction in the report.

## What the buyer agreed to

An Organizer can ask a buyer to tick a required checkbox or show a notice that the buyer accepts by completing the purchase. These produce different evidence. For example, a buyer might have to acknowledge an entry policy and also see a photography notice. Event terms can have their own URL and acknowledgement settings. Identify which kind of agreement is under test before checking the report. [Organization and Event terms](https://help.showpass.com/hc/en-us/articles/360023833273)

1. Use an Organization with a required, initially unchecked entry-policy checkbox and a purchase notice with a distinct reporting label. Start from its public Event, select one ticket and proceed to purchaser information. The entry policy needs an explicit choice. The photography notice appears as text.
2. Try to continue with the required box empty. Check that the buyer is shown the missing acknowledgement and has no completed sale. Then tick it, finish the authorized test purchase and record the transaction reference.
3. In **Insights → Reports**, generate **Custom Consent Items** for that Event and interval. Open the CSV and locate the transaction. Expect one checkout row: the checkbox column records `true` and the notice column records `accepted`. A test that merely finds both labels on screen would miss an answer written to the wrong column or purchase.

For an integration check, also compare the stored text and selected value with what was shown at purchase. Keep the Organization, consent item and original basket together so a different Organization’s similarly named policy cannot satisfy the check.

**Source notes.** Backend `ee602aa231cb`, `apps/tickets/services/purchase/custom_consent_responses.py:75` and `:217` check the payment Venue and required response. `apps/reports/tests/exports/ticketing/test_custom_consent_items_report.py:50` specifies the two CSV values. Frontend `19ae62e87b5b`, `ConsentItems.web.tsx:39` and `consent-items-utils.ts:43` show the notice, checkbox and required-choice check. **Not run.**

## Connected features

- [[03 Test Cases/Organizations/organization-settings-qase-test-cases#Settings → Checkout Consent]]
- [[03 Test Cases/Reports/reports-qase-test-cases#SPT-4798: Custom Consent Items]]
- [[03 Test Cases/Advertising/Advertising QA Library]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-5433](https://app.qase.io/case/SPT-5433) · Dashboard - Organization - Add a checkout consent item
- [SPT-4970](https://app.qase.io/case/SPT-4970) · Custom Marketing Consent - Required custom clickwrap blocks checkout until accepted
- [SPT-4798](https://app.qase.io/case/SPT-4798) · Dashboard - Reports - Verify Custom Consent Items CSV contents
