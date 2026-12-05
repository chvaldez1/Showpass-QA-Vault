---
title: SHOWPASS-NEXTJS-BXD - Box Office Transactions Venue attribution
date: 2026-12-03
tags:
  - qa/sentry
  - qa/transactions
aliases:
  - Sentry 7880715055
status: Venue identified from breadcrumbs. Staff account unknown.
---

# SHOWPASS-NEXTJS-BXD — Box Office Transactions Venue attribution

The one production event points to **Manitoba Chamber Orchestra (Venue ID `13351`)**. The browser made successful Dashboard requests for that Venue about five seconds before it cancelled loading **Box Office → Transactions**. The staff account is unknown. [Sentry event](https://showpass.sentry.io/organizations/showpass/issues/7880715055/events/ba22a6a0db6d4f11b1398de8f375958a/)

| Record | What the evidence shows |
| --- | --- |
| Venue | `13351` appears in multiple Dashboard request paths. Internal support records match it to Manitoba Chamber Orchestra. [Organizer ID and name](https://showpass.slack.com/archives/C01A1NXAGQ5/p1778085116944479) |
| Staff account | The profile request returned HTTP 200. The breadcrumb shows the route and response status, and the response body is unavailable. Sentry supplied no user ID, name, or username. The API reader masks email fields. |
| Showpass Event | `1518294` appears in earlier Event Stats requests for the same Venue. The cancelled navigation targeted the main Transactions page. |
| Order, purchased items, or replacement records | Not applicable. The event records a browser navigation error. |

## Likely staff activity

The staff member likely tried to review or look up orders in the Organizer's main **Box Office → Transactions** list. They had opened **Stats** twice for Event `1518294` and returned to the Dashboard home before the browser attempted to load Transactions. They may have been checking individual orders against the Event's sales figures. The captured clicks and requests leave the exact control, order, and reason for opening Transactions unknown. [Sentry event](https://showpass.sentry.io/organizations/showpass/issues/7880715055/events/ba22a6a0db6d4f11b1398de8f375958a/) · [Transactions page description](../../showpass-frontend/packages/core/src/app-contexts/dashboard/components/navigation/page-search/page-descriptions.ts#L24)

## Recorded evidence

- At **9:56:28 a.m. Alberta Time** (`2026-12-03T15:56:28.133Z`), the browser navigated from Event Stats to the Dashboard home (`/manage/`). [Alberta Time](https://www.alberta.ca/albertas-new-time-system-abt)
- Around **9:56:28 a.m. Alberta Time**, `/api/venue/13351/integrations/domo-dashboards/`, `/api/venue/13351/venues/modules/module-groups/`, and `/api/auth/profile/` returned HTTP 200. The local backend resolves the Venue from the ID in these Venue-scoped URLs. The profile endpoint returns the signed-in user's own profile. [Venue resolution](../../web-app/apps/core/api/viewsets/audiences.py#L75) · [Profile endpoint](../../web-app/apps/main/api/auth/viewsets.py#L29)
- At **9:56:33 a.m. Alberta Time** (`2026-12-03T15:56:33.567Z`), Next.js recorded `Router.fetchComponent` → `handleCancelled` for `/manage/box-office/transactions`. The record does not show whether a later attempt loaded the page. [Sentry event](https://showpass.sentry.io/organizations/showpass/issues/7880715055/events/ba22a6a0db6d4f11b1398de8f375958a/)

Backend reference checkout `5c1a47288d`. The Sentry Investigator checked attribution by read-only API, and a separate QA reviewer checked the Venue and account conclusions. Manual reproduction **Not run**.
