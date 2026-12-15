---
title: Ticket Upsells Qase suite review
tags: [qa/checkout, qa/test-case, qase]
---

# Ticket Upsells Qase suite review

[SPT-5924](https://app.qase.io/case/SPT-5924) should use any four ticket types with the right relationships. The Customer upgrades in **Review**, pays, checks that a new checkout still works, then spends the remaining two add-ons from the original order. The pasted link selected [SPT-5931](https://app.qase.io/case/SPT-5931), which covers split cart rows.

**Status** · Draft wording for SPT-5924, revision 3. Execution **Not run**. Saved Qase definitions were read on December 14, 2026.

## Proposed wording

### SPT-5924: My Orders - Ticket Upsells - Buy remaining add-ons after a checkout upgrade

**Description:** Verify that a customer who upgrades admission during checkout can purchase the remaining ticket add-ons from the paid order. Each completed add-on purchase reduces what the original order can still buy. A new checkout uses the new admission quantity regardless of what remains on the paid order.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

- Use a published Beta test Event because this case completes payments. Sign in as a regular test buyer with no seller, hold or voucher access to either Extra. Use the approved test payment method. Start with an empty cart and no reserved add-ons. Use desktop Chrome for Desktop and mobile Safari for Mobile.
- The Organizer provides the public Event URL and ID, the four actual ticket type names and base prices, sale status, remaining stock and purchase limits. Use two public, unassigned admission types on that Event. Call them **Standard** and **Premium** in these steps. Premium costs more than Standard. Each admission is on sale, has at least six available, and can be selected at quantity four in one order. Use two paid, published, unassigned **Sellers only** ticket types. Call them **Extra A** and **Extra B**. Keep all four ticket types in the same Organization. Each Extra is on sale, has at least five available, and has an ordinary purchase minimum of one and maximum of at least five.
- In the Organizer Dashboard, open **Events**, select the Event, then open **Promote → Upgrades**. Under **Upgrades**, verify Standard has a replacement path to Premium. Under **Upsells**, verify four saved paths, from each admission type to each Extra, with **Match source quantity** selected on each. The Organizer provides the saved paths with each named source and destination, and the four saved **Match source quantity** values. If the **Upsells** tab or any required saved setting is unavailable, report the setup as **Blocked**.

**Postconditions:**

- Record the original **Order ID**, both follow-up **Order IDs**, and the add-on quantity available when reopening the original order after each payment. Remove any unpaid test selections using the cart controls. Retain the three completed test orders as run evidence.

**Tags:** ticket-upsell, SPW-21066

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| While signed in, open the public Event page and select **Buy Tickets** or **Find Tickets**, as shown. Select four Standard tickets and choose **Checkout**. On **Add-ons**, under **Complete your experience**, add two Extra A and select **Continue** to reach **Review**. | 4 Standard, 2 Extra A | Review shows four Standard and two Extra A. |
| Use the Standard ticket’s **Upgrade** offer to switch to Premium, wait for the change to save, then reload Review. | Upgrade all four tickets. | Review shows four Premium and the same two Extra A. The Standard row is gone. The item subtotal matches four Premium and two Extra A at the configured prices. |
| Record the displayed checkout total and pay once with the approved test payment method. On confirmation, select **View order** and save the original **Order ID** and order details link. | Original paid order | The amount next to **Paid** matches the recorded checkout total. The order issues exactly four Premium and two Extra A. |
| Before selecting add-ons from the paid order, return to the Event page with the same account. Start checkout with two new Standard tickets. On **Add-ons**, choose one of each Extra and wait for both quantities to save. Try increasing each Extra. Check the saved quantities and limits in the cart and **Review**. In Review use **Remove** on the Extras first, then the two Standard tickets. Confirm each removal and reload. | 2 new Standard, 1 Extra A, 1 Extra B. Leave this checkout unpaid. | Both Extras can be selected from zero. The new checkout saves two Extras in total and blocks a third. After removal, the cart is empty. |
| Return to the saved order details link and match the original **Order ID** in **My Orders**. Select **View add-ons** under **Complete your experience**. Select one Extra A and one Extra B, then try increasing both types. Reduce Extra A to zero before continuing. | 1 Extra A + 1 Extra B, then 0 Extra A + 1 Extra B | Both offers are available. A third Extra cannot be added across either offer. After reducing Extra A to zero, one Extra B remains selected. |
| Select **Continue to checkout**. Confirm Review contains only one Extra B, record the checkout total and pay. Select **View order** and record the new **Order ID**. Once it shows the issued ticket, return to the saved original order link and match its **Order ID**. Choose **View add-ons**, select one Extra A, then try adding an Extra B. | 1 Extra B in the first follow-up purchase | The first follow-up order shows **Paid** for the recorded total and contains exactly one issued Extra B. The original order now allows one Extra in total. |
| Select **Continue to checkout**. Confirm Review contains only one Extra A, record the checkout total and pay. Select **View order** and record the new **Order ID**. Once it shows the issued ticket, return to the saved original order link. Match its **Order ID** after it loads. If **View add-ons** appears, open it and wait for the page to finish loading before trying either Extra’s plus button. | 1 Extra A in the second follow-up purchase | The second follow-up order shows **Paid** for the recorded total and contains exactly one issued Extra A. The original order loads with its original six tickets. **View add-ons** is absent, or the loaded add-ons page has neither Extra available. Any Extra card still shown stays at zero with its plus button disabled. Report a blank, loading or failed order or add-ons page as inconclusive. |

## Where the other checks belong

| Saved SPT-5924 assertion | Recommended coverage |
| --- | --- |
| Extra selected before the upgrade remains through payment. The original order has two shared units, then one, then zero as the buyer pays for extras. | Keep in the proposed SPT-5924. Stock, purchase maximums and the same original Order ID distinguish correct counting from incidental limits or the wrong receipt. At zero, check whether another ticket can be bought. The offer card may still display. |
| Upgrade before choosing an Extra, including completing payment. | [SPT-5925](https://app.qase.io/case/SPT-5925) already covers this order of operations through purchase. Its saved steps do not check remaining allowance after payment. The original SPT-5924 lists upgrade-first as a manual variant for that result. |
| Reducing or removing qualifying admission with extras still in the cart. | [SPT-5928](https://app.qase.io/case/SPT-5928) checks the upgraded cart and [SPT-5909](https://app.qase.io/case/SPT-5909) checks source reduction and removal. |
| The same buyer’s new event checkout uses its own allowance while the original paid order still has unused add-ons. | Keep one new checkout in proposed SPT-5924 because the reported failure followed a paid upgrade. [SPT-5910](https://app.qase.io/case/SPT-5910) independently checks isolation with a paid Standard order. For the saved direct Premium control, repeat step 4 with two new Premium selected through **Buy Tickets**. Run the repeat before buying any add-ons from the original order. |
| The new cart accepts two of A, one of each, or two of B, and decreasing a selection works at the cap. | [SPT-5906](https://app.qase.io/case/SPT-5906) asserts all three splits in a normal Standard cart. [SPT-5908](https://app.qase.io/case/SPT-5908) verifies removal and restored capacity in Cart and Review. |
| A direct paid Standard or Premium order also retains the remaining add-ons. | Current backend tests assert both direct variants and the replacement path. SPT-5910 has a direct Standard paid-order check. No equivalent standalone direct Premium paid-order check was identified in suite 1255. If keeping every existing manual variant, retain direct Standard, direct Premium and upgrade-first as separate controls for the paid-order result before replacing the saved SPT-5924 steps. |

## Suite findings

| Child suite | Reviewed | What to change |
| --- | --- | --- |
| Upgrades with upsells | 5 of 5 | Start with SPT-5924. Its four purchase paths are buried in prerequisites and cross two browser views. Give each run one clear starting selection and use the other cases for focused controls. Keep SPT-5926’s invalid upgrade and SPT-5927’s price check. |
| My Orders and checkout | 9 of 9 | Use the exact Order ID and **View add-ons**. SPT-5931’s two split rows are a separate API-assisted regression. Supply a prepared basket and the evidence that it has two saved rows, or run the existing frontend assertion. |
| Packages and booking extras | 5 of 5 | Keep the actual day or location relationships. SPT-5941 mixes customer actions with “moving or forging” a location. Give the customer exact visible choices and keep request enforcement in its own check. |
| Configuration and enforcement | 16 of 16 | SPT-5943 should use the Dashboard label **Match source quantity**. SPT-5948 and SPT-5952 depend on state changes outside the buyer’s session. SPT-5950 and SPT-5955 need prepared API or engineering concurrency runs with separate proof of the resulting reservations. |
| Quantity limits | 18 of 18 | Several cases contradict their boilerplate. SPT-5920 requires one ticket left in stock after asking for ample stock. SPT-5921 turns the cap off after asking to turn it on. SPT-5922 uses a Public extra after asking for Sellers only. Give each case its actual configuration and keep the distinct checks. |

The Qase API reported zero direct cases and five child suites. We reviewed all 53 child cases and their 129 saved steps. All 53 mention desktop Chrome and mobile Safari, even the API and concurrency cases. None has saved Qase parameters. The full SPT project search covered 2,530 case definitions and found related replacement-path configuration in [SPT-4294](https://app.qase.io/case/SPT-4294). Execution for this review is **Not run**.

## Evidence and review

- [SPW-21328](https://showpass.atlassian.net/browse/SPW-21328) records the missing paid-order add-ons and the older expectation of four pooled units. [SPW-21335](https://showpass.atlassian.net/browse/SPW-21335) scopes new checkout to the tickets selected there and sends the buyer to My Orders for unused paid-order add-ons. The correct comparison is two remaining on the paid order and two in a separate checkout with two new qualifying tickets.
- Backend `81dbf90e5ea0` verifies the paid replacement, direct admission controls, exact issued items, shared allowance and independent fresh checkout. [Paid admission regression](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L547>) · [Basket lifecycle](<../../../web-app/docs/systems/ticket_basket_lifecycle.md#L133>)
- Frontend `f43c49d0eab2` verifies the Organizer’s **Upsells** tab and **Match source quantity**, checkout’s **Upgrade** offer, and **View add-ons** in the selected order. The earlier Beta Event build did not verify a usable Upsells configuration. [Earlier Beta setup evidence](<../Events/Pulse Room EDM Night - Beta Draft.md>)
- The Customer Tester owns the buyer steps. The Organizer supplies the saved rules and the public Event page. Actual Event name, ticket type labels and Order IDs belong in run evidence. The related checkout wizard draft covers a one-extra selection cap without payment or My Orders. [Checkout Add-ons TC-12](<Checkout Add-ons Test Cases.md#TC-12>)
- The local Qase parser read all seven steps, both WebPublic views and the saved tags. Qase Police’s final change made a failed page load inconclusive rather than evidence of exhausted allowance. The QA Lead marked revision 3 **Ready to use as a draft**. The direct Premium and upgrade-first paid-order controls still need a home before replacing the saved Qase case.
