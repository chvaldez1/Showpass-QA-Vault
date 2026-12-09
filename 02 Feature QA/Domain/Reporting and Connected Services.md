---
title: Reporting and Connected Services
domain_id: SP-REPORTING-CONNECTED-SERVICES
tags:
  - qa/domain
---

# Reporting and Connected Services

## QA checks

For a known sale and its adjustment, reconcile the named order/invoice items against the relevant report rows and amounts in the same Organization, period, currency and timezone. Report generation accepted, export ready and delivered are distinct outcomes. When a payout is in scope, compare eligible accounting rows and settlement state. For email, partner events and analytics, bind trigger, recipient or destination, identifiers and timing to the originating record. A preview, UI confirmation or queued task proves only that boundary.

## Records and boundaries

- **Verified from source.** The report registry and filters select the type and date scope, then an async task generates an export in the selected supported format. A report request and its file need separate proof. Check the exact record amount, headers or totals, and permitted download access when those are part of the change.
- **Verified from source.** An invoice and its item amounts carry persisted accounting values. Reporting and settlement may read statistical fields, which can differ after package revenue realization or adjustments. Track the exact invoice item through the report and any payout batch. [[02 Feature QA/Domain/Pricing and Promotions]] · [[02 Feature QA/Domain/Orders and Ticket Lifecycle]]
- **Verified from source.** Transactional customization and branding fallback resolve separately. Preview builds a mock context and may differ from a real trigger on a saved basket, Event, Membership Group or Venue. Verify actual delivery and match the relevant receipt or event when authorized.
- **Unknown.** Provider delivery timing, retries, rollout, and external integration receipt require a scoped target and named evidence. Use source guides for analytics, external feeds, partners and webhook attribution, then capture receipt from the permitted consumer. A local event or transport acceptance alone leaves delivery unknown.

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
