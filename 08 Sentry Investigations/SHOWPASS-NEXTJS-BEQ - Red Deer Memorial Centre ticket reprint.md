---
title: SHOWPASS-NEXTJS-BEQ - Red Deer Memorial Centre ticket reprint
date: 2026-12-03
tags:
  - qa/sentry
  - qa/transactions
aliases:
  - Sentry 7768009172
status: Backend PDF job failure confirmed for the December 3 event
---

# SHOWPASS-NEXTJS-BEQ — Red Deer Memorial Centre ticket reprint

In the latest production event, staff tried to reprint **all eligible tickets on Invoice ID `19108936`** from **Box Office → Transactions** at **Red Deer Memorial Centre**. Sentry records the failed reprint at **1:29:34 p.m. Alberta Time on December 3, 2026** (`2026-12-03T19:29:34.495Z`). [Sentry event](https://showpass.sentry.io/organizations/showpass/issues/7768009172/events/8f9e4b305830461e85e3a2382aa67013/)

| Record | What the evidence shows |
| --- | --- |
| Venue | Red Deer Memorial Centre, Venue ID `6111`. The Dashboard calls scoped to `6111` loaded the invoice lines. [Public Venue record](https://www.showpass.com/api/public/venues/6111/) |
| Invoice | Invoice ID `19108936`. The print breadcrumbs and thermal ticket PDF request both identify it. The separate transaction reference was not available. |
| Invoice item | The preceding order view requested tickets for Invoice item ID `27914231`. The reprint request targeted the whole invoice. |
| Tickets and Event | All eligible tickets on the invoice. Ticket names, exact quantity, individual Ticket Item IDs, and Event name and date were unavailable in the captured data. |
| Customer and staff account | Unverified. |

## Reprint steps shown by the capture

The click sequence and reprint breadcrumbs match this path in **Box Office → Transactions** on Invoice `19108936`.

1. Expand the transaction with **More detail** to see **Breakdown**.
2. Check **Select all** beside the **Items** column heading. Select **Reprint all items**.
3. In **Print all tickets**, select **Print**.

The app requested the thermal ticket PDF with the Showpass template and an empty printer name. That combination points to the browser PDF path in the reference checkout. The reprint error was logged about two seconds after **Print**. The matching error handler displays **Failed to print.** Opening the transaction alone does not enter that handler. [Select all and Reprint all items](../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/transactions/ui/components/transaction-items-detail/hooks/useTransactionItemsDetailController.ts#L717) · [Print dialog](../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/box-office/printing/components/PrintSettingsModal/PrintSettingsModal.web.tsx#L87) · [Print error handling](../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/transactions/ui/hooks/useTransactionPrinting.ts#L332)

## Recorded evidence

- The print dialog, reprint submission, and print start breadcrumbs all recorded `printAllForInvoice: true` on Invoice `19108936`. The request had no individual Ticket Item selection. The recorded `ticketItemCount: 0` is the number of individually selected items and leaves the invoice's ticket quantity unknown. The start breadcrumb listed item type `ticket`. [Frontend reprint request](../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/transactions/ui/hooks/useTransactionPrinting.ts#L263)
- At `2026-12-03T19:29:32.365Z`, the thermal PDF endpoint returned HTTP 200 for that invoice with no Ticket Item filter and accepted the generation job. The status poll also returned HTTP 200, with job state `FAILURE`. [Thermal PDF endpoint](../../web-app/apps/tickets/front/views.py#L195) · [Job status endpoint](../../web-app/apps/main/api/root/viewsets.py#L115)

## Why this attempt failed

The browser and backend Sentry events share PDF job ID `3462573d-e0bf-47fd-9c37-f1c05af0f5f5`. After rendering the PDF, the backend hit a database connection error while creating the temporary PDF record. The job failed before it could return a download link. The database reported `could not receive data from server: Bad file descriptor`. The trace leaves the reason the connection failed unknown. [Backend Sentry event](https://showpass.sentry.io/organizations/showpass/issues/7851076667/events/0da67cd5707c472499f593be5028d41a/) · [PDF save](../../web-app/apps/tickets/services/fulfillment/thermal_ticket_pdf_generation.py#L17)

The empty printer name is valid for browser PDF printing. In that mode, **PDF layout → Thermal** uses the recorded background job, while **Full page** takes a different route. The current browser's layout and the outcome of a fresh reprint are unverified. [Printer settings](../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/box-office/printing/components/PrinterSettings/PrinterSettings.web.tsx#L188) · [Print routes](../../showpass-frontend/packages/core/src/shared/modules/printing/services/PrintOrchestrator.ts#L492)

The issue groups four occurrences. This note covers the December 3 alert. Source references use backend checkout `11e5691dba` and frontend checkout `312dda0310`. Manual reproduction **Not run**.
