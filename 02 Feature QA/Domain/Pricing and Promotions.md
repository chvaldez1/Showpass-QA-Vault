---
title: Pricing and Promotions
domain_id: SP-PRICING-PROMOTIONS
tags: [qa/domain]
aliases: [Discounts, Promo codes, Fees and taxes, BOGO, Apply to each]
---

# Pricing and Promotions

## QA checks

Before entering a code or triggering an automatic offer, confirm the configured scope, dates, checkout channel, threshold or usage limit, and any relevant rollout setting. In a mixed cart select a priced eligible line and a comparable excluded line. Confirm the exact per-line discount, subtotal, fees, taxes and payable total. Change one applicable quantity or remove the qualifier. Reopen Review and confirm recalculation and unaffected lines. If purchase is authorized, match the paid amount and saved allocation on the order. For post-sale checks use actual paid values and the operation's configured refund or exchange policy. A total alone cannot prove the eligible unit, child item, fee recipient or rounding was correct.
- For Pay What You Can, check the minimum custom amount independently of the lowest preset and the free option.
- After a fee change, compare both dates and the original invoice.

## Where prices and discounts attach

| Record or rule | Source-backed behavior |
| --- | --- |
| Price and fee configuration | Ticket Type, Product variant, Membership Level and Gift Card denomination have separate pricing and fees. Basket fee lookup can use the price tier and the root Package group's configuration. Product add-ons can have a fee exclusion. Verify customer-facing total and saved financial allocation separately. |
| Discount | The saved discount has a type, amount or percentage, application method, date window, usage limits and permitted checkout channels. The fixed and percentage reduction calculation is capped at the relevant price. Validate the saved rule before using a displayed value as an expectation. |
| Eligibility and channels | Item eligibility uses permission scopes for the Venue, eligible/excluded Ticket Types, Product attributes and Membership Levels. Source distinguishes code-entry errors from system-applied discounts that are removed when disallowed. A supported staff hold-link path can retain a staff discount. Signed-out and signed-in eligibility may differ when the rule requires an identity. |
| Allocation | The basket uses eligible priced item groups. Under the ordinary group eligibility path, a Package parent permission can qualify a purchase and package sub-ticket lines are excluded from applying the same discount again. The purchase path persists discount associations with the invoice, and an invoice can have further financial allocation even if Review shows one combined line. |
| Buy One, Get One (BOGO) | Ticket qualifiers and reward Ticket Types use separate permissions. Configuration requires the reward Ticket Type to belong to the permitted Event and the discount's Venue. Product and Membership rewards are restricted by the inspected model. Activation and automatic/manual stacking are conditional. Verify the offer, threshold, supplied reward, recalculation after removal, and configured channel before choosing the exact expectation. |

## Interactions and evidence

- **Mixed eligible and excluded items — supported when scope admits the combination.** Compare line allocation with a negative control that adds no eligible quantity. Include one line below the quantity boundary and one at it if threshold logic is implicated. A checkout may display a valid code without allocating it to an excluded item. Verify the applied quantities, saved item values and discount usage where accessible.
- **Itemized partial Apply to each — conditional.** The split service supports eligible itemized root ticket groups with a real amount or percentage and more units than discounted units. It separates discounted units from full-price units, assigns permission IDs to each resulting seated group and can represent a non-seated per-ticket guest-info remainder in unit rows. Verify that the union of the accepted seat labels remains exact and that full-price and reduced lines total correctly. Package children, other item types and other application methods need their own proof. [[03 Test Cases/Discounts/itemized-partial-apply-to-each-split-test-cases]]
- **Discounted Package in a mixed order — source-backed and drafted.** The vault's local case uses a parent-only flat discount and a regular full-price control ticket. It verifies the paid Package exchange quote without selecting the unrelated ticket, then exits. Evidence for a completed replacement purchase, refund or admission must be gathered independently. [[03 Test Cases/Exchanges/Discounted Package Exchange Scenario]] · [[02 Feature QA/Domain/Checkout and Payments]]
- **Coverage candidates.** [[03 Test Cases/Discounts/BOGO/00 Start Here|BOGO evidence and cases]] and [[03 Test Cases/Fees/Fees QA Library]] link to scope-specific evidence. The [[00 Start Here/Showpass QA Handbook/Playbooks/02 Fees Taxes and Absorbed Costs|fees walkthrough]] guides independent amount and recipient reconciliation.

## Pay What You Can price boundaries

**Documented.** The guide allows a custom amount of $5 even when the lowest suggested paid amount is higher. The Organizer can also enable a separate free option. Compare $5, a value between zero and $5, and the free choice with that setting on and off. For accepted amounts, compare the selected amount with the basket line. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/29914429557015-Organizer-guide-Pay-What-You-Can-Ticket-Types)

## Recurring dates after a fee change

**Documented.** Coda’s *Updating Fees After Sales* identifies the child Ticket Type as the record to inspect for a recurring date. An Itemized Sales Report can contain different fee amounts for two purchases of the same type. The original invoice and the effective rule for each sale determine whether the difference is correct. The internal *Price Changes* page dates from 2024 and describes a separate internal operation. [[01 Repositories/Showpass QA Source Map#Coda product documentation|Coda – fee changes after sales]]

**Worked example.** Use two occurrences of the same series, each selling a $40 GA ticket. For this fixture only, the sole fee is a buyer-paid flat Organizer fee, with no taxes, discounts or other charges. Date A has an existing sale with a $2 fee, then a verified revision making that fee $3 for new web sales. Date B retains its $2 fee. Record the Organization, child Event and Ticket Type IDs, channel, currency, fee rule and original Date A transaction reference.

| What the agent examines | Expected result for one ticket |
| --- | --- |
| Existing Date A receipt and Invoice Item | Face value $40, Organizer fee $2 and buyer total $42 before and after the revision. |
| Fresh basket for Date A | Select Date A from the buyer’s Event page, add GA and open Review. The basket group belongs to Date A’s child Ticket Type. The new quote is $40 + $3 = $43. |
| Fresh basket for Date B | Open Date B independently and select its GA. The group identifies Date B’s child Ticket Type and Review still shows $42. |
| Completed new Date A sale → Itemized Sales Report | Match the second transaction reference and its $43 Invoice Item to the new receipt. Export the two Date A sales and reconcile $80 face value, $5 in Organizer fees and $85 paid across the two purchases. The Date B basket contributes no sale. [[03 Test Cases/Reports/reports-qase-test-cases#SPT-880: Itemized Sales Report]] |

**Source at `web-app` `ee602aa231cb`.** `TicketType._propagate_to_children` in `apps/tickets/models/event_management/event_ticket_types.py` excludes the child's fee preview and price-lock state from ordinary parent field propagation. In legacy pricing mode it also skips a parent price change for a locked child. `TicketBasket._get_applicable_fees` in `apps/tickets/models/order_management/order_basket.py` resolves the purchase context. Use an existing fixture with known effective values for both dates. This comparison verifies quotes, saved sales and reporting. Dashboard editing permissions and settlement require separate proof. **Execution: Not run.**

## Source evidence

- web-app | apps/financials/models/discount_management/discounts.py | Discount fields, get_discounted_amount and BuyGetDiscountRule
- web-app | apps/tickets/models/discount_management/discount_permissions.py | TicketTypeDiscountPermission.clean and BuyGetQualifierPermission.clean
- web-app | apps/tickets/api/serializers/general.py | _validate_discount_public_and_dates, clean_checkout_discount, _validate_entered_buy_get_stacking and get_discountable_groups
- web-app | apps/tickets/services/financials/discount_usage_limit_validation.py | TicketBasketDiscountLimitValidationService tracks reservations and eligibility limits
- web-app | apps/tickets/services/financials/itemized_partial_apply_to_each_discount.py | _split_group and _is_supported_partial_discount_group
- web-app | apps/tickets/models/order_management/order_basket.py | TicketBasket._get_applicable_fees resolves the applicable price tier or item source and Package root
- web-app | apps/tickets/services/purchase/ticket_basket_purchase_service.py | _apply_discounts_to_invoice persists allocation during save
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/discounts/ui/pages/DiscountsCreatePage.web.tsx | Organizer discount create page
- showpass-frontend | packages/core/src/app-contexts/public/shared/checkout/components/credits/ApplyDiscountForm/ApplyDiscountForm.web.tsx | Buyer discount entry and feedback
- Documented, accessed 2026-12-09. [Buyer promo-code guide](https://help.showpass.com/hc/en-us/articles/360023663514-Ticket-buyer-guide-How-to-apply-a-discount-or-promo-code) · [Organizer discount guide](https://help.showpass.com/hc/en-us/articles/360023832233-Organizer-guide-How-to-create-and-manage-discount-codes)
- Pinned revisions and freshness workflow. [[01 Repositories/Showpass QA Source Map]]
