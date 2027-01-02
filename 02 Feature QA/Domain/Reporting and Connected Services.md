---
title: Reporting and Connected Services
domain_id: SP-REPORTING-CONNECTED-SERVICES
tags:
  - qa/domain
---

# Reporting and Connected Services

## QA checks

For a known sale and its adjustment, reconcile the named order/invoice items against the relevant report rows and amounts in the same Organization, period, currency and timezone. Report generation accepted, export ready and delivered are distinct outcomes. When a payout is in scope, compare eligible accounting rows and settlement state. For email, partner events and analytics, bind trigger, recipient or destination, identifiers and timing to the originating record. A preview, UI confirmation or queued task proves only that boundary.
- For a Product payout, identify whether Events were on sale and match the payout period and ID to the settlement report.
- For a realized season pass, reconcile each game’s allocation, the parent balancing entries and the payout period. A correct combined total can hide revenue assigned to the wrong Event.

## Records and boundaries

- **Verified from source.** The report registry and filters select the type and date scope, then an async task generates an export in the selected supported format. A report request and its file need separate proof. Check the exact record amount, headers or totals, and permitted download access when those are part of the change.
- **Verified from source.** An invoice and its item amounts carry persisted accounting values. Reporting and settlement may read statistical fields, which can differ after package revenue realization or adjustments. Track the exact invoice item through the report and any payout batch. [[02 Feature QA/Domain/Pricing and Promotions]] · [[02 Feature QA/Domain/Orders and Ticket Lifecycle]]
- **Verified from source.** Transactional customization and branding fallback resolve separately. Preview builds a mock context and may differ from a real trigger on a saved basket, Event, Membership Group or Venue. Verify actual delivery and match the relevant receipt or event when authorized.
- **Unknown.** Provider delivery timing, retries, rollout, and external integration receipt require a scoped target and named evidence. Use source guides for analytics, external feeds, partners and webhook attribution, then capture receipt from the permitted consumer. A local event or transport acceptance alone leaves delivery unknown.

## Product sales between Event payouts

**Documented.** The payout guide describes two schedules for Products. While an Event is on sale, Products settle separately on the Event payout schedule. With no Event on sale, the Organization’s backup frequency applies. For reconciliation, identify the Product sale, period and payout ID before comparing the settlement report with the deposit. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/44546823259799-Organizer-guide-Payouts)

## Reconciling a season pass across two games

**Worked example.** Use a seasonal pass purchased for $100 in one currency, with no taxes, discounts or fees in this example. Use a Group and Level configured for revenue realization, two isolated games with no other sales, and one issued ticket per game. The issue-tickets benefit receives the full allocation. Its saved Event allocations are 60% to Game A and 40% to Game B. The Customer paid once. After both batches have issued and realization has completed, the two games should account for $60 and $40 of that sale. [Season pass setup](https://help.showpass.com/hc/en-us/articles/39132191264279) · [[01 Repositories/Showpass QA Source Map#Coda product documentation|Coda: Revenue realization]]

| Question | Evidence to compare | Expected result in this fixture |
| --- | --- | --- |
| What did the Customer pay? | Original membership Invoice Item, receipt and payment reference | One $100 purchase. Generating the game tickets creates no second customer charge. |
| Which game earned the revenue? | Member, ticket batch, issued ticket, game Event and adjustment Invoice Item linked to the funding line | $60 for Game A and $40 for Game B. Inspect both rows: a $100 combined total would also pass if all revenue went to the wrong game. |
| Did realization duplicate revenue? | Child adjustments and the balancing entries against the membership sale | The sale and redistribution still account for $100 overall. Reprocessing Game A leaves the amounts and number of realized game allocations unchanged. |
| Which money did Showpass settle? | Eligible source lines, their settlement line, the payout Invoice and its Settlement Report | Match the signed contributions included in that payout period. Games can settle in different periods. An existing advance against the membership needs its own reconciliation before predicting any remaining payment. |

**Organizer walkthrough.** Find the membership sale in **Operations → Transactions** and record its reference. In **Insights → Reports**, generate the **Event Financial Summary** PDF with **Group Events By → Individual Occurrences**. Select only Game A, then repeat for Game B using the same currency and reporting window that includes the relevant entries. Open the generated files and compare the Event values independently. To prove payout, open **Finance → Payouts → View Detail** and use that Payout ID to select the invoice in the Settlement Report. Record the last verified state separately for allocation, settlement and bank receipt. [[03 Test Cases/Reports/reports-qase-test-cases#SPT-881: Settlement Report|Settlement Report fields and export]]

**Source detail.** At `web-app` revision `ee602aa231cb`, `MembershipRevenueRealizationService.realize_revenue_for_batch` creates adjustment lines for issued tickets, propagates the amounts and creates balancing entries against the membership purchase. `MembershipInvoiceItemRetriever.retrieve` scopes the adjustments by funding line, batch Events and generated Ticket Types. For a preset Package, `PackageInvoiceItemRetriever.retrieve` includes the parent when it is also redeemable. Use the saved Package configuration before deciding which rows should carry value.

## Reading a post-purchase adjustment in settlement

Use one independent paid order per branch. In this comparison the Organizer sold two $40 standard tickets through Showpass, with no fees, tax, discount, advances or other adjustments. Ticket A is selected and B is untouched. The baseline is $80 in eligible Organizer proceeds. The values below are contributions across the relevant periods. Use each sale’s actual tender and fee rules for a different fixture.

| What happened to A | Money after the original sale | Expected total contribution from the chain |
| --- | --- | --- |
| Refund A to the original card | One completed $40 refund with a signed −$40 adjustment | $40. Match the buyer’s refund and Organizer adjustment separately. [[00 Start Here/Showpass QA Handbook/Playbooks/08 Refunds Voids and Exchanges#How one refunded ticket reaches the Organizer’s settlement]] |
| Void A in Transactions | The ordinary paid-ticket void removes one admission and adds a $0 financial line. The card retains its original capture. | $80. Verify quantity −1 and zero monetary movement together. [[00 Start Here/Showpass QA Handbook/Playbooks/08 Refunds Voids and Exchanges#How a paid ticket void changes admission and quantity]] |
| Exchange A for a $50 ticket | $40 credit from A plus $10 charged to the Showpass-settled card. The −$40 adjustment offsets the credit-funded portion of the $50 replacement. | $90. Reconcile the adjustment and replacement even if they appear under different Events. [[03 Test Cases/Exchanges/Discounted Package Exchange Scenario#Reconcile the exchange from the original order to payout]] |
| Transfer A to another account | The recipient’s transfer transaction records a change of holder without a second customer payment. | $80. Match the received item to A and check that the transfer contributes no new proceeds. [[03 Test Cases/Group Sales and Transfers/Transfer Group Sales#A paid ticket moves to a new holder]] |
| Resell A for $40 and complete the seller refund | A second buyer pays $40. The original seller receives $40 back. | $80. Reconcile the second sale and seller refund as distinct records. An incomplete seller refund needs its own payment investigation. [[00 Start Here/Showpass QA Handbook/Playbooks/15 Delivery Check-In Transfers and Resale#Trace one seller ticket through a second purchase]] |

In **Operations → Transactions**, retain the original transaction and each new transaction reference. For a settlement-bearing line, follow its linked payout invoice. Compare each period’s signed contributions in the **Settlement Report** with **Finance → Payouts → View Detail**. For an ownership or quantity change with zero proceeds, check the unchanged payout amount and the action’s own transaction history. A report can omit zero-value activity under its filters. Confirm money sent to a buyer and money deposited to the Organizer using the appropriate payment evidence. **Illustrative expectations. Execution: Not run.**

## Source evidence

- web-app | apps/reports/constants/catalog.py | Report type and format mapping
- web-app | apps/reports/models/saved_reports.py | Report.generate_csv and Report.generate_pdf
- web-app | apps/reports/tasks.py | Async report generation
- web-app | docs/systems/financial_invoices_rate_cards_and_settlements.md | Base and statistical accounting fields and settlement
- web-app | docs/systems/transactional_email_customization_and_preview.md | Customization lookup and preview mock context
- web-app | docs/systems/analytics_taxonomy_and_pipeline.md | Analytics entry points and pipeline
- showpass-frontend | packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/reports-routes.ts | Dashboard reports navigation
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/reports/payouts/constants/routes.ts | Payout client route

[[03 Test Cases/Reports/reports-qase-test-cases]] · [[03 Test Cases/Financials/Financials QA Library]] · [[03 Test Cases/Orders/customer-email-language-test-cases]]
