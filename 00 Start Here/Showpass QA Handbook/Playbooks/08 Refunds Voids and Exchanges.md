---
title: Refund, Void, and Exchange a Customer Order
date: 2026-10-03
tags:
  - qa/system-handbook
status: Source-informed walkthrough; not an executed test result
---

# Refund, Void, and Exchange a Customer Order

[[00 Start Here/Showpass QA Handbook/00 Index|Handbook index]] · [[00 Start Here/Showpass QA Handbook/12 Venue Client and Scenario Setup|Venue, client, and scenario setup]] · [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance|Source map]]

**Role:** permitted Venue Employee. **Start:** selected Venue → Transactions → a known Customer order. Refund, Void, and Exchange are distinct actions, not interchangeable cleanup.

## Prepare independent orders
| Order | Starting state | Purpose |
| --- | --- | --- |
| Refund | Two unscanned eligible paid tickets | Refund one; prove the other remains usable. Another order for full refund. |
| Void | One eligible unscanned paid ticket | Prove validity and stock effect without assuming money return. |
| Exchange | One eligible ticket and available replacement | Prove old/new ownership and actual price difference. |
| Control | Untouched paid order | Detect unintended effect on another item/Customer. |

Record original Customer, amounts, fees/taxes, provider, item validity, seat/Inventory, and credit balance. Bind refund policy and exact refund-type/paid-Void/Exchange permissions. Manage Events alone does not grant these. Extra authorization may apply.

Apply [[00 Start Here/World-Class Software Quality Standard#Service-Fee Revenue Through the Transaction Lifecycle|service-fee revenue protection]] independently to Refund, Void and Exchange. Link the original, adjustment and replacement records; calculate which fees are retained, returned or newly due and which party bears them. For full/partial/repeated refunds and equal/higher/lower exchanges where supported, verify customer money and final Showpass earnings separately. Fee retention is policy-specific; do not assume all service fees are refundable or nonrefundable. Missing fee evidence blocks the decision; confirmed unintended loss or excess collection is No-Go for the affected scope.

## 1. Refund
| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Refund order in Transactions. | Actual order reference | Correct Customer, original payment, and items. |
| Select Refund. | Eligible unscanned items | Only actions available to this Employee are offered. |
| Select the intended item and permitted refund type. | One ticket for partial | Correct selected scope; untouched ticket excluded. |
| Compare the preview to the expected return. | Cash/credit destination; fee/tax return rules | Correct independent amount and destination. |
| Confirm once. | Reviewed scope | Final or explicitly pending saved refund. |
| Reopen the transaction at the supported completion deadline. | Original/adjustment references | One correct final adjustment; no duplicate return. |
| Inspect approved payment or Customer credit evidence. | Matching result | Actual cash return or credit issuance exactly once. |
| Open Customer tickets and admission view. | Selected and untouched tickets | Correct validity; unaffected ticket remains valid. |
| Open Inventory and financial records/report. | Affected items | Supported restock policy and retained/returned money reconcile. |

Preview is not authorization forever: test stale preview after an allowed state change separately. Use independent orders for checked-in, cutoff, shipping, delayed barcode, or provider-pending states.

### How one refunded ticket reaches the Organizer’s settlement

Use a Showpass-processed card sale for two ordinary, unscanned GA tickets on distinct invoice lines A and B. In this example each ticket costs $40, with zero fees, taxes, discounts or credits, and the Organization receives the full $80 from these lines before any refund. Give the employee the permitted **Base refund** type. Use the original payment destination and an ordinary refund that marks the selected ticket refunded. Keep the original transaction reference, each Invoice Item ID and the two issued ticket identities. [Refund choices and destinations](https://help.showpass.com/hc/en-us/articles/42608093612695-Refunds-and-voids)

| Handoff | Integration assertion | End-to-end observation |
| --- | --- | --- |
| Sale → refund | The completed refund creates a refund Invoice and a signed refund Invoice Item whose `sale_invoice_item_id` identifies line A. The original $80 sale remains traceable. The original tender receives one $40 reversal. Line B has no refund. | In **Operations → Transactions**, find the original reference, refund A and reopen the original and adjustment records after processing. Compare the refund reference and amount with the payment outcome. |
| Refund → admission | A has refunded status. B retains its paid admission. For inventory, check the affected Ticket Type after its refresh using the fixture’s restock policy. | Staff select the correct Event at **Operations → Check-in**. A must be refused, B must admit its holder once, and only B gains an admission. A successful refund notification alone cannot prove either result. |
| Refund → payout | For this fixture the signed contributions are +$80 from the sale and −$40 from the refund. The remaining contribution is $40. If the sale settled first, retain its original settlement link and trace the refund line into its own eligible period. | Under **Finance → Payouts → View Detail**, record the Payout ID. Generate the **Settlement Report** for that invoice in **Insights → Reports** and locate the contributing lines. In a later-period refund, compare both payout IDs. Other transactions in the batch can change the total deposit. |

For a fee-bearing order, derive the amount from the original line, the selected refund type and destination. **Base refund** retains applicable Organizer and Showpass service fees. **Full refund (Showpass fees invoiced)** can return those fees to the Customer and charge them back to the Organizer. Keep the Customer amount, Organizer settlement contribution and retained Showpass fees as three separate assertions. For a positive Square Terminal refund, the callback can complete the financial and ticket changes after submission. Repeated callback delivery should leave a single completed refund.

**Source and status.** Reviewed at `web-app` revision `ee602aa231cb`. In `apps/financials/payments/refunders/base.py`, refund execution separates payment reversal, issued-item status and refund Invoice creation. `apps/financials/tests/fees/test_tax_on_custom_fee_refunds.py` contains amount and payout assertions for Base and fee-inclusive variants. The worked scenario is **Not run**.

## 2. Void another order
| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Void order in Transactions. | Independent reference | Correct Customer/item; no prior Refund. |
| Select Void and review the supported paid-item action. | One intended item | Explicit scope and permission. |
| Confirm once. | Same scope | Saved Void for that item only. |
| Reopen Customer items and Check In validity. | Voided and control items | Intended admission removed; control unchanged. |
| Open Inventory and financial details. | Original sale/void record | Expected capacity/ownership and financial result. |
| Inspect payment evidence if money return is promised by this action. | Original reference | Return proven independently; validity change alone is not cash Refund. |

### How a paid ticket void changes admission and quantity

Use a fresh ordinary card order with two $40, unscanned, single-use tickets A and B on **one** quantity-two invoice line. Assume zero fees, taxes or credits, ordinary Showpass settlement, simple GA inventory, and no Package, protection, external barcodes or resale mapping. This fixture exercises the **Transactions** invoice void. A void entered through Check-in has its own history path.

| Handoff | Integration assertion | End-to-end observation |
| --- | --- | --- |
| Selected item → completed void | The employee selects A only. After the queued job completes, A is voided. B remains paid. The shared source line and the original invoice remain partially affected because B is still valid. A standalone void Invoice Item links to the original sale line, has quantity −1, zero final amount and zero amount payable to the Organizer. | In **Operations → Transactions**, open the original order and choose **Void**. Expand **Show tickets/members** and verify A’s identity before confirming. Reopen the order and the void record after completion. Compare both issued tickets, the affected quantity and the adjustment amount. |
| Void → inventory and entry | After the inventory refresh, this GA setup has one additional sellable place. The retained ticket still consumes one place. Retrying the same selection cannot add a second place or another effective void. | Refresh availability for the same Ticket Type. At **Operations → Check-in**, A must be refused and B can be admitted once. Record the status of each and B’s admission history. |
| Void → payout | The original $80 card payment remains captured. The ordinary void adds a $0 payout adjustment and returns no money to the card. The contribution from the original sale plus this void remains $80. Check both amount and quantity: a report showing one fewer valid ticket can still show the full sale proceeds. | Compare the original payment and the zero-dollar void under **Transactions**, then match the original sale to its Payout ID and Settlement Report. If the sale settled previously, verify the standalone void created no refund deduction in a later eligible batch. |

Run a full-order void on a separate order to check header status. With all ordinary issued items voided, the original invoice can be marked fully voided. Refusing A does not establish that the whole order was voided. A system resale mapping can expose inventory under another Ticket Type, and a Package void can reach descendants. Check the actual inventory configuration before reusing the GA expectation.

**Source and status.** Reviewed at `web-app` revision `ee602aa231cb`. `apps/financials/services/invoice/async_execution.py` resolves the selected records again in `InvoiceVoidExecutionService._void_once`. In `apps/financials/payments/voiders.py`, `create_void_invoice_items` links a zero-value row to the sale, `record_void` writes the standalone void invoice and `void_original_invoice` derives line and invoice status from the remaining tickets. `TicketItemVoider.mark_tickets_as_voided` schedules inventory refresh after commit. The worked scenario is **Not run**.

## 3. Exchange another order
| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the supported Exchange action. | Exchange Customer/order | Correct original eligible item. |
| Choose the eligible replacement. | Event/Ticket Type/seat/variant | Exact available replacement and owner. |
| Review the money difference and payment/refund/credit choice. | Independent calculation | Correct fees, tax, and difference—not only displayed balance. |
| Complete the supported Exchange once. | Approved test money method | Final Exchange or visible pending state. |
| Reopen original and replacement items. | Both references | Correct old validity; one usable replacement owned by intended Customer. |
| Inspect both availability views. | Original and replacement | Correct stock/seat release and allocation. |
| Inspect linked financial records/report. | Original, adjustment, replacement | Correct net money/credit/earnings; no duplicate Cash/Other payout. |
| Inspect the control order. | Untouched order | No unrelated Customer balance, validity, stock, or owner change. |

## Senior-QA integrations
Repeat the appropriate independent action with Package descendants, credit/gift-card funding, Membership benefits, Assigned Seating, Cash/Other, and historical gateway-owned payments. For delayed/replayed results, use isolated engineering-controlled setup and prove one return/credit/replacement.

Test minimum permitted and denied Employees: refund types, paid Void, and additional authorization are separate capabilities. Use actual supported policies; do not assume every refund restocks or every Void returns cash.

## Recheck the purchase's enabled downstream effects

For each independent action, revisit the applicable rows in [[00 Start Here/Showpass QA Handbook/14 Checkout and Post-Purchase Coverage|the purchase completion checklist]]. Compare selected and untouched items before/after: deferred questions and edit rights; shipping/pickup already performed; receipt/wallet/old barcode validity; Member benefits; credit/referral usage; protection; enabled external admission or supplier booking; Customer notifications; reports and promised adjustment tracking.

The adjustment's actual policy determines whether each effect reverses, remains, or needs a separate operational action. Do not invent universal refund events, reward restoration, parcel recall or external cancellation. Name the consumer and supported cancellation/update path; inspect the approved received result. A Customer cash return does not prove an external wristband was deactivated or a shipped Product was recovered. If no source-backed policy or test destination is available, retain the named gap for the decision owner.

## Finish
Record money, validity, owner, Inventory, reports and control-order results for each action. Preserve adjustment records. A toast or pending terminal refund is not the complete outcome.

[Employee permission definitions](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/venues/constants/employment.py>) and [transaction actions](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/transactions/ui/components/TransactionActions/TransactionActions.web.tsx>).

## Source-backed cautions and automation reference

**Business risk:** customer refund differs from saved money records, old tickets remain valid, inventory is released incorrectly, or exchanges duplicate payout. Anchors: SPD-2228, SPD-2280, SPD-2153.

**Automation:** existing exchange tests are useful anchors; assert old/new item validity and net money, not only displayed exchange balance. Backend tests cover asynchronous provider result/local rollback and duplicate refund recovery. Source route: B10, B11, P4.
