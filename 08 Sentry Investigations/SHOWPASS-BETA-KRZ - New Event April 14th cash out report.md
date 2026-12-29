---
title: SHOWPASS-BETA-KRZ - New Event April 14th cash out report
date: 2026-12-22
aliases:
  - Sentry 7863636057
tags:
  - qa/sentry
  - qa/reports
---

# SHOWPASS-BETA-KRZ — New Event April 14th

All three sampled failures in [Sentry issue 7863636057](https://showpass.sentry.io/issues/7863636057/?environment=production&project=139381) identify **New Event April 14th**. The scheduled Seller Cash Out report failed while building the PDF.

| Record | Evidence |
| --- | --- |
| Showpass Event | **New Event April 14th**. The scheduled date is unknown. “April 14th” is part of the title. Sentry truncated the list of events before showing which ID belongs to this title. |
| Venue and Venue ID | Neither was captured in the sampled failure details. |
| Report | Saved Report ID `3845`. The two most recent samples also show Venue User Cash Out Report ID `1737`. |
| Invoice line | The latest two samples describe a **$18.70 Exchange Refund Correction** for a **GA** ticket exchange adjustment of **−$18.70**. Quantity, Ticket Type ID, Invoice item ID and parent Invoice ID are unknown. No customer or replacement order lookup was needed. |
| Environment | Sentry project `showpass-beta`, environment tag `production`. These labels alone do not identify the application database. |

## How the Event was identified

The failing function captured `category` as `<Event: New Event April 14th>` and `payment_type` as `other`. The invoice line independently names the same Event. The report hit `KeyError: 'other'` when adding the ticket quantity. This evidence concerns report generation. It does not establish the outcome of the exchange or eventual email delivery.

The [Event model](../../web-app/apps/tickets/models/event_management/event.py#L616) supplies the name. The [report builder](../../web-app/apps/reports/models/seller_cash_out.py#L141) passes the current invoice line’s Event into the [ticket breakdown](../../web-app/apps/reports/models/seller_cash_out.py#L214). The latest capture retains nine of ten Event keys without their names. The last visible key cannot identify the failing Event. Source checked on `web-app` develop at `c1595ca001`. The latest sample records release `36.44.6`, which had no matching local tag.

## Sentry samples

| Local time (UTC−06:00) | UTC and capture |
| --- | --- |
| Dec 22, 10:14 a.m. | [2026-12-22 16:14:05.802 UTC](https://showpass.sentry.io/issues/7863636057/events/2b0b537e54e14432b489365c4eaec01a/) |
| Dec 22, 10:04 a.m. | [2026-12-22 16:04:05.458 UTC](https://showpass.sentry.io/issues/7863636057/events/d1ed33ebb5c3409483740b66eb4b50e1/) |
| Dec 21, 3:14 a.m. | [2026-12-21 09:14:05.205 UTC](https://showpass.sentry.io/issues/7863636057/events/274c22a93fa24accac543eae4a74a4aa/) |

Read-only Event lookup. Manual reproduction **Not run**. No report was triggered.
