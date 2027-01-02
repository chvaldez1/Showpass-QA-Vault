---
title: Customer Accounts QA Library
tags:
  - qa/test-cases
---

# Customer Accounts QA Library

Sign-in, guest ownership claims and My Orders determine who can access a previously purchased order. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Prepare two controlled accounts and an isolated order. Match order references in both sessions so a previously owned order cannot make the check pass. Use the claim, transfer or sign-in case that matches the actual entry.

## Connected features

- [[03 Test Cases/Authentication/login-test]]
- [[03 Test Cases/Ticket Claims/Ticket Claims QA Library]]
- [[03 Test Cases/Orders/customer-email-language-test-cases]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-2558](https://app.qase.io/case/SPT-2558) · Core - Authentication - Orders - Verify error when claiming guest purchase with different email
- [SPT-4966](https://app.qase.io/case/SPT-4966) · Core - Authentication - Orders - Verify claim links preserve login and claim context
- [SPT-2946](https://app.qase.io/case/SPT-2946) · Core - Checkout - Guest checkout - Claim or connect purchased basket to account

## Shipping address corrections

The Help Centre directs buyers to correct the address on the order they purchased or connected to their account. The following Customer Tester drafts cover a saved correction, a venue's delivery area and the point where fulfillment locks the order. **Execution for all three cases is Not run.** Qase coverage is unknown pending a saved-case comparison. [Buyer guide to updating a shipping address](https://help.showpass.com/hc/en-us/articles/25027152745751)

### Correct the shipping address on one of two orders

**Title:** Correct the shipping address on one of two orders

**Description:** A Customer can correct the delivery unit on one unfulfilled order without redirecting another order at the same address.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:** Use a signed-in Beta Customer with two separate sale orders at the same venue, each containing a paid, redeemable shippable ticket. Use orders reserved for testing without dispatch, with the same complete shipping address in a country and province the venue serves. Neither ticket has been transferred or listed for resale. Have the Organizer open each order in **Operations → Transactions → order actions → Fulfillment**, confirm zero items fulfilled and supply both transaction references. Call them A and B. The Customer's Beta session must support shipping address editing. Opening B's form in the first step confirms availability.

**Postconditions:** Close B's form with **Cancel**. Open A's **Order options → Update shipping address**, restore the recorded Address line 2 and choose **Update**. Reload **My Orders** and reopen A's form to confirm the original unit. On both visits, choose **Enter address manually** if the fields are collapsed.

**Tags:** public, my-orders, post-purchase

| Step Action | Data | Expected Result |
| --- | --- | --- |
| From the Beta Showpass homepage, open the account menu, choose **Orders**, find B by reference and expand **Order options**. Choose **Update shipping address**. If the fields are collapsed, choose **Enter address manually**. | Order B | The form opens. Record B's two address lines, city, province or state, country and postal code. |
| Choose **Cancel**, open A's **Order options → Update shipping address** and choose **Enter address manually** if the fields are collapsed. Record the same fields for A. | Order A | A's original address matches B's recorded address. |
| Change **Address line 2** only and choose **Update**. | Enter `Unit 204`, or `Unit 205` if A already uses Unit 204. | The form closes and the page confirms the shipping address was updated. |
| Reload **My Orders** and reopen A's shipping address form from **Order options**. Choose **Enter address manually** if the fields are collapsed. | Order A | Address line 2 contains the new unit. The other address fields match the recorded values. |
| Choose **Cancel**. Open the shipping address form on B. Choose **Enter address manually** if the fields are collapsed, then inspect the address. | Order B | Both address lines and all other address fields on B still match B's own recorded address. |

### Limit a shipping correction to countries served by the venue

**Title:** Limit a shipping correction to countries served by the venue

**Description:** The manual country selector for an existing order offers the venue's allowed destination. A Customer who cancels an edit keeps the original delivery address.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:** Use a signed-in Beta Customer with a paid sale order containing one redeemable, unfulfilled shippable ticket with no transfer or resale in progress. Have the Organizer verify **Canada** is the only saved value under **Organization → Organization settings → Shipping & fulfillment → Allowed shipping countries**, confirm the order has a saved Canadian delivery address in an allowed province, and provide the transaction reference. The Customer's Beta session must support shipping address editing. Opening the eligible order's address form confirms availability.

**Postconditions:** Retain the original address.

**Tags:** public, my-orders

| Step Action | Data | Expected Result |
| --- | --- | --- |
| From the Beta Showpass homepage, open the account menu, choose **Orders**, locate the transaction and expand **Order options**. Choose **Update shipping address**, then **Enter address manually** if the individual fields are collapsed. | The supplied order reference | The address form shows the saved Canadian address. Record Address line 2 and the selected country. |
| Open the **Country** selector and inspect its full list of choices. | Canada-only venue | Canada is the only selectable country. |
| Leave Canada selected, change **Address line 2** and choose **Cancel**. | Enter `Suite 901`, or `Suite 902` if the saved value is Suite 901. | The form closes. |
| Reload **My Orders** and reopen **Update shipping address** for the same order. Choose **Enter address manually** if the fields are collapsed. | The supplied order reference | The country is Canada and Address line 2 still shows the original value. |

### Hide the shipping address action once fulfillment starts

**Title:** Hide the shipping address action once fulfillment starts

**Description:** A Customer can identify an editable unfulfilled order while a partially fulfilled order no longer offers the shipping correction.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:** Use one signed-in Beta Customer and two paid sale orders from the same venue. Each has a delivery address and two redeemable shippable tickets of the same type, with no transfers, resales or refunds in progress. Have the Organizer open **Operations → Transactions**, locate each order and open **order actions → Fulfillment**. Record both transaction references and the status of each ticket. Select A with zero fulfilled and B with exactly one fulfilled. Use existing records so no shipment is initiated. The Customer's Beta session must support shipping address editing. Use A to confirm availability before checking B.

**Postconditions:** Both orders retain their original addresses and fulfillment states.

**Tags:** public, my-orders, post-purchase

| Step Action | Data | Expected Result |
| --- | --- | --- |
| From the Beta Showpass homepage, open the account menu and choose **Orders**. Locate A by reference and expand **Order options**. | A, zero of two fulfilled | **Update shipping address** is available. |
| Open **Update shipping address** and then choose **Cancel**. | Order A | A's address form opens and closes. |
| Locate B by its transaction reference. Expand **Order options**, wait for the action list to finish loading and inspect the available actions. | B, one of two fulfilled | B does not offer **Update shipping address**, even though its second item still awaits fulfillment. |

#### Source and review record

The separate [[03 Test Cases/Ticketing/SPW-19386-hardcopy-ticket-order-page-test-cases|hardcopy order cases]] cover an Organizer ordering printed stock. The three drafts above exercise a Customer's existing order.

- Backend checkout `ee602aa231cb` · `apps/financials/api/user_based/viewsets/invoices.py`, `update_shipping_address` selects the signed-in owner's invoice by transaction ID. `apps/financials/services/invoice/update_shipping_address.py`, `UpdateInvoiceShippingAddressService.update` checks fulfillment and destination, creates a new address, and updates the selected invoice and its purchased baskets.
- Frontend checkout `19ae62e87b5b` · under `packages/core/src/app-contexts/user/features/account/features/my-orders/`, `ui/components/OrderOptionsList.web.tsx` and `utils/order-actions/order-action-availability.ts` gate the action by feature availability, order, item and fulfillment state. `ui/modals/shipping-address/MyOrdersUpdateShippingAddressModalSelection.web.tsx` loads the saved address and passes the venue's shipping restrictions to the address form. `packages/core/src/shared/components/application/form/search-address/SearchAddressForm/useSearchAddressForm.ts` filters the manual country list.
- Review revision 3 · The Backend and Frontend Masters reviewed revision 1. Their findings added a saved baseline for each order, the eligible item and session prerequisites, an explicit check of the entire country list, and the Organizer routes for verifying country restrictions and item fulfillment. Qase Police reviewed revision 2. Cases 1 and 2 now explain how to expose the individual address fields after reopening the form, and case 2 specifies the saved Canadian address. Case 3's submitted fields are unchanged. The Release Engineer mapped the revised steps to order isolation, country selection and saved cancellation, and the partial-fulfillment control. Qase Police passed all three cases on revision 3. Independent QA Lead decision on the same revision: **Ready to use**. The Beta rollout, order fixtures and current Qase definitions have not been verified.
