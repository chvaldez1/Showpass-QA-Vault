---
title: Discounted Package Exchange Scenario
tags:
  - qa/scenario
  - exchanges
status: Scenario design. Not run.
---

# Discounted Package Exchange Scenario

Use this scenario to answer two questions. Can the Organizer build a festival that sells a discounted Package with different guest details for each Event? Can the intended Customer exchange that Package and still have the correct tickets, money and access? Pick the Venue and supported paths before assigning a live build. [[03 Test Cases/Test Cases by Feature|Feature index]] · [[00 Start Here/Showpass QA Handbook/13 Senior QA Integration Passes#Start with the setup and follow the records|Connected scenario design]]

## Start with the Organizer build

Use an isolated test Venue and future Events. The names and quantities below are reusable example data. The Organizer Builder owns the saved configuration and stops after verifying it.

| Existing dependency | Build or verify | What this lets the next tester distinguish |
| --- | --- | --- |
| Venue and employee permissions | Confirm the intended purchase and exchange clients, test payment, allowed exchange path, effective exchange deadline for each Event, and any feature or configuration gates. | A missing action caused by setup versus an order that the rule actually excludes. |
| Child Events and ticket types | Create two separate Events, **Friday Night Show** and **Saturday Workshop**. Give each a ticket type for the Package. Add a separate regular admission type on Friday with its own inventory. | A missing Saturday ticket, a child on the wrong occurrence, or an unrelated regular ticket changed by the exchange. |
| Package parent and schedule | Create **Festival Weekend Pass** on its parent Event. Set up one Friday child and two Saturday children per pass. Record the parent price, applicable allocation, inventory, availability and barcode mode. Keep eligible replacement stock on a supported occurrence. | The original order must contain the promised children and no unintended extras. Inventory and admission can be checked by Event after exchange. |
| Discount and attendee details | Use a percentage discount only if its saved scope applies to this Package. Keep the regular ticket outside that scope for the control. Set substantially different test guest answers per Event where the Order form and Package support it. | A discount leaking to the regular ticket, incorrect allocation to a child, or one guest’s answer copied onto another child. |
| People and ownership | Prepare a controlled signed-in buyer with an unrelated order and two distinct attendees. For staff checkout, choose a Customer explicitly and record whose account can use the intended Exchange action. | The correct Customer owns the original order, credit and replacement. Attendee names, employee login and order ownership are distinct. |

Open each edited record fresh. Hand off the Venue, Event and ticket references, Package composition, saved discount scope, effective exchange cutoff, available inventory, pricing inputs, guest collection mode and Customer choice. If a combination does not save or cannot be reached in the selected client, record where it stops before scheduling a purchase. [[03 Test Cases/Events/event-management-qase-test-cases|Event setup cases]] · [[03 Test Cases/Events/03 Promote/03 Packages|Package cases]] · [[03 Test Cases/Discounts/itemized-partial-apply-to-each-split-test-cases|Discount allocation cases]] · [[03 Test Cases/Events/02 Manage/05 Order form|Order form cases]]

### Reusable Beta setup for the $30 Package exchange

**Readiness:** The recipe is source-backed. A saved Beta fixture for this combination has not been verified. This setup uses one Friday ticket and one Saturday ticket, a fixed discount and a separate regular ticket. Use independent orders for the quote and completed replacement assignments. The Organizer Builder verifies the saved setup. A signed-in Customer Tester handles the authorized purchase, quote or exchange.

| Start here | Prepare or reopen | Record for the next tester |
| --- | --- | --- |
| Dashboard → **Organization → Organization settings → Enabled modules** | Use the **Exchanges** module with public access in **Exchange visibility**. Record **Exchange time restriction** and any applicable Event override. Have the setup owner confirm `enable_itemized_calculations` and `enable_itemized_exchanges` on the Venue, the `enable_itemized_exchange_credit` switch, and the `enable_itemized_exchanges_on_all_item_types` flag for the fixture. Confirm test payment, currency, fees and taxes before creating the tickets. | Environment/build, Venue name and ID, currency, timezone, cutoff, who verified each saved value and when. Create fresh Ticket Types after verifying itemized calculations so older non-itemized types cannot enter the fixture. |
| Dashboard → **Build → Events → All events** | Prepare future, same-Venue Events with open sale windows. The original parent sells a $40.00 digital **Weekend Pass**. Two distinct child Events are **Friday Show** and **Saturday Show**. On Friday also offer one regularly purchasable $15.00 digital **Friday Extra** outside the Package and promotion. | Each Event and Ticket Type ID, public purchase URL, sale end, exchange cutoff and opening inventory. Confirm the Package and regular ticket can share a basket. |
| Parent Event → **Promote → Packages → Create package** | Save a **Preset** Package with one Friday and one Saturday included ticket. Turn off **Send a single barcode**. For a completed replacement, also prepare a separate, published **Replacement Weekend Pass** in the same Venue, priced at $30.00, with two independently identifiable included tickets and available inventory. Verify it is discoverable from the Venue’s public page. | Reopen both relevant Package records and match the parent and child IDs, quantities and inventory. Keep the replacement outside the original promotion. |
| Parent Event → **Promote → Discounts** | Save a fixed $10.00 **Apply to each** discount scoped only to the original parent Ticket Type. Use its code only in the original basket. Verify the fixture charges no fees, taxes, other credit or protection. | Record the saved scope and calculation, $40.00 − $10.00 + $15.00 = $45.00 paid. Keep the test code with the controlled test data. |
| Public Web → purchase → **Orders → My Orders** | Use a controlled signed-in buyer with no unsettled exchange credit. After the authorized $45.00 purchase, reopen the order and match the two included tickets and the separate Friday Extra. Keep them active, unscanned and untransferred. | Buyer alias, original order reference and all three safe item references. Confirm **Order Options → Exchange items → Continue** opens item selection. A standard whole-order dialog blocks this itemized check. |

For **quote only**, select the Package, leave Friday Extra unchecked, verify $30.00 **Exchange credit**, then **Close** before **Start exchange**. Reopen **My Orders** and verify the original three tickets are active. [[#TC-1: Quote only the paid value of a discounted Package in a mixed order|Exact quote case]]

For a **completed replacement**, first verify that the exact replacement Ticket Types apply credit on itemized paid invoice lines. Have the setup owner supply a known-good example or an approved preflight for those types. The regular exchange path can unwind the source sale if replacement credit fails the itemized checks. Once verified and authorized, use **Start exchange → Browse available events → Replacement Weekend Pass**. At checkout verify $30.00 payable before credit, $30.00 exchange credit applied, $0.00 remaining, and the same buyer. Reopen both orders. Check one replacement order with two intended tickets, two unavailable original Package tickets, and the same active Friday Extra. Recheck the affected inventory and retain both order references. If the replacement’s itemized path is unknown, stop without starting the exchange.

Save the fixture details in the run’s existing note. Record the environment/build, authorized roles, record IDs, verified values, verification date and owner, earliest sale or exchange cutoff, and rebuild or restoration decision. Recheck time-limited setup before reuse. [[00 Start Here/Showpass QA Handbook/12 Venue Client and Scenario Setup#2. Check configuration before creating the item|Venue readiness]] · [[03 Test Cases/Events/03 Promote/03 Packages|Package setup paths]] · [Invoice itemization](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/financials/services/invoice/itemization_services.py:151>) · [Replacement settlement](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/services/purchase/ticket_basket_purchase_service.py:1158>)

## Follow one order through each decision

| Path | Actor and record | Proof that would catch a failure |
| --- | --- | --- |
| Purchase the prepared setup | Customer Tester using the prepared signed-in buyer on Public Web, or Box Office Tester if the sale is explicitly for a selected Customer and the staff flow supports the Package. The purchase creates the original order. | Match the Package and every issued child to its Event, ticket type and guest answer. Match the original paid total, discount and regular ticket line. Reopen the order and confirm the Customer. |
| Check Exchange eligibility | Start from that original order, with the assigned Customer in **My Orders** or an eligible employee in **Transactions**. Use the applicable exchange implementation for that client. | Confirm the whole Package selection and test an attempt to select only a child when the applicable itemized path supports the control. Check effective cutoff, status and eligibility for the exact items. If the chosen path is blocked, verify that the paid order and inventory remain intact and that there is no unintended temporary credit or replacement order. |
| Change who owns the order | In Web Box Office, use equivalent account-backed and phone-only invoices under the same Venue and employee. | The account-backed invoice offers **Continue** to individual selection. The phone-only invoice offers the standard **Start Exchange** dialog. Close both before starting. Verify both original orders remain paid and unchanged. [[03 Test Cases/Box Office/Box Office Test Cases#TC-1: Require an account before offering individual ticket exchange in Box Office\|Exact staff-side case]] |
| Finish a supported Exchange | Use the original invoice and its authorized exchange credit to complete the replacement purchase. | Reconcile the credit against the saved discounted lines, eligible taxes or fees and any payment difference. Reopen both orders. Check the right Customer, exact new child tickets, original affected tickets, the untouched regular ticket and unrelated order, and inventory for every affected Event. Check admission on a timed test fixture and compare reporting when in scope. |
| Cancel or hit an eligibility limit | Use an independent order for a cancellation, expired window, or a change in original-ticket state. | Record the expected eligibility outcome from source. Verify the status of the original rights and any temporary credit or held stock after the supported cancellation or expiry. |

## Reconcile the exchange from the original order to payout

Use the $45 sale above as the baseline: $30 actually paid for the discounted Package plus $15 for Friday Extra. For this example, Showpass processes and settles the payment, in one currency, with no fees, taxes, commissions, prior advances or other adjustments. The credit calculation starts from the $30 paid for the Package. Keep the $15 line as the control through every stage. Each branch below uses its own original order.

| Buyer action | Original order and admission | Financial proof |
| --- | --- | --- |
| Open the quote, then close before starting | The original transaction still shows all three issued tickets. The Friday and Saturday Package tickets and Friday Extra remain usable under their original rules. | A displayed $30 quote creates no replacement sale or payment. The original sale contributes $45 when eligible. |
| Start the exchange and let unused credit expire | Record the credit and its expiry. Use an otherwise idle fixture with no pending basket using exchange credit. After expiry processing, reopen the original and verify both Package tickets are valid and Friday Extra is untouched. | The expired credit cannot fund another purchase. There is no completed replacement or second cash receipt. Match any in-progress record to its final state before drawing a payout conclusion. |
| Complete a $30 replacement using the $30 credit | Keep both transaction references. The two selected original Package tickets are void. The replacement issues the intended two tickets and leaves Friday Extra on the original order. | The completed exchange adds $0 in fresh payment. The original $45, the signed adjustment for the exchanged $30 and the $30 replacement represent $45 of net eligible proceeds over the lifecycle. |
| Complete a $40 replacement using the $30 credit | Use a separate eligible $40 replacement. Check the old and new tickets as above. | The buyer pays the $10 difference using the same Showpass-settled test card. Expect $55 net across the original $45 sale, the −$30 exchange adjustment and the $40 replacement. The credit-funded portion must not generate an additional $30 of Organizer proceeds. |

**Integration.** Capture the selected issued items and their original Invoice Items before creating the credit. From the replacement Invoice Items, trace the applied credit IDs back to the source sale and the exact items selected. Verify one completed replacement, one application of that credit and one set of issued replacements. Check the exchange adjustment against its source sale lines. For a preset Package using child revenue allocation, reconcile the signed contributions across the children and any balancing rows before comparing totals. Counting a parent and all child face values as separate proceeds can make a correct replacement look overpaid.

**End to end.** The Customer uses **My Orders → Order Options → Exchange items**, completes the replacement, then reopens both orders. Set Check-in to the original Friday Event and verify the exchanged Friday ticket is refused while Friday Extra remains valid. Repeat the refusal check for the exchanged Saturday ticket at its own Event. Set Check-in to the replacement ticket’s Event and verify it admits there. The Organizer finds both transactions in **Operations → Transactions** and identifies the Exchange adjustment and replacement purchase paid with Exchange Credit. For an isolated equal-value fixture, entry and ownership change even though the buyer paid $0 more. [Exchange transaction records](https://help.showpass.com/hc/en-us/articles/42608113720215-Transactions-page-FAQ)

**Organizer payout.** In **Finance → Payouts → View Detail**, record the relevant Payout IDs, currency and periods. In **Insights → Reports → Settlement Report**, select each corresponding payout invoice and match the signed sale, adjustment and replacement contributions. If the first sale settled earlier, reconcile the first $45 in its original period and only the subsequent net difference across the affected later payouts. Other transactions in the batch change the deposit total. If settlement has not run, record the expected signed amounts and leave payout verification pending. An original Box Office Cash or Other sale requires its own calculation because the Organizer already collected that money. [[03 Test Cases/Exchanges/cash-other-exchanges#Settlement Values To Watch|Cash and Other settlement examples]] · [Reconcile a payout](https://help.showpass.com/hc/en-us/articles/5556292495383)

**Source and status.** At `web-app` revision `ee602aa231cb`, `apps/financials/services/user_credits/exchanges/invoice_item_exchange_service.py` resolves applied credits by original invoice and dispatches exchange handlers. `credit_expiration.py` checks pending applications and restores an eligible in-progress invoice to Sale on expiry. `Invoice._adjust_external_exchange_credit_settlement` in `apps/financials/models/invoice_management/invoice.py` scopes an external-collection offset to the source credit used. The examples above are **Not run**.

## What the available cases prove

[SPT-1287](https://app.qase.io/case/SPT-1287) follows a Package exchange through replacement and seat state. [SPT-4043](https://app.qase.io/case/SPT-4043) covers whole-package selection and the individual-child restriction for its itemized setup. [SPT-4059](https://app.qase.io/case/SPT-4059) covers credit and untouched tickets for a percentage discount on ordinary tickets. [SPT-5755](https://app.qase.io/case/SPT-5755) exercises phone-only staff Customer matching, including profiles without an attached Showpass account. The exact Package, discount, and unusual Customer combination needs its own paired proof on the selected Venue and client. **Not run.**

Backend `base_exchange_validation.py:120` checks ticket status, Venue, deadline and payment. `credit_generation.py:267` calculates credit from the original invoice for the selected tickets. `resolve_user_for_exchange` in `utils.py:196` checks the order’s owner before the Web Box Office itemized path can create credit. Frontend `ExchangeTicketItemSelect.web.tsx` and `useExchangeTicketItemModal.ts` use the purchased items in the order to determine what appears in the itemized flow. These are source findings. [[00 Start Here/Showpass QA Handbook/Playbooks/08 Refunds Voids and Exchanges#3. Exchange another order|Exchange testing guide]] · [[03 Test Cases/Box Office/Box Office Test Cases|Box Office cases]]

## Draft cases

### TC-1: Quote only the paid value of a discounted Package in a mixed order

**Title:** Web Public - Exchanges - Quote only the discounted Package from a mixed order

**Description:** A Customer owns one discounted multi-Event Package and a separate full-price ticket on the same order. The itemized exchange quote uses the Package’s paid value and includes only the selected ticket group.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

* In an isolated Venue, have the setup owner confirm public itemized Exchanges, the itemized invoice path for all purchased items, and that both original Events are within the applicable Exchange window. Use a controlled signed-in Customer with no existing exchange credit and an approved test card.
* Use the setup owner's prepared sellable records below and record their public purchase pages. Confirm the Package and control ticket can be added to one Public Web basket. Use digital, unscanned tickets, no fees, taxes, protection or other credits on these items and no single-barcode redemption. Confirm the saved Package composition and discount scope before purchasing.

| Prepared record | Required value |
| --- | --- |
| Original Package | A preset parent **Weekend Pass**, $40.00. It includes one digital ticket from **Friday Show** and one from **Saturday Show**, two distinct child Events. |
| Control ticket | A separate regular **Friday Extra** ticket, $15.00. It is not an included child and is outside the discount's scope. |
| Discount | A $10.00 fixed **Apply to each** discount scoped only to the original parent Ticket Type. Verify it applies once. |

* From Public Web, complete one purchase of the original Package and control ticket in one basket. Confirm the order shows a $10.00 discount on the Package, $15.00 for the regular ticket, and $45.00 total paid. Record the order reference, the two original included tickets, and the separate regular ticket. Keep all three unscanned and active.

**Tags:** public, packages, exchanges

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the same Customer, open **Orders → My Orders**, open the recorded order and select **Order Options → Exchange items**. | Original order | The exchange opens for this order. |
| Select **Continue** and inspect the selection. | Original Package and Friday Extra | The Package is selectable as a group. Its two children cannot be selected separately. Friday Extra is listed separately. |
| Select only the Package and select **Continue** with the selection count. | Leave Friday Extra unselected | The summary shows **Exchange credit** of $30.00 for the selected Package. Friday Extra is absent from the selection. |
| Select **Close** before **Start exchange**, then reopen the original order. | Original order reference | The original two Package tickets and Friday Extra remain active. No exchange is in progress. |

**Postconditions:** Keep the original order and record the exact included and untouched ticket identities without saving their barcodes. Stop at the quote. If a standard whole-order dialog opens, record that the required itemized fixture was unavailable and do not start an exchange.

## Proof and sources

**Status:** Local Customer Tester draft with Organizer Tester support. **Not run.** SPT-1287 covers configured Package exchanges, SPT-4043 verifies itemized Package selection, and SPT-4059/4868 cover selected discounted regular ticket values. This case checks the quote for the discounted Package group and an original regular ticket on one invoice. To extend to completed replacement, first confirm that the itemized flow offers the prepared same-Venue replacement Package and that its eligible $30.00 payable amount can be paid by the selected order’s exchange credit. See [[03 Test Cases/Packages/Packages QA Library|Package setup and controls]] and [[03 Test Cases/Financials/Financials QA Library|Package refund and reporting coverage]].

Backend `apps/financials/tests/services/revenue_realization/test_revenue_realization_cross_adds.py:348` demonstrates the parent-scoped flat discount and separate Package child lines. The itemized path validates invoice eligibility in `base_exchange_validation.py:249`, builds credit from selected ticket rows in `credit_generation.py:267`, and validates credit usage against the replacement in `credit_usage_validation.py`. Frontend `OrderOptionsList.web.tsx:377` exposes **Exchange items**. `ExchangeTicketItemSelect.web.tsx:50`, `ExchangeTicketItemSummary.web.tsx:268`, and `useExchangeTicketItemModal.ts:1329` show Package grouping, credit and **Start exchange**. Validate the stated fixture before using the combined flow.
