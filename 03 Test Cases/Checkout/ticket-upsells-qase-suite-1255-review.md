---
title: Ticket Upsells Qase suite review
tags: [qa/checkout, qa/test-case, qase]
---

# Ticket Upsells Qase suite review

[SPT-5924](https://app.qase.io/case/SPT-5924) uses any four ticket types with the right relationships. The four original purchase paths share one set of checks for a fresh checkout and for the two remaining add-ons on the original receipt. The pasted link selected [SPT-5931](https://app.qase.io/case/SPT-5931), which covers split cart rows.

**Status** · Published and verified in Qase. The batch updated 49 case definitions and added four `[delete]` title prefixes. The December 17 readability revision for SPT-5924 is also published and verified. Execution **Not run**.

[Case decisions and fixture setup](#keep-merge-or-rewrite-the-rest-of-suite-1255) · [Full case drafts](#full-case-drafts) · [Qase publication](#qase-publication)

## Worked example · SPT-5924

**December 17 readability revision · Published.** Qase readback matched the approved rewrite. Run each of the four purchase paths on both views. Execution is **Not run**.

### SPT-5924: Core - Ticket Upsells - Keep add-on limits separate for each cart and order

**Description:** Buy four admissions with two ticket add-ons. A new cart with two admissions can buy two add-ons. The original order also has two add-ons left, and that number goes from **2 → 1 → 0** as the customer buys them in two separate orders.

Run each **PurchasePath** in desktop Chrome and mobile Safari on the public website (eight runs).

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| PurchasePath | Choose at the Event | Before paying | Admissions expected on the order |
| --- | --- | --- | --- |
| AddOnsFirst | 4 Standard | Add 2 Soundcheck in **Add-ons**, select **Continue**, then select **Upgrade** in **Review**. | 4 Premium |
| UpgradeFirst | 4 Standard | Continue to **Review** with no add-ons and select **Upgrade**. Return to **Add-ons**, add 2 Soundcheck, then select **Continue**. | 4 Premium |
| DirectStandard | 4 Standard | Add 2 Soundcheck in **Add-ons**, then select **Continue** to **Review**. | 4 Standard |
| DirectPremium | 4 Premium | Add 2 Soundcheck in **Add-ons**, then select **Continue** to **Review**. | 4 Premium |

**Return to Add-ons.** Select **Add-ons** in the desktop checkout progress bar or the left arrow at the top of mobile checkout.

**Open the cart.** Go to the public Event in the same browser window and select the cart icon. To get back to **Review**, select **Checkout** and then **Continue** from **Add-ons**.

**Preconditions:**

**Customer and payment**

* Sign in to Showpass Beta as a regular test customer with an empty cart, no held add-ons, and no prior orders containing these tickets. Use a fresh customer for each run.
* Use an approved Beta test payment method. The customer has no seller, hold or voucher access to the add-ons.

**Event and tickets**

* Use one published Beta Event. In the Organizer Dashboard, open **Manage → Tickets** for that Event. Use four on-sale ticket types on that Event. Match each saved ticket name to one row below. Soundcheck and Pit are example names for the two add-ons.

| Name used in this case | Ticket type | Stock before each run | Online purchase limits |
| --- | --- | ---: | --- |
| Standard | **Public** admission with no assigned seat | At least 6 | Can select 4 |
| Premium | **Public** admission with no assigned seat, priced above Standard | At least 6 | Can select 4 |
| Soundcheck | Paid **Sellers only** add-on with no assigned seat | At least 5 | Minimum 1, maximum at least 5 |
| Pit | Paid **Sellers only** add-on with no assigned seat | At least 5 | Minimum 1, maximum at least 5 |

* If the Event has an overall inventory limit, verify at least 11 spots are available before each run. This leaves room for the six tickets in the original order, two new admissions and an attempted third add-on.
* In **Promote → Upgrades**, open **Upgrades** and verify **Standard → Premium**. Open **Upsells** and verify that Standard and Premium each point to both add-ons. Reopen all four paths and check that **Match source quantity** is on.
* Have the Organizer provide the public Event link and ID, the four ticket names and base prices, their sale status, stock and limits, and the saved upgrade and upsell paths with their checkbox settings. Mark setup **Blocked** if a required setting or the **Upsells** tab is unavailable.

**Postconditions:**

* Keep the three completed orders. Record the original **Order ID** and link, the two add-on order IDs, and the original order’s remaining add-ons before and after each add-on purchase.
* Remove any unpaid add-ons before removing their admissions. Reload checkout and confirm the cart is empty.

**Tags:** ticket-upsell, SPW-21066

**Parameters:**
PurchasePath: AddOnsFirst, UpgradeFirst, DirectStandard, DirectPremium

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the public Event. Select **Buy Tickets** or **Find Tickets**, choose the admissions in the **PurchasePath** table, and select **Checkout**. Follow the row to **Review**. | Selected PurchasePath | **Review** shows four admissions of the type in the last column and two Soundcheck. On the upgrade paths, all four admissions are Premium. |
| Reload **Review**. Check the ticket rows and compare the item subtotal to the saved base prices. Record the total including fees and taxes. | 4 × expected admission price + 2 × Soundcheck price, before fees and taxes | The same six tickets appear after reload and the item subtotal matches. |
| Pay once. Select **View order** and save its **Order ID** and details link. Use this ID whenever the steps say “original order.” | Approved Beta test payment | The original order shows **Paid** for the recorded total and contains the same four issued admissions and two issued Soundcheck. |
| Before opening the original order’s add-ons, start a new checkout with two Standard as the same customer. In **Add-ons**, set each pair in **Data** from zero. For each pair, check the saved quantities in **Cart** and **Review**. Try adding a third add-on on each screen that lets you change the quantity. | Soundcheck + Pit pairs are **2 + 0**, **1 + 1**, **0 + 2**. | Both add-ons can be added from zero. **Add-ons** shows the chosen quantities on the two offer cards. **Cart** and **Review** list the two new admissions and the selected add-on quantities. A third add-on is blocked. If Cart or Review has no quantity control, record the increase check there as **Inconclusive**. |
| In the Event’s cart, remove the add-ons first, then the admissions. Reload checkout. Repeat the three pairs and the same screen checks with two Premium selected directly. Clear the second cart in the same order and reload. | 2 Premium and the same three add-on pairs | The Premium cart also allows exactly two add-ons. Each cart is empty after cleanup. |
| Open the original **Order ID** in **My Orders**. Under **Complete your experience**, select **View add-ons** and reload the page. Add one Soundcheck and one Pit, then try the plus button on each. | 1 Soundcheck + 1 Pit | Both add-ons can be selected after reload. The original order allows two in total and blocks a third of either type. |
| Reduce Soundcheck to zero. Select **Continue to checkout** and confirm **Review** shows only one Pit. Record the total, pay, select **View order**, and record the new **Order ID**. | 1 Pit | When Soundcheck is removed, one Pit stays selected. The new **Order ID** differs from the original. The order shows **Paid** for the recorded total and contains only one issued Pit. |
| After the Pit ticket is issued, reopen the original **Order ID**. Select **View add-ons**, add one Soundcheck, then try adding one Pit. | 1 Soundcheck, then try 1 Pit | The original order now allows one add-on. Soundcheck can be selected and the extra Pit is blocked. |
| Select **Continue to checkout**. Confirm **Review** shows only one Soundcheck. Record the total, pay, select **View order**, and record the new **Order ID**. | 1 Soundcheck | The order has a third **Order ID**, shows **Paid** for the recorded total, and contains only one issued Soundcheck. |
| Reopen the original **Order ID** and wait for the order to load. If **View add-ons** is visible, open it, wait for it to load and check the plus buttons. | Original order after both add-on purchases | The original order still contains four admissions and the two originally purchased Soundcheck tickets. Neither Soundcheck nor Pit can be added. **View add-ons** can be absent. If either offer is visible, its plus button is disabled at zero. A blank, loading or failed page is inconclusive. |
| Use a fresh browser profile, or close all private windows before opening a new private session. Sign in as the same customer and verify the Event’s cart is empty before opening **My Orders**. Reopen the original **Order ID** and repeat the zero-add-on check. | Same original order, empty cart | Neither Soundcheck nor Pit can be added after the page loads. Mark this check **Inconclusive** if a fresh empty cart cannot be established or either page fails to load. |

**Music Festival Day 1 setup.** General Admission is Standard, VIP Soundcheck is Premium, Soundcheck Add-on is Soundcheck, and Pit Access Add-on (QA) is Pit. The Dashboard readback showed a Soundcheck maximum of four. The full case requires at least five, so confirm the required setting and test payment readiness before running this case. [Saved fixture and checkout handoff](<../Events/Afterglow Pop Festival - Beta Automation Fixture.md#Ticket Upsells fixture handoff for both days>)


**Qase publication readback.** With user approval, updated the title, description, preconditions, postconditions and steps on [SPT-5924](https://app.qase.io/case/SPT-5924). The saved case has **11 steps** in suite `1250`, tags `ticket-upsell` and `SPW-21066`, and one Single parameter, `PurchasePath`, with `AddOnsFirst`, `UpgradeFirst`, `DirectStandard`, and `DirectPremium`. Readback matched both WebPublic views in the description and all five approved fields.

**Review.** The independent QA Lead marked revision 3 **Ready to use** after Backend and Frontend reviewed the cap and visible controls, and Qase Police checked the standalone instructions. Steps 1–3 prove the original purchase. Steps 4–5 preserve both independent cart comparisons and every two-add-on split. Steps 6–11 preserve the same order’s two paid follow-ups and fresh-session zero check. Execution is **Not run**.

## Where the other checks belong

| Saved SPT-5924 assertion | Recommended coverage |
| --- | --- |
| Extra selected before the upgrade remains through payment. The original order has two shared units, then one, then zero as the buyer pays for extras. | Keep in the proposed SPT-5924. Stock, purchase maximums and the same original Order ID distinguish correct counting from incidental limits or the wrong receipt. At zero, check whether another ticket can be bought. The offer card may still display. |
| Upgrade before choosing an Extra, including completing payment. | SPT-5924’s **UpgradeFirst** runs the whole paid-order sequence. [SPT-5925](https://app.qase.io/case/SPT-5925) keeps the focused check for an Extra that first appears after upgrade. |
| Reducing or removing qualifying admission with extras still in the cart. | [SPT-5928](https://app.qase.io/case/SPT-5928) checks the upgraded cart and [SPT-5909](https://app.qase.io/case/SPT-5909) checks source reduction and removal. |
| The same buyer’s new checkout has its own allowance while the original paid order still has two unused add-ons. | For every SPT-5924 PurchasePath, test new carts using two directly selected Standard and then two Premium admissions before selecting anything from the original order. Check both controls from zero, the three valid splits, and a blocked third unit in Cart and Review. |
| A direct paid Standard or Premium order also retains the remaining add-ons. | SPT-5924’s **DirectStandard** and **DirectPremium** both run through **2 → 1 → 0** on the original receipt. SPT-5910 retains its independent new-cart and direct-paid-order comparisons. |

## Suite findings

| Child suite | Reviewed | What to change |
| --- | --- | --- |
| Upgrades with upsells | 5 of 5 | Start with SPT-5924. Its four purchase paths are buried in prerequisites and cross two browser views. Give each run one clear starting selection and use the other cases for focused controls. Keep SPT-5926’s invalid upgrade and SPT-5927’s price check. |
| My Orders and checkout | 9 of 9 | Use the exact Order ID and **View add-ons**. SPT-5931’s two split rows are a separate API-assisted regression. Supply a prepared basket and the evidence that it has two saved rows, or run the existing frontend assertion. |
| Packages and booking extras | 5 of 5 | Keep the actual day or location relationships. SPT-5941 mixes customer actions with “moving or forging” a location. Give the customer exact visible choices and keep request enforcement in its own check. |
| Configuration and enforcement | 16 of 16 | SPT-5943 should use the Dashboard label **Match source quantity**. SPT-5948 and SPT-5952 depend on state changes outside the buyer’s session. SPT-5950 and SPT-5955 need prepared API or engineering concurrency runs with separate proof of the resulting reservations. |
| Quantity limits | 18 of 18 | Several cases contradict their boilerplate. SPT-5920 requires one ticket left in stock after asking for ample stock. SPT-5921 turns the cap off after asking to turn it on. SPT-5922 uses a Public extra after asking for Sellers only. Give each case its actual configuration and keep the distinct checks. |

The Qase API reported zero direct cases and five child suites. We reviewed all 53 child cases and their 129 saved steps. All 53 mention desktop Chrome and mobile Safari, even the API and concurrency cases. None has saved Qase parameters. The full SPT project search covered 2,530 case definitions and found related replacement-path configuration in [SPT-4294](https://app.qase.io/case/SPT-4294). Execution for this review is **Not run**.

## Keep, merge, or rewrite the rest of suite 1255

**Proposal revision 2** covers the 52 cases alongside SPT-5924. **Keep 15** as distinct checks with the reusable setup below. **Rewrite 33** to correct or clarify their execution. **Merge 4** into three named destinations. That leaves 49 proposed case definitions including SPT-5924. The four older paid purchase paths in SPT-5924 are accounted for below. Execution is **Not run**.

### What to prepare

| Setup | What the tester needs |
| --- | --- |
| **Ordinary ticket Event** | One published, on-sale Beta test Event in an assigned Organization. In **Events → Event → Manage → Tickets**, prepare public, unassigned **Standard** and **Premium** admission types and two paid **Sellers only** ticket types called **Extra A** and **Extra B** in this plan. Use a minimum of one, maximum of at least ten and enough stock for the planned purchases plus the largest cart. A starting stock of 30 per type works for the basic checks when no one else uses the Event. Use clearly different ticket prices in the same currency, for example 10 Standard, 20 Premium, 25 per Extra. Record exact names, Event and ticket type IDs, currency, prices, remaining stock, sale windows and purchase limits. |
| **Saved paths** | In **Events → Event → Promote → Upgrades**, verify one Standard → Premium replacement under **Upgrades**. Under **Upsells**, verify each of Standard and Premium leads to both Extras with **Match source quantity** checked. Save and reopen the approved test paths only when setup is authorized. Verify **Upsells** is available in the assigned Organization. A missing tab leaves dependent cases blocked until the environment and saved configuration are confirmed. Use regular test buyers without seller, voucher or hold privileges. |
| **Different ticket-rule cases** | Use separate test copies for an upgrade with an ineligible Premium, a public Extra, a qualification-only path, a stock-limited Extra, and an ordinary maximum of two. Prepare the exact named difference in the case row. This keeps earlier order and reservation behavior tied to its original configuration. SPT-5926 needs a Premium with no path to Extra A. That is different from the main Event's four paths. |
| **Paid-order cases** | In approved test-mode public checkout, create the exact paid orders in the case row. Record each **Order ID**, buyer, approved payment method, total, and issued item quantities. **View order** after checkout verifies the receipt. For later purchases use **My Orders → the recorded order → Complete your experience → View add-ons**. An unused paid allowance and a quantity held by an unpaid cart are different starting states. Give each test that consumes, refunds or transfers units its own receipts. |
| **Two-day Preset Package** | Prepare one public selling pass and one individually issued, independently selectable child for each of two distinct Event dates. From the selling Event, verify **Promote → Packages → Edit → Included tickets** contains one Day 1 and one Day 2 ticket. Give each child its own **Sellers only** Extra on its matching day. No parent path or other ticket should qualify for those Extras. If a child-specific transfer, refund or void is required, verify the exact child can be selected on its own through the authorized flow. |
| **Two-location booking** | Prepare two differently named locations on a compatible Event. Record the purchased booking/source for each location, its native included ticket quantity, physical capacity, Extra inventory, Event headroom and current reservations. Use an eligible location-linked **qualification-only** path with **Match source quantity** off. For example, use four physical places at each location. Arrange two occupied places at A and three at B as verified by the Organizer or engineering fixture, giving two and one open places respectively when no tighter limit applies. Use separate receipts for booking refunds. |
| **Additional sessions and roles** | Use a second controlled Customer account for transfer and buyer isolation. Use a second test Organization or a receipt from another order for cart incompatibility. A Box Office employee needs **Use Box Office**, permission to sell the exact restricted ticket and the approved tender. An authorized Transactions employee needs the specific item Refund or paid Void permission. Capture which exact item and order changed before handing the check back to the Customer Tester. |
| **Engineering states** | Use an approved local test environment for distinct same-account carts, deliberate request/response timing, held jobs, provider-attempt history, callback replay or transaction locks. The engineering owner supplies a named existing test or controlled fixture, the exact record or test IDs, reset point, and the result it can prove. Web screenshots alone cannot establish these states. Case rows identify the necessary evidence and leave unsupported variants blocked. |

**Reuse.** The existing Music Festival Day 1 Beta note verified a GA → VIP upgrade and one GA → Soundcheck path. It does not establish a second sibling Extra, a Premium → Extra path or current stock and test-payment readiness. Use it as a candidate for a one-extra check only after verifying that case's requirements. The saved Pulse Room package is a single-event preset example. The two-date behavior needs its own verified setup. [Music Festival Day 1](<../Events/Afterglow Pop Festival - Beta Automation Fixture.md>) · [Pulse Room package example](<../Events/Pulse Room EDM Night - Beta Draft.md>)

### Start and evidence by role

- **Customer, public Event checkout.** Use the assigned Event's **Buy Tickets** or **Find Tickets**, select admission and choose **Checkout**. In **Add-ons → Complete your experience**, select the named ticket Extras. **Continue** opens **Review**. Check any relevant cart quantities again after saving. Remove unpaid Extras before their source tickets and confirm an empty cart after reload. If an old order-linked cart must be detached for the proof, start the ordinary checkout before adding anything from **My Orders**, or use a verified clean session or engineering fixture.
- **Customer, My Orders.** Save the original details link and **Order ID** after **View order**. Match it on each revisit. Use **View add-ons** for that receipt. At the cap, try increasing the named ticket Extras. A missing offer after a successful load or a disabled increase can establish zero. A blank, loading or error screen is inconclusive. For an add-on purchase use **Continue to checkout**, record the total before paying, then verify a distinct **Paid** receipt with only the new Extras and the expected amount.
- **Organizer or Venue Employee.** Reopen saved paths under **Promote → Upgrades** or package children under **Promote → Packages**. For ticket adjustments, start at **Transactions**, open the exact test order and item and use the supported **Refund** or **Void** action only if it can act on that item. Verify the resulting item and stock state after the operation completes. Where the authorized UI cannot isolate the item or adjustment type, use prepared evidence from the test owner or leave that variant **Blocked**. For transfers, start from **Order Options → Transfer to a friend** and have the assigned recipient accept only the named item. [Refund and Void walkthrough](<../../00 Start Here/Showpass QA Handbook/Playbooks/08 Refunds Voids and Exchanges.md>) · [Transfer walkthrough](<../../00 Start Here/Showpass QA Handbook/Playbooks/15 Delivery Check-In Transfers and Resale.md>)
- Keep Desktop and Mobile WebPublic coverage for buyer-facing controls where the saved case called for it. Use Dashboard Desktop for Organizer-only work. Exercise races, injected failures and server-only guards in the approved engineering runner using existing regressions. A normal second browser run cannot substitute for a demonstrably controlled state.

### Upgrade paths · suite 1250

| Qase ID | Decision and proposed check | Setup and evidence |
| --- | --- | --- |
| **5924** | **Revised draft** · Keep paid-order add-ons and new checkout limits separate. | Run all four purchase paths, both same-buyer fresh carts with each permitted two-Extra split, and the original receipt’s **2 → 1 → 0** through two distinct follow-up payments. |
| 5925 | **Rewrite** · Upgrade first, then buy an Extra that only Premium qualifies for. | Standard → Premium and Premium → Extra B only. Give Standard one optional Product offer so **Add-ons** is reachable before and after the upgrade. Leave the Product unselected, verify Extra B is initially absent, continue to **Review** and upgrade four tickets. Return to **Add-ons**, choose two Extra B, and pay. Match a paid receipt with four Premium and two Extra B. Reopen **View add-ons** and prove two more are selectable. Repeat on the main Event for the saved two-sibling control and try a third across the pair. |
| 5926 | **Keep** · A replacement that does not qualify leaves the saved cart intact. | On the ineligible-Premium copy, start with one Standard + one Extra A. Try **Upgrade**, reload, and verify Standard and Extra A still exist and Premium has no new reservation. Check saved reservation readback for stock. Remove Extra A, then prove the same upgrade succeeds. Stop before payment. |
| 5927 | **Keep** · The customer pays the replacement price and the full Extra price. | Both admissions qualify for Extra A. Use one Standard priced 10, Premium 20, and Extra A 25 or record three independently saved prices. Upgrade with Extra A already selected. Review must show Premium at 20, Extra A at 25, no Standard and a 45 item subtotal before separately itemized fees/taxes. Record the checkout total and confirm one paid Premium and one Extra A. |
| 5928 | **Merge → 5909** · Add the **after an upgrade** source-edit run. | Start with two Standard and two Extras in the same cart. Upgrade both to Premium, verify the previous two Extras persist and Standard is gone, and prove a third Extra is blocked. Then apply 5909's source reduction/removal checks using Premium. This preserves the exact saved allowance after replacement. |

### My Orders and checkout · suite 1251

| Qase ID | Decision and proposed check | Setup and evidence |
| --- | --- | --- |
| 5929 | **Rewrite** · The selected order keeps its own cap through empty-cart saves and payment. | Same buyer owns paid order A with four Premium upgraded from Standard and two Extra A, and paid order B with three Standard. Verify A's cap of two through **View add-ons** in two starting states: no active cart and an already saved, empty same-Organization cart. Require separate prepared cart evidence for the second state. On the linked cart reserve one of each, try a third, remove one, increase the other, then save removal of all Extras, reload and re-add. Pay for two, and reopen A at zero and B at three. The paid follow-up contains two Extras only. Apply 5930's unpaid reload/removal check within this journey. |
| 5930 | **Merge → 5929** · Distinguish zero remaining after a reservation from zero after payment. | While two unpaid Extras occupy A's entire cap, reload the add-ons, cart and Review. Neither quantity can increase. Remove one and prove exactly one is selectable again. After payment, A stays at zero on reload and in a new/empty add-on cart. A failed load does not prove zero. |
| 5931 | **Rewrite** · Two saved rows for the same Extra share one maximum. | Engineering supplies two editable, separately saved Extra A rows, one each, with cap two and evidence of both row IDs. In Cart and Review verify the combined quantity cannot increase. Remove one row, then prove the other can reach two. Use the existing frontend assertion for generated package children, or include a separate non-editable child control in the prepared cart. Without two editable rows, the browser version is **Blocked**. |
| 5932 | **Keep** · An order add-on leaves a compatible cart intact. | Paid one-Standard order with one unused unit. Already have one unrelated public ticket or Product in a same-Organization cart. From **View add-ons**, select Extra A and continue. Verify both rows and the original cart reference. Remove only Extra A and confirm the first row persists after reload. |
| 5933 | **Rewrite** · An incompatible cart stays intact. | Use a cart in another Organization, then a cart already bound to another paid order. Record its rows and reservation reference first. Open the intended qualifying order. Extra controls are disabled when the incompatibility is known. If a stale view allows a selection and the save detects the conflict, verify the notice tells the buyer to complete or empty the current basket. Reopen the original cart. Its rows, reservation and source association remain intact. A same-Organization unlinked cart is the compatible comparison in 5932. |
| 5934 | **Rewrite** · Loading or a failed save prevents checkout until the selection is saved. | Use a paid order with two unused units and a same-Organization cart containing one known compatible public ticket. Engineering supplies a delayed order/cart read, one failing quantity save that can be restored, and a paid order with no eligible ticket Extra or Product. Verify loading state and no new selection while cart data is pending. On failure verify the inline or toast error, the original public line survives and the unsaved Extra cannot continue. Restore the save, select the same Extra and verify both lines survive. A successfully loaded no-offer order has no add-ons CTA or its valid Add-ons page shows **No add-ons are available for this order**. |
| 5935 | **Rewrite** · A stale response cannot replace the last saved quantity. | Paid order with two unused units. Engineering supplies controlled response order for two supported edits to the same selection, for example one then two. Require evidence of the pending and final saved states, not a page refresh alone. Where the UI serializes edits, verify checkout waits and the final supported edit wins in the existing hook test. After release and reload, the saved quantity is two and the combined cap still holds. |
| 5936 | **Keep** · A linked checkout keeps the selection without offering the historical ticket upsell again. | Paid order with unused allowance. Run with one selected ticket Extra and, on a separately eligible order, one order-linked Product. From **View add-ons → Continue to checkout**, verify the selected item persists through **Review**, the historical ticket offers do not repeat, and the original admission lines do not appear. Complete the approved follow-up payment in each run and match the distinct receipt with only the new selection and the recorded total. |
| 5937 | **Rewrite** · Switching buyers clears the previous buyer's order offers. | Two synthetic accounts in the same browser. A has a qualifying paid order, B has no such order. Open A's offers, then sign out and sign in as B. Inspect B's own **My Orders**. No offer or order data from A appears. Use the existing frontend cache and authorized server access regressions for the separate ownership denial and no-new-reservation assertion. |

### Packages and booking extras · suite 1252

| Qase ID | Decision and proposed check | Setup and evidence |
| --- | --- | --- |
| 5938 | **Keep** · Each issued package child qualifies its own day. | Two-day Preset Package with one child per date and separate paths to each matching Extra. Select one pass. Compare Event/date and quantity for both offers at checkout and on the paid receipt's **View add-ons**. To prove scan settings do not multiply allowance, use a child allowed more than one scan and a supported **Match source quantity** path. One issued child must still qualify one Extra. |
| 5939 | **Rewrite** · The cart retains an Extra only while a current package child qualifies. | One package and an Extra qualified only by its Day 1 child. In Review remove the Extra first and then the Package. Verify no lines or reservations remain. Engineering verifies a package-only edit that would leave the Extra is rejected without changing the original reservations, while joint removal releases all. Use separate prepared definition edits for retained and lost qualification. A regenerated child that still qualifies can retain the Extra. A child change that removes the only qualifying path must not save an unqualified Extra. |
| 5940 | **Rewrite** · Changing a daily admission removes only that day's future offer. | Fresh paid two-day pass per action. Day 1 is the only Day 1 qualifier and Day 2 stays active. For Transfer use a second Customer who accepts the Day 1 child. For Refund and Void require finalized evidence for that specific child from permitted Transactions or a prepared engineering fixture. Reopen the original and recipient receipts where applicable. Day 1 future offers stop, Day 2 remains, and the recipient gains no authority on the original paid order. Repeat each action on a separate setup where Day 1 Extra has already issued, and verify that earlier Extra remains on the order where it was bought. |
| 5941 | **Rewrite** · Booking Extras stay with the selected location and use actual capacity. | Two named location bookings with different known open capacities and visible ticket Extras. In the buyer flow select one for Location A, check the displayed location and remaining stock, and inspect B separately. Fill one location to its tighter stock, Event or physical limit. Included tickets occupy native capacity without becoming separately selected Extras. Use existing backend location-validation assertions for invalid location and reservation preservation. |
| 5942 | **Rewrite** · Only an inventory-releasing ticket refund restores a booking place. | Separate test receipts with a paid booking and last standalone Extra at the same location. Verify zero free places or another independently recorded baseline. Pending and monetary-only adjustments each leave capacity unchanged. Complete an approved inventory-releasing refund and verify exactly one new reservation against a still-valid booking. On a separate invalidated source booking, available stock does not restore eligibility. Require exact type and completed adjustment evidence for each branch. |

### Configuration and enforcement · suite 1253

| Qase ID | Decision and proposed check | Setup and evidence |
| --- | --- | --- |
| 5943 | **Rewrite** · **Match source quantity** defaults off and saves through edits. | Organizer with permission to manage paths, one ordinary source and one Extra with no existing pair. In **Promote → Upgrades → Upsells**, create the path and reopen it unchecked. Enable, save and reopen. Edit its description, save and reopen with the option still checked. Turn it off and reopen. The existing engineering test covers the separate update-omits-field assertion. |
| 5944 | **Rewrite** · Unsupported path types leave the setting unchanged. | Engineering prepares an ordinary supported path and separate replacement, seated, package and waitlist target cases. Use the existing configuration admission regressions for rejection and unchanged persisted state. Confirm the ordinary positive path saves with **Match source quantity** on. A hidden Dashboard control cannot establish a server-side guard. |
| 5945 | **Rewrite** · Configuration stays within its Organization and rollout. | Engineering prepares two synthetic Organizations and a permitted Organizer fixture with eligible records only in the intended Organization, plus an isolated feature-off configuration. Existing configuration coverage must show invalid cross-Organization or source-Event selection rejected without saving, additive path creation/edit unavailable with the feature off, and the replacement path still usable. Separately record any source-Event or edit variant without a verified test. |
| 5946 | **Keep** · Disabling ticket upsells leaves other purchase paths available. | Use verified enabled and disabled copies prepared by the environment owner. Match the saved ticket paths, payable public admission, working replacement and eligible Product add-on. Establish the enabled comparison in Checkout and My Orders, then repeat on the disabled fixture. Ticket Extras disappear, an eligible Product remains, and ordinary and upgraded test purchases succeed. Hands-on execution is **Blocked** if an approved disabled state is unavailable. |
| 5947 | **Keep** · An authorized Box Office sale can use a restricted ticket on its own. | One on-sale **Sellers only** ticket and no qualifying source in either cart. A permitted Venue Employee opens **Box Office**, selects the Event and sells or comps one as specified by the approved test tender. Verify the exact issued ticket. A separate ordinary public buyer sees no ordinary way to select that same restricted ticket. Existing backend coverage owns the server authority assertion. |
| 5948 | **Rewrite** · A saved Extra that loses availability cannot be increased but can be removed. | Two fresh valid carts with one qualified Extra A and an unrelated control line. In an isolated approved fixture, have the setup owner prepare a path-loss case and a time-based target sale-close case. Record the original basket ID and changed configuration. Customer verifies the stale selection cannot increase or initiate a new payment, then reduces/removes it and checks untouched source and control lines after reload. Engineering supplies evidence before claiming no new provider attempt. |
| 5949 | **Rewrite** · Existing server regression checks protect saved qualification and quantity. | Engineering review only. Start with a synthetic saved basket containing one eligible source and one restricted Extra. Use the existing admission assertions for over-cap quantity, untrusted selection metadata, duplicated source identity, missing direct qualification and chaining. Required proof is validation plus unchanged saved rows and reservation totals. Keep separate from a UI control that merely prevents the action from being offered. |
| 5950 | **Rewrite** · Only one competing reservation can consume the last allowance or stock. | Engineering runs two prepared scenarios on independent connections. For the allowance scenario, one buyer has one paid-order unit left and the target has ample stock. For the inventory scenario, two independently eligible buyers compete for one physical unit. Capture one committed reservation, correct final inventory and an unchanged valid losing basket in each. |
| 5951 | **Rewrite** · Paid, partially issued and fully issued units are counted exactly once. | Same synthetic buyer, two independent carts, each with one Standard and one Extra. Engineering holds issuance for paid A and proves B can still buy. Separately exercise source-first and Extra-first partial issuance, then normal completion and a replay of each partial path. Record issued item IDs and final reservation counts. Paid or unissued units cannot fund the other basket. The named source tests prove unissued replay and partial-issuance isolation separately. Replay after each partial state still needs an exact test or supplied prebuilt run. |
| 5952 | **Rewrite** · Recheck current eligibility before starting a new payment. | Engineering must confirm the exact linked basket has **no earlier provider attempt**. Ordinary runs start with two paid sources and two reserved Extras, then lose one source or all sources in separate setups. Package runs start with just one eligible Day 1 child and one saved Day 1 Extra, with Day 2 valid. Use distinct finalized Day 1 transfer, refund and void fixtures. Capture denial before a new attempt, charge, invoice or issuance, then verify removal of the stale selection with unrelated lines and Day 2 eligibility intact. Use 5940 for already-issued Extra behavior. |
| 5953 | **Rewrite** · Retrying the same exposed payment is different from starting a new one. | Engineering supplies an exposed test payment attempt tied to a known two-Extra basket and one remaining valid source. Exercise unchanged retry with the same attempt reference, then separate cancelled/replaced or changed-amount cases, then a setup with complete source loss. Compare attempt identity and counts. Unchanged retry can retain the existing reservation when eligible; new invalid attempts or loss of all qualification are rejected with no duplicate charge. |
| 5954 | **Rewrite** · Trusted paid completion is safe to replay. | Engineering supplies one approved test payment already successful, its basket, invoice and intended issued item counts. Compare the same payment, invoice and Extra IDs after normal completion and replay. On a separate fixture remove qualification after payment and verify replay can recover already-paid fulfillment without creating a new charge, invoice or tickets. |
| 5955 | **Rewrite** · Ordinary and waitlist work finish while allowance changes are in flight. | Engineering prepares independent database connections for a capped test Event. Run the existing controlled overlaps for ordinary purchase and limited save, waitlist inventory restoration and ordinary save, and a quantity-limit change and a later save. Record both final outcomes, no partial or excess reservations, and the later save using the committed setting. |
| 5956 | **Rewrite** · Basket list and detail intentionally report different cap information. | Engineering supplies one test buyer with distinct unpaid baskets, including one positive cap and one explicit zero. Existing read-contract test should show the list's empty map and the detail's exact target values including zero. Keep the separate save/purchase enforcement assertion in 5949's proof map. This read-contract result has its own purpose. |
| 5957 | **Keep** · A verified guest claim grants allowance once. | Approved guest checkout with one paid eligible admission and its receipt link for the matching test inbox/account. Open the guest receipt, use **Login** or **Sign up**, then use **Confirm connection** in **Connect account** when shown. Match the original Order ID in **My Orders**. Buy exactly one linked Extra, confirm its distinct receipt, and reopen the original at zero. A separately prepared control order keeps its own allowance. |
| 5958 | **Keep** · Two different upsell paths coexist with one replacement. | Organizer fixture with one Standard, Premium, a different candidate replacement and two Extras. In **Promote → Upgrades**, verify the existing Standard → Premium replacement. Create Standard → Extra A and Standard → Extra B under **Upsells**, then reopen both tabs. Verify the exact duplicate upsell pair and a second replacement cannot save, and the original three paths remain. Use the existing configuration test for guard assertions not exposed by Dashboard controls. |

### Quantity limits · suite 1254

| Qase ID | Decision and proposed check | Setup and evidence |
| --- | --- | --- |
| 5906 | **Rewrite** · One cart shares one cap across sibling Extras and restores it on removal. | Ordinary Event, unpaid fresh cart and two qualifying Standard tickets. Try the splits 2/0, 1/1 and 0/2, confirming the next increase is blocked in Add-ons, Cart and Review. From 1/1 remove Extra B, then increase A to two, clear it and confirm both offers can be selected again. Include the three-admission run from 5907 with a cap of three and reload. |
| 5907 | **Merge → 5906** · The cap follows a larger eligible quantity. | Fresh cart with three Standard and enough stock to sell four Extras. Save any three across A and B, then try a fourth. Reload and confirm the saved total is three. Use a single case input for the admission quantity, with the full split/removal sequence only needed in the two-ticket run. |
| 5908 | **Merge → 5906** · Removing a sibling returns exactly one place. | The two-admission run starts this check with one A and one B. In Cart and Review verify neither can increase. Remove B, save, increase A to two, remove it, then verify both can be selected from zero. Preserve this sequence as proof, beyond the split examples. |
| 5909 | **Rewrite** · The cart cannot save too many Extras after an admission change. | Run **Standard** and **after an upgrade** as separate starting scenarios. Each begins with two qualifying admission tickets and two Extras. The upgrade run starts with two Standard and preserves both Extras while replacing both with Premium, with a third blocked. Try reducing from two admissions to one while Extras stay at two, then verify the last valid save. Reduce Extras first and retry, and check final-source removal while an Extra remains. Use the existing backend batch-edit assertion for joint removal if the UI cannot submit both changes at once. |
| 5910 | **Rewrite** · A new ordinary cart and a directly purchased order each retain their own limit. | Run direct Standard and direct Premium on separate receipts. Standard baseline uses two Standard and one paid Extra, then one new Standard allows one Extra. For the prior paid-order controls use four directly bought admissions, two paid Extras and two new admissions of the same type. Open the fresh Event checkout first. Its cap equals its newly selected admissions, and a restricted Extra has no ordinary entry without a qualifying source. Clear the fresh cart and use **View add-ons** on the paid order. Spend its remaining one or two Extras in isolated payments, and confirm no duplicate admission charges and zero after reload. |
| 5911 | **Keep** · A completed Extra affects only the receipt it was bought from. | Same buyer owns paid A with two Standard and one Extra B and paid B with two Standard only. With no active reservations confirm A allows one while B independently allows two, and clear any unpaid selections before switching receipt context. Buy one Extra linked to A. Reopen A at zero, B at two and a new checkout with one Standard at one. Match both original Order IDs and the distinct Extra-only follow-up receipt. |
| 5912 | **Rewrite** · Active holds and releases affect the chosen receipt across real carts. | Same buyer, paid A with two Standard, B with one Standard. Repeat with two upgraded Premium on A. Engineering supplies two distinct carts bound to A and a clean comparison cart. Reserve two on A1 without paying. A2 cannot use a third. B and a fresh one-Standard cart still each allow one. Release A1 through normal stock handling and verify A2 returns to two through reload/empty state. Use 5950 for truly simultaneous final-unit saves. |
| 5913 | **Rewrite** · A reservation past its deadline counts until native release. | Engineering prepares one issued qualifying unit, one held Extra and a test clock where the hold is elapsed but stock still reserved. Verify the one unit remains unavailable, then run the normal expiry process in the isolated fixture. Read back zero reserved and prove the same buyer can again reserve exactly one. An elapsed timer by itself does not establish release. |
| 5914 | **Rewrite** · Refunding an issued Extra restores one shared unit. | One paid order with two Standard and two consumed Extras. Start at zero. Permitted Transactions staff must be able to refund only one issued Extra with inventory release, using the exact receipt where it issued. Record completed adjustment and item IDs. Customer reopens the source order, buys exactly one replacement, and verifies the next increase is blocked. |
| 5915 | **Rewrite** · Archiving a sibling offer does not erase its prior usage. | Paid two-Standard order and one valid issued Extra B. Obtain a prepared archived Extra B with its ticket type ID and saved archived state. B disappears, but A has maximum one until Transactions completes an inventory-releasing refund for the issued B. Then A has maximum two. If the archived state or refund cannot be proved through permitted means, the dependent check is **Blocked**. |
| 5916 | **Keep** · A claimed Extra transfer still consumes one unit for the buyer. | Paid order with two Standard and one issued Extra, plus a controlled recipient. Transfer and accept only the Extra. Verify the recipient received it on a new receipt, then verify the original buyer still has exactly one shared unit on the original admission order. A completed transfer does not refund or double count it. |
| 5917 | **Keep** · One buyer's reservations do not change another buyer's own cap. | Two test buyers with different paid receipts, each with one Standard, and at least three units of the same Extra in stock. Reserve one from A's order, then one from B's own order. With stock still available, try increasing each reservation. Both buyers stay capped at one. Clear the unpaid selections independently. |
| 5918 | **Keep** · Two different qualifying admission types contribute one unit each. | Fresh cart containing one directly selected Standard and one directly selected Premium, both with limited paths to A and B. Accept one of each Extra and block a third. Different source types and overlapping paths are the point of this control. |
| 5919 | **Rewrite** · Only a directly eligible source funds an Extra. | Engineering fixture has source counts A=1, B=1, C=10 and paths A → L/M, B → M/R, C → R. Use the deterministic existing assertion with ample stock and purchase limits. It accepts L1/M1/R10 and rejects the nearby three-unit L/M allocation even though C still has capacity. |
| 5920 | **Rewrite** · Stock and the ordinary maximum can each be tighter than the source cap. | Two fresh carts with five Standard. In the stock variant Extra A has one available and a purchase max of at least five. Accept one and block two. In the purchase-limit variant prepare at least five available and a max of two. Accept two and block three. Organizer verifies both values in **Manage → Tickets** for each copy. |
| 5921 | **Keep** · Turning off the cap preserves the requirement for a source. | Two isolated otherwise equivalent setups with Extra A and B **Sellers only**, ample stock and one Standard. With **Match source quantity** off, select two within the ordinary limits. With it on, one is the shared cap. On the off copy verify the Extras still need Standard through ordinary public checkout. |
| 5922 | **Keep** · A Public target stays independently buyable. | One Public Extra A and one **Sellers only** Extra B with nominal limited paths from Standard. Buy A without any Standard and verify issuance. Then open a separate cart with one Standard. Verify B is capped at one and A remains available through its ordinary quantity and stock rules. |
| 5923 | **Rewrite** · Separate unpaid carts only use their own selected admissions. | Engineering supplies two proven independent unlinked carts under the same synthetic buyer, with no prior orders. Save one local Standard plus one Extra in each. Add a second Standard to A. B still cannot add a second Extra. Compare both saved baskets and release both reservations individually. |

### What the merges would change

| Fold into | Checks the destination must retain |
| --- | --- |
| **5906 ← 5907, 5908** | Three-source fourth-unit rejection after reload, two-source split examples, sibling removal restoring exactly one, recovery from zero selected, and Cart/Review enforcement. |
| **5909 ← 5928** | Verify the replacement itself retains two selected Extras and blocks a third, before repeating the same invalid and valid source edits. Keep both starting scenarios. |
| **5929 ← 5930** | Reserved-zero and paid-zero across reload, Cart and Review; removal only restores allowance in the unpaid reservation run. Keep A-versus-B and the saved empty-cart check. |

SPT-5924 retains all four purchase paths in the same parameterized regression. SPT-5925 separately proves that upgrading can reveal a new ticket offer. SPT-5910 independently proves paid-order isolation after direct purchases. The proposal also links overlapping assertions across 5949/5956 and 5912/5950 while each case retains its other distinct evidence.

### Where to run the cases that need controlled state

Each named regression is a starting point from the current source checkout. Its presence establishes what it asserts. No test run is recorded here. If the named regression covers only part of the Qase case, keep the other branch pending until there is evidence for it.

| Cases | Existing evidence and the remaining setup |
| --- | --- |
| 5931 | In the frontend core Jest project, `shares the server allowance across split target selections and credits this selection once` covers both saved rows and excludes a generated child. Cart/Review browser proof still requires two distinct, editable rows. [Split quantity assertion](<../../../showpass-frontend/packages/core/src/shared/modules/basket/utils/ticket-upsell-quantity-limits.test.ts#L3>) |
| 5933–5937 | Frontend hook and page tests distinguish loading, failed saves/retry, compatible cart state and source checkout. For 5933 the page asserts disabled controls without a permanent banner. For 5935 the hook covers pending writes and earlier failures finishing after a newer selection starts. Verify the final saved amount in a prepared cart as well. The cached account switch is covered separately from authorization. [Add-ons page tests](<../../../showpass-frontend/packages/core/src/app-contexts/user/features/account/features/my-orders/ui/pages/MyOrdersTicketExtrasPage.web.test.tsx#L173>) · [Hook tests](<../../../showpass-frontend/packages/core/src/app-contexts/user/features/account/features/my-orders/hooks/useMyOrdersTicketUpsells.test.ts#L164>) · [Account-switch cache test](<../../../showpass-frontend/packages/core/src/app-contexts/user/features/account/features/my-orders/hooks/useMyOrdersTicketUpsells.cache.test.tsx#L106>) · [Checkout offer suppression](<../../../showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/hooks/useCheckoutTicketUpsells.test.tsx>) |
| 5938–5942 | Backend native package tests cover removal, regenerated children and Day 1 transfer. Independently selectable Refund and Void branches, including already-issued Extras, still need the exact adjustment evidence. Booking location tests compare saved location/remaining capacity. Lifecycle tests distinguish pending, monetary-only and inventory-releasing effects. [Package tests](<../../../web-app/apps/tickets/tests/api/user/baskets/test_native_package_ticket_upsells.py#L93>) · [Location proof](<../../../web-app/apps/tickets/tests/upgrades/test_invoice_ticket_upsell_eligibility.py#L563>) · [Booking refund lifecycle](<../../../web-app/apps/tickets/tests/api/user/baskets/test_historical_upsell_lifecycle.py#L135>) |
| 5943–5945, 5958 | The focused venue configuration test module has the omitted-field, unsupported shape, feature-off create and duplicate-path assertions. Match the different-Organization, wrong source Event and feature-off edit branches against saved-scope assertions before calling those branches covered. [Path configuration](<../../../web-app/apps/tickets/tests/api/venue/upgrades/test_api_upgrade_path_configuration_admission.py#L38>) |
| 5912, 5913, 5923, 5950, 5955 | Use existing Django tests with the repository's configured test database. The order-allowance transaction tests use distinct baskets, and the stock test isolates last physical inventory. The expiry test distinguishes elapsed from released. The unpaid-surplus test proves two unlinked carts do not share source credit. Supply actual held and committed reservation counts when running the equivalent scenarios elsewhere. [Quantity transaction tests](<../../../web-app/apps/tickets/tests/api/user/baskets/test_ticket_upsell_quantity_transactions.py#L65>) · [Expiry state](<../../../web-app/apps/tickets/tests/api/user/baskets/test_historical_ticket_upsells.py#L277>) · [Independent unpaid carts](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L911>) · [Last-stock race](<../../../web-app/apps/tickets/tests/api/user/baskets/test_ticket_upsell_stock.py#L236>) |
| 5915, 5919, 5948, 5949, 5956 | Existing tests anchor the archived sibling, overlapping paths, ended sale, saved source identity and the list/detail read distinction. For 5915, a named archive-state artifact and the actual refund readback are needed to prove the full browser journey. For 5948, ended-sale evidence does not verify path loss. Keep that variant open until the exact path-loss fixture and no-new-payment result are supplied. [Archive behavior](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L1292>) · [Overlapping paths](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L1363>) · [Sale-close behavior](<../../../web-app/apps/tickets/tests/api/user/baskets/test_ticket_upsell_stock.py#L115>) · [Source-identity assertion](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L1120>) · [Basket list contract](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L865>) |
| 5951–5954 | Use focused backend tests with the provider/worker fixture rather than a browser timer. Known assertions cover unissued completion replay, independent partial issuance, rejection before a fresh payment attempt and reuse of an exposed attempt. Replay after each partial state and exact provider success replay after removing the upsell path still need the matching fixture or regression. [Issuance transition](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L982>) · [New payment rejection](<../../../web-app/apps/tickets/tests/api/user/baskets/test_historical_ticket_upsell_payment.py#L35>) · [Exposed attempt retry](<../../../web-app/apps/tickets/tests/api/user/baskets/test_historical_ticket_upsell_payment_intent.py#L297>) · [Ordinary completion replay comparison](<../../../web-app/apps/tickets/tests/api/user/baskets/test_shared_payment_intent_checkout.py#L176>) |

For the basic browser run, use the ordinary Event for 5906 and 5918 before paying for any orders. Then use 5927 to verify the actual checkout amount and issuance. Use a new buyer/order for the full 5924 purchase and follow-up exercise. The other paid-order cases need the exact receipt contents in their rows. A missing controlled state blocks only the dependent case.

## Full case drafts

The 48 cases below follow the [SPT-5924 worked example](#worked-example--spt-5924). The SPT labels identify the existing Qase records. The title starts after the label. Proposed tags use the vault’s approved vocabulary.

Each browser or Dashboard case includes its own setup, steps and expected results. Entries described as engineering evidence require the named local regression or a prepared test report. Their steps describe what the report must prove. Where a required setup or result is unavailable, record the affected check as **Blocked**. All cases are **Not run**.

### SPT-5925: Public Checkout - Ticket Upsells - Unlock ticket add-ons after upgrading admission

**Description:** A customer who upgrades admission in Review can return to Add-ons, select an offer that qualifies for the replacement ticket, and keep the unused quantity on the paid order. Run both Setup values on each listed view, for four runs.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| Setup | Saved paths and expected offer |
| --- | --- |
| PremiumOnly | Only Premium qualifies for Extra B. Standard offers an optional Product so Add-ons is reachable. Extra B first appears after the upgrade. Two more Extra B remain after payment. |
| TwoExtras | Standard and Premium each qualify for Extra A and Extra B. The customer leaves both unselected until upgrading. After payment, two additional tickets are available across the two Extras. |

**Preconditions:**

* Use a published Beta Event and a regular signed-in test buyer with an empty cart. Use an approved test payment method.
* In **Events → the Event → Manage → Tickets**, verify two on-sale, public, unassigned admission types called Standard and Premium in these steps. Both allow a quantity of four, and Premium costs more.
* Verify each required Extra is on sale, **Sellers only**, unassigned, and has at least five in stock with a purchase maximum of at least five. Use the exact ticket names in the run.
* In **Promote → Upgrades**, verify the Standard-to-Premium replacement under **Upgrades** and the paths for the selected Setup under **Upsells**. Save evidence of **Match source quantity** checked on each required Extra path. For PremiumOnly, confirm an optional Product appears for Standard in checkout.
* Have the Organizer supply the Event link and ID, ticket names, saved path endpoints and stock. Report **Blocked** if any required saved setting or the Product control is unavailable.

**Postconditions:**

* Retain the test receipt. Record its **Order ID**, paid total, issued ticket quantities and remaining add-on limit.
* Remove unpaid add-on selections from the same order's cart and verify they are gone on reload.

**Tags:** checkout, tickets, my-orders

**Parameters:**
Setup: PremiumOnly, TwoExtras

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event’s **Buy Tickets** or **Find Tickets**. Select four Standard and choose **Checkout**. Inspect **Add-ons**, leave all offers unselected and choose **Continue**. | Selected Setup | In PremiumOnly the optional Product appears and Extra B is absent. In TwoExtras both ticket Extras appear. Review contains four Standard only. |
| In **Review**, select the Standard ticket’s **Upgrade** offer. After the save, select **Add-ons** in the desktop checkout progress bar. On mobile use **Back** in the progress bar until Add-ons opens. | Replace all four with Premium | Extra B is available. The replacement leaves four Premium and removes all Standard. |
| Add two Extra B. Continue to Review, record the final total, and pay once. Select **View order** after confirmation. | 4 Premium, 2 Extra B | The new **Order ID** shows **Paid** for the recorded total and contains four Premium and two Extra B. |
| Reopen that **Order ID** through **My Orders** and select **View add-ons**. Add two more tickets as allowed by the selected Setup, then try increasing an Extra again. | PremiumOnly: two Extra B. TwoExtras: one of each. | Two additional tickets can be selected. A third is blocked. |

### SPT-5926: Public Checkout - Ticket Upsells - Keep the cart when an upgrade would make an add-on ineligible

**Description:** Attempt an upgrade that would leave a selected add-on without qualifying admission. The last valid selection stays saved and the upgrade works after removing the add-on.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published test Event and an ordinary buyer with an empty cart. Leave payment unsubmitted.
* In **Events → the Event → Manage → Tickets**, verify two on-sale, public, unassigned admission types, Standard and Premium, and one on-sale, unassigned **Sellers only** Extra. Each has at least two available, and Premium has no ordinary access to the Extra.
* In **Promote → Upgrades**, verify Standard replaces into Premium. In **Upsells**, verify only Standard qualifies for the Extra with **Match source quantity** checked.
* Use an isolated Event with no concurrent buyers. For reservation proof, have the setup owner supply available or reserved quantities for the exact Premium ticket type before and after the rejected upgrade. Without that readback, report the stock check **Blocked** rather than inferring it from the cart.

**Postconditions:**

* Remove all unpaid cart items and verify the cart is empty.
* Record the visible error and the cart and reservation comparison.

**Tags:** checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event’s **Buy Tickets** or **Find Tickets**, select one Standard and choose **Checkout**. Add one Extra in **Add-ons → Complete your experience** and continue to **Review**. | 1 Standard, 1 Extra | Review shows both selections. |
| Choose **Upgrade**, capture the qualification error before reloading, then compare the saved cart and Premium reservation evidence. | 1 Premium proposed | The error explains that the selected Extra needs qualifying admission. Review still shows one Standard and one Extra, with no Premium line or new Premium reservation. |
| Use **Remove** on the Extra, confirm removal, then choose **Upgrade** again. Reload Review. | Leave payment unsubmitted | Only one Premium remains. |

### SPT-5927: Public Checkout - Ticket Upsells - Charge the upgraded ticket price and the full add-on price

**Description:** Replacing admission at Review charges the new admission price and the full price of the selected ticket add-on. The paid order issues both current selections once.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event with an approved test checkout method, a regular signed-in test buyer, and an empty cart.
* In **Events → the Event → Manage → Tickets**, verify on-sale unassigned Standard and Premium public admission and a **Sellers only** Extra. Record actual Event URL and ticket names.
* Independently record the three base prices and currency. Use 10 for Standard, 20 for Premium and 25 for Extra, or use different recorded prices with Premium above Standard. Calculate the expected item subtotal as Premium plus Extra. Record expected fees and taxes from the saved test-rate setup. Use no discount or account credit.
* In **Promote → Upgrades**, verify the Standard-to-Premium replacement. Under **Upsells**, verify Standard and Premium both qualify for the same Extra.

**Postconditions:**

* Record the **Order ID**, comparison of expected and paid amounts, and issued quantity. Retain the test order.

**Tags:** checkout, tickets, payment

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Select **Buy Tickets** or **Find Tickets**, add one Standard, choose **Checkout**, and add one Extra in **Add-ons → Complete your experience**. Continue to **Review**. | 1 Standard, 1 Extra | Review shows both selections at their recorded item prices. |
| Select **Upgrade** for Standard and review the two ticket lines and total. | Example item subtotal 45 before fees and tax | One Premium replaces Standard at the configured Premium price. Extra stays at its configured full price. The sum and final total match the saved prices and charges. |
| Record the final total, pay once, then select **View order** on confirmation. | 1 Premium, 1 Extra | **Paid** equals the expected final total and the order issues one Premium and one Extra. |

### SPT-5929: My Orders - Ticket Upsells - Keep the selected order’s limit through cart changes and payment

**Description:** An unused paid-order allowance survives an empty cart, reservations, and reload. A reservation can be released. A completed additional purchase reduces the allowance on the selected order only. Run both StartingCart values on each listed view, for four runs.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| StartingCart | Before opening View add-ons |
| --- | --- |
| NoCart | The customer has no active cart or add-on reservation. |
| EmptySameOrganization | A saved empty cart for the same Organization already exists. Match the prepared cart ID, Organization and zero selected items. |

**Preconditions:**

* Use a published Beta test Event with approved test payments and a regular signed-in buyer.
* In **Events → the Event → Manage → Tickets**, verify on-sale public, unassigned Standard and Premium and two on-sale **Sellers only** unassigned Extras, A and B. Stock and ordinary limits on each Extra must exceed three remaining selections.
* In **Promote → Upgrades**, verify Standard upgrades to Premium and both admission types link to A and B under **Upsells** with **Match source quantity** checked.
* Give the buyer two issued orders. Order A has four Premium upgraded from Standard and two Extra A. Order B has three Standard and no Extras. Record both **Order IDs**, details links and exact issued items. Use fresh paid orders for every run.
* Require saved starting-cart evidence for the selected state. Have the setup owner supply clean same-buyer cart context when switching to Order B or reopening a new empty cart. Clearing items alone does not prove a previous order link is gone. Mark an unverified state **Blocked**.

**Postconditions:**

* Retain both original orders and the follow-up receipt. Record each **Order ID**.
* Remove all unpaid selections and verify their release.

**Tags:** my-orders, cart, tickets

**Parameters:**
StartingCart: NoCart, EmptySameOrganization

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open Order A by its **Order ID**. Select **View add-ons**, then reload before choosing a ticket. | Selected StartingCart | Both Extras are available from zero. Their combined limit is two. |
| Select one Extra A and one Extra B. Reload, then try increasing both Extras on the add-ons page, in Cart and in **Review**. | 1 A, 1 B unpaid | Two Extras remain saved and a third cannot be added. If a surface has no editable row, use saved cap evidence for that state or mark the surface check inconclusive. |
| Return to A’s **View add-ons**. Reduce B to zero, then increase A to two. Remove both A, save and reload the empty cart. | 2 A → 0 A | Removing B frees exactly one place, and increasing A to two uses it. After clearing the cart, A still allows two across both Extras. |
| Select one of each again, choose **Continue to checkout**, verify Review contains those two Extras only, record total and pay once. Select **View order** after confirmation. | 1 A, 1 B paid | A distinct receipt shows **Paid** for the recorded total and contains only the two new Extras. |
| Reopen A in the verified empty-cart context. Wait for a successful load. If **View add-ons** appears, open it and try increasing either Extra. When no editable rows remain in Cart or Review, require saved evidence of an explicit zero for the same order context. Open Order B in its own context, save three across Extra A and Extra B, then try a fourth. | Match both paid orders by **Order ID** | Neither Extra can be added from Order A. Order B independently saves three and blocks a fourth. A blank or failed load is inconclusive. |

### SPT-5931: Public Checkout - Ticket Upsells - Share one purchase limit across split cart rows

**Description:** Two editable rows for the same ticket add-on share the combined quantity that the current cart can purchase. Removing one row lets the other use the released quantity.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a regular test buyer and an engineering-prepared public checkout cart with two qualifying admission tickets and exactly two independently editable rows of the same **Sellers only** Extra, one ticket per row.
* On the source Event under **Promote → Upgrades → Upsells**, confirm the admission qualifies for the Extra with **Match source quantity** checked. Require enough stock and an ordinary purchase limit over two.
* Require cart reference, exact ticket names, verified combined maximum of two and proof of both distinct saved rows. If Cart or Review shows a single editable row, report the split-row browser check **Blocked**.
* For the generated-package-child comparison, require a prepared cart with a non-editable generated child of the same type or a result from the named split-quantity frontend regression. That comparison needs independent child classification.

**Postconditions:**

* Remove test selections and verify they are gone after reload. Leave payment unsubmitted.

**Tags:** cart, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the prepared cart and go to **Review**. Match both rows and try increasing each in Cart and Review. | Two editable rows, one Extra on each | The saved total remains two. Any included package child remains non-editable and does not consume this standalone maximum. |
| Remove one editable Extra row, then increase the remaining row to two. Reload Review. | 1 row at quantity 2 | The remaining row can use the full limit of two. |

### SPT-5932: My Orders - Ticket Upsells - Keep compatible cart items when adding tickets from an order

**Description:** Starting an add-on purchase from a paid order keeps the unrelated items already selected in a compatible cart. Removing the new add-on leaves the other items unchanged.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Prepare a regular signed-in buyer with a paid **My Orders** receipt containing one issued admission and no add-ons. Record its **Order ID** and details link.
* Under **Events → the Event → Promote → Upgrades → Upsells**, verify that admission gives one on-sale **Sellers only** Extra through **Match source quantity**.
* Start with one ordinary public ticket or Product already saved in the same Organization’s cart. Record its name, quantity and cart reference. Verify the cart has no source order and is compatible with the selected receipt. Isolate remaining stock so the Extra has at least two available. Require saved-cart evidence before and after selection that identifies the cart ID, order attached to the cart, and both item quantities. Report the link check **Blocked** without that evidence.

**Postconditions:**

* Remove the unpaid test selections and verify an empty cart. Leave payment unsubmitted.

**Tags:** my-orders, cart, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the paid **Order ID** in **My Orders** and select **View add-ons**. Select one Extra and choose **Continue to checkout**. | Original cart item plus one Extra | Review shows the new Extra and the unchanged previous item. Saved readback shows the same cart ID now attached to the exact paid Order ID. |
| In Review select **Remove** for the Extra, confirm, and reload. | Remove only the Extra | The original item and quantity persist. The Extra is gone. |

### SPT-5933: My Orders - Ticket Upsells - Keep the existing cart when order add-ons cannot be added

**Description:** The customer’s existing cart stays intact when it belongs to another Organization or paid order. Run both ExistingCart values in both listed views, for four runs.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| ExistingCart | Prepared starting state |
| --- | --- |
| OtherOrganization | One saved public test ticket in an unpaid cart from a different Organization than the qualifying paid order. |
| OtherOrder | One saved Extra in an unpaid cart already attached to another paid order in the same Organization. |

**Preconditions:**

* Use a regular signed-in buyer with a paid and issued qualifying ticket on the intended order. Confirm its active **Sellers only** Extra and one unused allowance under **Events → the Event → Promote → Upgrades → Upsells → Match source quantity**.
* Record the intended **Order ID**, original cart reference, exact items and reserved quantities. For OtherOrder, require the other paid **Order ID** and evidence that the unpaid cart is already attached to it.
* For the stale-view check, require a prepared Add-ons page loaded before the incompatible cart became active and a saved link to the existing checkout. If the stale state cannot be prepared, report that branch **Blocked** and still run the known-conflict check.

**Postconditions:**

* Record the existing cart before and after. Release only the unpaid test selections. Leave payment unsubmitted.

**Tags:** my-orders, cart, tickets

**Parameters:**
ExistingCart: OtherOrganization, OtherOrder

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the intended **Order ID** in **My Orders** and choose **View add-ons**. Try selecting one eligible Extra if the selection control is available. | Selected ExistingCart | A known conflict disables selection. In the prepared stale view the save fails with “Complete or empty your current basket in checkout before adding extras to this order.” The saved existing checkout remains reachable. |
| Reopen the existing checkout and compare the original cart reference, selected items and reservation evidence. | Original cart | The original cart keeps the same items, quantities, and any earlier paid-order link. The attempted Extra is absent. |

### SPT-5934: My Orders - Ticket Upsells - Allow checkout only after add-on selections save

**Description:** My Orders waits for the cart to load and only takes saved selections to checkout. A failed save shows an error, preserves an existing cart item, and can be retried.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use an issued paid order with two qualifying public admissions and no purchased Extras. Record its **Order ID** and link.
* In **Events → the Event → Promote → Upgrades → Upsells**, verify the **Sellers only** Extra is on sale and has **Match source quantity** checked. It has at least three available.
* Start with one known public ticket in a compatible unpaid same-Organization cart. Record its cart reference, ticket name and quantity.
* Require a controlled test browser or frontend harness that can pause and release the order/cart read, then fail and restore exactly one normal quantity save. Require the named controls or an existing component-test selection, plus a separate paid order with no eligible ticket or Product add-ons. Report unsupported timing cases **Blocked**.

**Postconditions:**

* Restore normal reads and saves. Clear the unpaid test selections. Leave payment unsubmitted.

**Tags:** my-orders, cart, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| With the read paused, open the qualifying **Order ID → View add-ons**. Inspect loading and attempt to use a quantity control before releasing the read. Then release it. | Known cart line already saved | The page indicates loading and prevents selection until the cart is available. After load it shows the expected offer. |
| Fail the next quantity save and select one Extra. Inspect the message and **Continue to checkout**. Before retrying, reopen the original cart and check the recorded ticket and quantity. | 1 Extra | A save error appears. The unpaid Extra cannot be taken to checkout and the original ticket survives. |
| Restore the save, reopen the same **Order ID → View add-ons**, select the same Extra, choose **Continue to checkout**, then reload Review. | Original ticket, 1 Extra | Both saved items appear in Review. |
| Open the paid order with no eligible add-ons and let it load. | Separate no-offer **Order ID** | The successfully loaded order has no **View add-ons**. To prove the explicit Add-ons empty state separately, require a prepared valid page or the local component result showing **No add-ons are available for this order.** A load error cannot pass. |

### SPT-5935: My Orders - Ticket Upsells - Keep the last saved add-on quantity after rapid changes

**Description:** The final quantity a customer saves stays in the cart when an earlier quantity change is still in progress. Checkout waits for the active save.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Prepare a paid and issued order with two qualifying admission tickets and no Extras, a regular buyer, and no active cart. Record the **Order ID** and details link.
* In **Events → the Event → Promote → Upgrades → Upsells**, verify a link to one in-stock **Sellers only** Extra with **Match source quantity** checked. The ordinary maximum and stock both exceed two.
* Require a prepared browser or frontend harness with controls to delay the first quantity save, accept the second edit, and inspect which quantity actually persists. The matching hook test is a fallback for the controlled timing proof. An ordinary reload without controlled timing cannot establish it.

**Postconditions:**

* Release delayed saves and remove unpaid test selections. Leave payment unsubmitted.

**Tags:** my-orders, cart, edge-case

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the paid **Order ID → View add-ons**. Pause the first save and request one Extra. While the save is pending, request two on the same selection. | 1 → 2 | The latest supported edit is accepted by the control. **Continue to checkout** cannot use an unsaved quantity. |
| Observe the earlier save finishing after the newer edit begins. If this client serializes saves, verify it queues and saves the newer edit before checkout becomes available. After both settle, record the saved quantity, reload and try increasing again. | Latest selection 2 | The saved and reloaded quantities both equal two. A third is blocked. |

### SPT-5936: Public Checkout - Ticket Upsells - Keep order add-ons in checkout without repeating ticket offers

**Description:** A customer can buy selected add-ons for a paid order through its checkout. The selected items persist and the same historical ticket offers are not pitched again in checkout. Run both Item values on each listed view, for four runs.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| Item | Required offer |
| --- | --- |
| Ticket | One paid **Sellers only** Extra tied to the original admission under **Promote → Upgrades → Upsells** with **Match source quantity** checked. |
| Product | One paid Product available on the selected receipt. Verify its eligibility in **Products → the Product → Availability → Checkout add-ons**. Keep a ticket offer eligible for this receipt as a comparison. |

**Preconditions:**

* Use an approved Beta test payment method. Give the regular buyer a paid, issued qualifying admission order and a clean cart with no paid-order link.
* Record the original **Order ID**, ticket name, selected offer name, unit price and which Item applies. Retain enough stock to keep the ticket offer independently available.
* Use fresh paid orders for both selections. Confirm each starts with unused allowance and that **View add-ons** opens. Require saved readback linking the checkout cart to the original **Order ID**.

**Postconditions:**

* Retain the original and follow-up **Order IDs** and record the line items on each.

**Tags:** checkout, my-orders, tickets

**Parameters:**
Item: Ticket, Product

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **My Orders**, match the original **Order ID**, select **View add-ons**, and choose one prepared ticket or Product. | Selected Item | One selected Item saves on the order add-ons page. |
| Select **Continue to checkout**. Check the available steps and open **Review**. | Existing paid admissions remain on the original receipt | The Item persists and saved readback links the cart to the exact original **Order ID**. Review shows only the new selection and the historical ticket offers are not pitched again. |
| Record the checkout total and pay once. Select **View order**. Then reopen the original order. | One paid follow-up | The distinct receipt contains one new Item at the recorded paid total. The original admission order retains its issued admission. |

### SPT-5937: My Orders - Ticket Upsells - Show only the signed-in customer’s order add-ons

**Description:** Changing the signed-in account in the same browser clears the previous buyer’s order and add-on information. The new buyer sees only their own orders.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use two assigned synthetic accounts in the same test browser. Buyer A has a paid and issued qualifying admission and a visible **View add-ons** offer. Buyer B has a different issued order with no eligible ticket add-ons.
* Record both expected **Order IDs**, and A’s exact Extra name. Confirm A’s Extra is active in **Events → the Event → Promote → Upgrades → Upsells**. Neither buyer has an active reservation.
* Require the existing local invoice ownership and historical basket authorization regression results for a non-owner of the synthetic order. Record denial, no offer disclosure and no new reservation. Report this branch **Blocked** without that evidence. The browser steps use each buyer’s own visible orders.
* Obtain the build revision and results for `test_transaction__foreign_anonymous_and_uuid_only__existing_access_denied` in web-app’s `apps/financials/tests/api/user_based/invoices/test_invoice_ticket_upsells.py` and `test_create__source_not_authorised__no_reservation_or_disclosure` in `apps/tickets/tests/api/user/baskets/test_historical_ticket_upsells.py`.

**Postconditions:**

* Preserve both buyer orders. Record which account and order were visible. Leave payment unsubmitted.

**Tags:** my-orders, authenticated-user, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as A. In **My Orders**, open A’s **Order ID** and select **View add-ons**. | A’s saved order and Extra name | A’s offer appears for A’s order. |
| Sign out and sign in as B in the same browser. Open **My Orders** and B’s **Order ID**. Observe the transition and reload once. | B’s independent paid order | A’s order or offer never appears. B’s own order loads and has no eligible ticket offer. |
| Review the named local authorization results for the non-owner rule and compare saved reservation evidence. | Synthetic owner and non-owner fixtures | The order lookup and add-on save deny a non-owner. Neither offer disclosure nor a new reservation occurs. |

**Engineering evidence:** [Invoice ownership](<../../../web-app/apps/financials/tests/api/user_based/invoices/test_invoice_ticket_upsells.py#L402>) · [Unauthorized source reservation denial](<../../../web-app/apps/tickets/tests/api/user/baskets/test_historical_ticket_upsells.py#L883>)

### SPT-5938: Core - Ticket Upsells - Offer package ticket add-ons for their matching event dates

**Description:** Verify that a preset package offers the add-ons configured for the included tickets during checkout and after the package order is paid. A ticket that allows multiple scans still contributes one unit to the add-on limit.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* The Organizer supplies the public Beta Event page and the actual names of a preset package, its Day 1 and Day 2 admission tickets, and their add-ons. The package issues one ticket for each date. Verify the saved setup has one **Upsell** path from each included ticket to its own date’s **Sellers only** add-on, **Match source quantity** is selected for both, and neither add-on is on a path from the package itself.
* In **Events → the Day 1 Event → Manage → Tickets → Edit ticket type → Basic info → Scanning**, verify **Scan limit** is 2 for Day 1. Verify the two child tickets under the selling Event’s **Promote → Packages → Edit → Included tickets**. Both add-ons have at least two spots available and a purchase maximum above one. Use a signed-in Customer with an empty cart and an approved test payment method.

**Postconditions:**

* Record the package order ID, issued ticket counts by date and add-on limits before and after purchase. Remove unpaid selections and retain the paid test order.

**Tags:** packages, checkout, my-orders

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the public Event page and select **Buy Tickets**. Choose one preset package and proceed to **Add-ons**. | One package. | The Day 1 and Day 2 add-ons appear against their configured Events and dates. |
| Select one of each add-on, wait for the save, then try increasing each. Remove both add-ons, record the total and complete the package purchase. Select **View order** and save the **Order ID**. | Purchase the package only. | Each add-on stops at one. The issued order shows the checkout total next to **Paid** and one ticket for each Event date. |
| Open the package order under **My Orders** and choose **View add-ons** under **Complete your experience**. Try to select two of each add-on. | Match the package order ID. | The same date-specific offers are available from the issued tickets. Each stays at a maximum of one. |

### SPT-5939: Public Checkout - Ticket Upsells - Keep a package add-on only while an included ticket qualifies

**Description:** Verify that removing the last qualifying package ticket cannot leave its add-on in the cart, and that both can be removed safely.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* The Organizer supplies a public Beta Event page with a preset package that issues an included admission and a **Sellers only** add-on in stock. The sole saved **Upsell** path to that add-on is from that included admission. The package itself has no path to it.
* Use a signed-in Customer with an empty cart and no other way to get the restricted add-on. Obtain the starting available quantities from the Organizer and the final stock or reservation readback for the same ticket references. Require the Engineering case results for a package-only edit that would retain the Extra and a regenerated child without a qualifying path. Mark those checks and inventory release **Blocked** when their readback is unavailable.
* Use the local Engineering results from web-app’s `apps/tickets/tests/api/user/baskets/test_native_package_ticket_upsells.py`. The package-only and joint removal result is `test_package_removal__retained_pit_rejected__joint_removal_releases_every_group`. Compare `test_package_quantity__regenerated_child_still_qualifies_selected_extra` with `test_package_child_and_path_replaced__retained_pit_uses_current_qualifying_child` for whether the current child qualifies.

**Postconditions:**

* Leave this checkout unpaid. Record the final cart contents and availability or reservation readback for the package and add-on.

**Tags:** packages, cart

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event page, select **Buy Tickets**, add one package, then select its add-on on **Add-ons**. Continue to **Review**. | One package and one add-on. | Review shows the package and one separately selected add-on. |
| Select **Remove** beside the package, confirm **Remove**, and leave the add-on selected. Record any warning and reload Review. | Remove the package only. | When checkout submits a package-only change, the cart keeps both selections and shows a warning to remove the dependent add-on. If the UI removes both together, require the engineering result for the package-only rejection. |
| If the selections are still present, use **Remove** on the add-on and then on the package, confirming each removal. If checkout already removed both, skip directly to verification. Reload and compare the reservation readback. | Verify the same cart and package. | The cart is empty, with neither package nor add-on still reserved. |
| Review the two package-edit results against the original saved reservation and included ticket. Verify a child that still qualifies as the comparison. | Package-only removal and nonqualifying child regeneration on separate fixtures | Invalid edits leave the last valid rows and reservations intact. A regenerated child with a valid path retains the Extra. |

**Engineering evidence:** Coverage of a changed package definition belongs in the two branches of [native package ticket upsell tests](<../../../web-app/apps/tickets/tests/api/user/baskets/test_native_package_ticket_upsells.py#L110>). Regenerating an included ticket that still qualifies keeps the add-on. A replacement without the qualifying path is rejected and leaves the original selections intact.

### SPT-5940: My Orders - Ticket Upsells - Remove future offers only for the day that loses its qualifying ticket

**Description:** Verify that transferring or invalidating a package admission removes the corresponding offer for the original purchaser. A different date’s admission and add-ons already issued retain their own status.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

Run each AdmissionChange on both listed views, for six runs with two original package orders in each run.

| AdmissionChange | Required state change |
| --- | --- |
| Transfer | The original purchaser sends only the Day 1 ticket and the recipient accepts it. |
| Refund | An authorized Venue Employee provides a completed refund for only the Day 1 ticket from an eligible fixture. |
| Void | An authorized Venue Employee provides a completed ticket void for only the Day 1 ticket from an eligible fixture. |

**Preconditions:**

* Use a fresh paid Beta preset package order for each AdmissionChange value. Have the Organizer provide its order ID and the exact Event date and ticket reference for the one issued Day 1 admission and its unaffected Day 2 sibling. Each child qualifies only its own dated **Sellers only** extra. Verify **Match source quantity** is off on those paths in **Promote → Upgrades → Upsells** so exhaustion does not hide the Day 1 comparison offer. No package parent or second ticket qualifies Day 1. Verify both offers are available before changing the admission. Use a qualification-only path or sufficient allowance to leave the comparison order’s Day 1 offer selectable even after one extra is purchased.
* To check an already issued extra, prepare a second equivalent package order for that variant. Buy a Day 1 extra from its **View add-ons** page and record the separate paid extra order ID. Before changing admission, prove that Day 1 and Day 2 are both still selectable on the comparison order that already bought an Extra. Remove those unpaid selections. Keep enough stock and ordinary purchase quantity for this positive control.
* For Transfer, use a future Event and a separately selectable, active Day 1 ticket with transfers enabled. Have a second account ready to accept it. For Refund and Void, use a fixture where staff can adjust that exact issued child on its own through permitted controls. Obtain the original order ID, issued ticket reference, final adjustment status and evidence that Day 2 stayed valid. Mark the selected variant **Blocked** if the child cannot be adjusted independently or that evidence is unavailable.

**Postconditions:**

* Record the original and existing extra order IDs, the confirmed admission change and the status of each dated offer. Record the recipient’s order ID for Transfer. Remove any new unpaid add-on selections.

**Tags:** packages, my-orders, transfers

**Parameters:**
AdmissionChange: Transfer, Refund, Void

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the original purchaser. Open each test package order in **My Orders** and choose **View add-ons** under **Complete your experience**. Confirm the two dates and record the already issued extra on the second order’s separate receipt. | Original and comparison order IDs. | Both dated offers are available on the original package order. The comparison receipt contains the paid Day 1 extra. |
| For Transfer, open the package order’s **Order Options**, choose **Transfer to a friend** and select only the Day 1 admission. Have the recipient open the invitation and choose **Accept transfer**. For Refund or Void, match the authorized employee’s completed adjustment to the Day 1 ticket reference. Repeat the selected action on the comparison fixture with the already issued extra. | Selected AdmissionChange. | The Day 1 admission has the expected completed change. Day 2 remains valid on both orders. |
| Reopen both original package orders and inspect **View add-ons** after each loads. Try selecting Day 2 on both. Inspect the separate Day 1 Extra receipt. For Transfer, record the recipient’s **Order ID** and exact received item. | Match all order IDs by account. | Day 1 is unavailable and Day 2 stays selectable on both package orders. The existing Extra remains valid on its own receipt. The recipient receives only the Day 1 admission without the original purchaser’s add-on access. |

### SPT-5941: My Orders - Ticket Upsells - Keep booking add-ons within each location’s available capacity

**Description:** Verify that purchasing a suite booking qualifies add-ons only at its assigned location. Two booking locations track availability separately, including space used by tickets included in each booking.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Obtain a paid Beta order with one suite booking at each of two named locations for the same Event. The Organizer supplies the order ID, Event and location names, the included ticket counts and the exact add-on type and location for each booking. The saved upsell paths qualify the same add-on type at each booking’s own location. **Match source quantity** is off for these booking add-ons.
* Prepare two physical spots remaining at Location A after its included tickets and exactly one at Location B. At the start, the add-on has at least four in stock, the Event has room for at least four more tickets, and the ordinary Maximum purchase limit allows at least four. Use the original purchaser with an empty cart and no earlier add-on reservations.
* For the Engineering location comparison, require the independent-capacity and invalid-location result in web-app’s `apps/tickets/tests/api/user/baskets/test_historical_ticket_upsells.py`, `test_suite__two_issued_suites_and_forged_permission__independent_capacity`. Obtain separate pre/post reservation readbacks and the tighter ticket-type and Event cap results. Mark an unsupported comparison **Blocked**.

**Postconditions:**

* Capture availability and saved add-on rows by location. Remove the unpaid add-ons and confirm the original booking order remains available.

**Tags:** my-orders, assigned-seating

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the paid booking order from **My Orders** and choose **View add-ons**. Match each offer’s location name to the booked location. | Location A and Location B supplied with the order. | The two offers show the two booked locations separately and no unbooked location is available. |
| Select two add-ons at Location A. Try to select a third there, then add one at Location B and try increasing B again. | A = 2, B = 1. | Location A stops at two. Location B independently accepts one and blocks a second. The two locations’ saved quantities remain separate. |
| Choose **Continue to checkout** and verify the saved add-on quantities and locations in **Review**. Remove the add-ons without completing payment. | Compare to the recorded locations. | Review contains two add-ons for A and one for B and no duplicate included tickets. The unpaid selections can be removed. |
| Review separate Engineering booking results for an unqualified location, a tighter ticket-type inventory limit and a tighter Event limit. Match the original location and reservation before and after. | Vary one named limit at a time with physical capacity available | An unqualified location is rejected without changing the saved reservation. When a type or Event limit is stricter than location capacity, it caps the permitted Extras. |

**Engineering evidence:** [Two issued suites and independent location capacity](<../../../web-app/apps/tickets/tests/api/user/baskets/test_historical_ticket_upsells.py#L1457>) also asserts the server rejects a location absent from the qualification and keeps the valid reservation.

### SPT-5942: My Orders - Ticket Upsells - Restore booking capacity only when a ticket refund releases inventory

**Description:** Verify that booking inventory changes when the qualifying refund releases a ticket. A pending refund and a refund that only returns money leave the occupied spot in use.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

Run all four RefundChange values in both listed views, for eight runs.

| RefundChange | Prepared result |
| --- | --- |
| Pending | A standalone booking add-on’s refund is pending. Its ticket is still valid. |
| MoneyOnly | The refund is completed and the standalone booking add-on’s admission is still valid. |
| ReleaseAddOn | The standalone add-on’s ticket refund is completed and releases one spot. The booking still qualifies. |
| RefundBooking | The booking ticket has been refunded. Record the surviving valid standalone Extra and its separate **Order ID**, plus post-refund stock for that exact Event, ticket type and location. |

**Preconditions:**

* Use a fresh paid Beta order for each RefundChange value. Obtain the buyer, original order ID, Event and booking location, qualifying booking ticket reference, standalone extra ticket reference, and the amount of inventory available before the refund. Use a location with one spot remaining before the action and a ticket purchase maximum above two.
* A permitted Venue Employee or Engineering supplies the final or pending status of the exact refund, which ticket was affected, whether the ticket remains valid, and whether the original booking remains valid. For ReleaseAddOn, require a second distinct empty cart linked to the same valid booking, with both cart IDs established. Mark the dependent branch **Blocked** if the prepared refund state, separate cart identity or inventory proof is unavailable.

**Postconditions:**

* Record the original order ID, affected ticket and refund status, limits before and after, and any added or removed unpaid selection. Clear unpaid selections.

**Tags:** refunds, my-orders, assigned-seating

**Parameters:**
RefundChange: Pending, MoneyOnly, ReleaseAddOn, RefundBooking

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Match the order ID, affected ticket and RefundChange status to the prepared evidence. In the buyer’s **My Orders**, open the original order and select **View add-ons** if it appears. | Starting availability is one spot. | The order and affected ticket match the fixture. The selected refund state is established before measuring availability. |
| Try choosing up to three extras for the affected location. For RefundBooking, verify the surviving Extra on its distinct receipt and inspect the original order’s location offer after the page loads successfully. Treat a blank or failed load as inconclusive. | Use the originally booked location. | Pending and MoneyOnly still allow one spot. ReleaseAddOn allows exactly two. RefundBooking offers no extra from the refunded booking even when stock exists and the earlier standalone extra is still valid. |
| For ReleaseAddOn, leave both new units reserved in the first cart. In the second cart linked to the same booking, check the location and try one more. Compare both cart reservations before removing the test selections. | First cart holds the previous spare place and the one released place | Only one place was restored by the refund. A second cart cannot reserve it again while the first reservation is held. |

### SPT-5943: Dashboard - Ticket Upsells - Default Match source quantity to off and keep its saved value through edits

**Description:** Verify that an Organizer can leave **Match source quantity** off on a new upsell path, turn it on, and keep the saved choice after editing the description.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

* Use a Beta Organization with the **Upsells** tab available. Sign in as an Organizer allowed to manage the Event.
* Have one available source ticket and one ordinary unassigned add-on ticket type in that Organization. Their upsell pair does not already exist. Record the Event and both ticket type names.
* Require the omitted-option result in web-app’s `apps/tickets/tests/api/venue/upgrades/test_api_upgrade_path_configuration_admission.py`, `test_quantity_setting__defaults_off_and_roundtrips_only_on_upsell_paths`. The Dashboard description edit alone does not prove that an update which omits the option preserves it.

**Postconditions:**

* Record the path and its final setting. Retain or remove the test-only path within the approved fixture plan.

**Tags:** dashboard, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In the Dashboard, open **Events**, select the test Event, and open **Promote → Upgrades → Upsells**. Choose **Create** and verify **Path type** is **Upsell**, then select the From and To ticket types. | Source and add-on supplied in setup. | **Match source quantity** starts unchecked. |
| Choose **Create** without selecting **Match source quantity**. Open the saved path with **Edit**. | Use the same From and To. | The saved path reopens with the option off. |
| Turn **Match source quantity** on and choose **Save changes**. Reopen **Edit**, change only **Description**, save and reopen again. | Description such as “Beta quantity check”. | The new description is saved and **Match source quantity** remains on. |
| Turn the option off, save and reopen the same path. | Keep the same From and To. | **Match source quantity** is off on the saved path. |
| Review the focused Organizer API result for an unrelated edit where the quantity setting was omitted. Match the same enabled path and its later readback. | Named omitted-field regression result | The saved option stays on when the edit omits it. Mark this evidence check **Blocked** if only the Dashboard edit result is available. |

**Engineering evidence:** [Organizer path quantity round trip](<../../../web-app/apps/tickets/tests/api/venue/upgrades/test_api_upgrade_path_configuration_admission.py#L38>) covers keeping the setting when an update omits that field entirely.

### SPT-5944: Organizer API - Ticket Upsells - Reject Match source quantity on unsupported paths

**Description:** Engineering evidence check for path configuration. A replacement upgrade and an upsell to a seated ticket, package or waitlist ticket cannot use **Match source quantity**. A supported unassigned upsell can save it.

**Preconditions:**

* Use the isolated backend test fixtures in **test_api_upgrade_path_configuration_admission.py**, cases **test_quantity_setting__defaults_off_and_roundtrips_only_on_upsell_paths** and **test_quantity_setting__unsupported_target_shape__explicitly_rejected_without_changing_default**. They supply the authorized Organizer, existing path records and the unsupported targets.
* Retain the completed test report with the build revision and individual results for the replacement, seated, package, waitlist and supported ordinary variants. Mark a variant **Blocked** if the report lacks its saved-setting assertion.

**Postconditions:**

* Record the result for each path shape and the positive ordinary case. Local test fixtures are discarded by the runner.

**Tags:** api-testing, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Review results for the replacement path, seated target, package target and waitlist target. Check the validation and saved-path assertions. | Four separate incompatible fixtures. | Each incompatible configuration is rejected with the quantity setting still off on the saved path. |
| Review the positive configuration showing a new supported unassigned upsell created with the option on. Reopen that exact path in the fixture readback. | Ordinary upsell with the option enabled at creation | The new path saves with the option on. Mark creation **Blocked** if the report only enabled it as a later edit. |

### SPT-5945: Organizer API - Ticket Upsells - Restrict upsell paths to eligible events in an enabled Organization

**Description:** Engineering evidence check for the Organizer’s saved upsell paths. The Organization, selected Event and availability of the feature determine which paths can be configured.

**Preconditions:**

* Use isolated Organizer API fixtures with two synthetic Organizations. The Organizer can manage Events in only the first Organization. The tests supply one source Event, another Event in the first Organization, a target in the second Organization and a valid existing replacement upgrade.
* Use **test_api_upgrade_path_configuration_admission.py** and **test_upgrade_path_configuration_policy.py** for the feature-off, retained replacement and foreign-Organization validation results. Use **test_api_venue_based_upgrade_paths.py** for source-Event scope validation. Mark each branch **Blocked** if the report lacks the authorization context, input record and saved-path result.

**Postconditions:**

* Record the backend revision and separate results for wrong Organization, wrong source Event, feature off and ordinary replacement. Local fixture data is discarded by the runner.

**Tags:** api-testing, organizer, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Compare validation results and saved path lists for the two Organization and Event scope checks. | Foreign target and incorrect source Event, on distinct fixtures. | No path is saved outside the permitted Organization or source Event. |
| Review the feature-off results for upsell creation and edit, then the valid replacement control. | Isolated feature-off Organization. | Upsell configuration is declined. The ordinary replacement path remains available and its saved configuration is retained. |

### SPT-5946: Core - Ticket Upsells - Keep product add-ons and ticket upgrades available when ticket upsells are off

**Description:** Verify that disabling ticket upsells removes those offers from checkout and My Orders. The same customer journeys still support configured product add-ons, ordinary ticket checkout and ticket upgrades.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Obtain two approved Beta fixture states from the Organizer, one with ticket upsells enabled and one with them disabled. Use comparable published Events, with a public admission, a paid Premium replacement, one ordinary restricted ticket upsell and an eligible product add-on. Both add-ons are in stock and the two paths and product rules are already saved. Verify the feature state for each Organization.
* Use a signed-in Customer with an empty cart, a paid standard admission order for each fixture with no follow-up reservations, and an approved test payment method. Have the Organizer confirm that each product add-on is eligible both during checkout and from the paid order. Mark the comparison **Blocked** if either feature state or the product link is unconfirmed. For the original transition check, require an approved local or isolated feature-state fixture that can show the same Event, paid order and unpaid cart before and after an enabled-to-disabled change. Do not vary shared Organization settings.

**Postconditions:**

* Record both fixture states, the checkout and My Orders results, and the standard and upgraded purchase **Order IDs**. Retain both paid test orders and remove unpaid selections.

**Tags:** checkout, my-orders, products

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| On the enabled Event page use **Buy Tickets**, choose an admission, and open **Add-ons**. Clear the unpaid cart and open its paid order in **My Orders → View add-ons**. | Enabled fixture, exact Event and order supplied in setup. | The restricted ticket extra and product add-on appear in checkout and for the paid order. |
| Repeat checkout on the disabled Event, then clear that cart and open its paid order in **My Orders → View add-ons**. | Disabled fixture, matched Event and order. | The ticket extra is absent at both entry points and the eligible product add-on remains available. |
| In the approved isolated transition fixture, compare checkout and the same paid order after the feature changes. Reload both original pages. | Same Event, order and cart IDs before and after | The ticket offers disappear after reload and the Product stays eligible. If only paired copies are available, record the transition **Blocked** separately. |
| Start a new unpaid checkout on the disabled Event with one standard admission. In **Review**, use its **Upgrade** offer and complete the test payment. | Switch to the configured Premium replacement. | The upgrade saves and checkout issues one Premium admission on a paid order. |
| Start a separate checkout on the disabled Event with one Standard and leave the upgrade unselected. Record the total, pay and select **View order**. | One Standard paid directly. | A separate receipt shows **Paid** for the recorded total and issues one Standard. |

### SPT-5947: Web Box Office - Ticket Upsells - Complete an in-person sale of a Sellers only ticket without qualifying admission

**Description:** Verify that an authorized Web Box Office employee can issue a **Sellers only** ticket on its own, while an ordinary customer cannot select it on the public Event page without qualifying admission.

| Platform | View |
| --- | --- |
| WebBoxOffice | Desktop |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event and a **Sellers only** ticket with a saved upsell path from one distinct admission type. Give the employee **Use Box Office**, access to that ticket type, and the approved test sale or complimentary transaction permission. Have the Organizer provide the Event, ticket name, exact supported payment control label and independently expected paid or complimentary amount. Use a test buyer and separate employee and public buyer sessions.
* Confirm the Customer has an empty cart, no qualifying paid order, and no voucher, hold or seller access to the ticket. Keep stock available after the staff transaction so the public comparison does not rely on a sold-out ticket.

**Postconditions:**

* Record the staff order ID, settled amount and issued ticket. Clear the public comparison cart if one was started.

**Tags:** box-office, employee-permissions, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the Venue Employee, open **Box Office → Sell** for the Beta Organization, find the test Event, and add only the **Sellers only** ticket. Proceed to checkout. | One restricted ticket. No qualifying admission. | The employee can select it, and checkout contains one ticket for the selected Event. |
| Record the displayed Box Office checkout total and complete the sale for the test buyer using the assigned payment option. Reopen the resulting **Transactions** record and verify issuance on the order. | Use only the approved settlement option and recorded amount. | The saved transaction total matches the expected amount. Exactly one restricted ticket issues to the intended buyer. |
| In the ordinary public session, open the same Event and select **Buy Tickets**. Check the tickets available directly from the Event. | Use the public buyer with no qualifying admission. | The **Sellers only** ticket cannot be selected directly by that buyer. |

### SPT-5948: Public Checkout - Ticket Upsells - Block purchase of unavailable add-ons and allow removal

**Description:** Verify that an add-on saved before its qualifying path is removed or its sale ends cannot be increased or paid for in a new attempt. The customer can still remove it from the cart.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

Run both AvailabilityChange values in both listed views, for four runs.

| AvailabilityChange | Prepared change |
| --- | --- |
| PathRemoved | The Organizer removes only the add-on’s qualifying upsell path on the isolated Event. |
| SaleEnded | The target ticket’s scheduled sale ends, while the source admission stays on sale. |

**Preconditions:**

* Use a fresh signed-in Customer cart in Beta for each AvailabilityChange value. The Organizer supplies the public Event, eligible admission, restricted add-on, path and sale state. Verify **Match source quantity** is on, the admission quantity is at least three and the add-on has stock and a purchase maximum above two before the change.
* Save the two add-ons before payment starts. Keep one independently eligible unrelated ticket or Product in the same cart. Record its quantity and reservation reference for the cleanup comparison. Obtain Engineering evidence for the cart reference and that no payment attempt exists. Opening a payment step can start an attempt. If an attempt already exists, use another cart.
* Obtain saved Organizer evidence that the selected change applied to the exact path or ticket type and time. Mark the relevant branch **Blocked** if that change or the pre-payment evidence cannot be established.

**Postconditions:**

* Record the cart reference, exact change and time, rejection and successful cleanup. Clear leftover unpaid selections. Retain the proof that no new test payment was created.

**Tags:** checkout, cart, payment

**Parameters:**
AvailabilityChange: PathRemoved, SaleEnded

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Keep the customer’s saved cart open while the Organizer confirms the selected change. Record the existing admission and add-on selections. | At least three admission tickets and two saved add-ons. | The original page has the two saved add-ons and the selected change is documented for the exact target. |
| Try to increase the add-on quantity. With the old selection still present, try proceeding to the normal payment step. Match the result to the cart’s test-provider evidence. | Attempt a third add-on and a new payment start. | The increase does not save and the now unavailable selection cannot start a payment. No new provider attempt or order is created. |
| For SaleEnded, reduce the selected add-on from two to one. Wait for the save and reload. | Ended target sale, unchanged admission. | The saved add-on quantity becomes one. |
| For either change, select **Remove** in **Review** on the remaining add-on and reopen the original cart. | Keep admissions and unrelated items. | The add-on can be removed. Other cart items and quantities stay saved. |

### SPT-5949: Checkout API - Ticket Upsells - Reject ineligible add-ons and quantities above the qualifying ticket limit

**Description:** Engineering evidence check for checkout validation. The server enforces the qualifying ticket count and direct add-on eligibility even when a request reaches it without the storefront’s quantity controls.

**Preconditions:**

* Use the isolated authenticated purchaser and basket fixtures in **test_api_ticket_upsells.py**. Obtain the report for the one-source quantity ceiling, server-calculated upgrade eligibility, duplicate source-row counting and atomic no-qualifier tests. Use the historical add-on chaining eligibility report in **test_historical_ticket_upsells.py** for the direct qualifying-path rule.
* The evidence identifies the valid basket’s admission, add-on and reserved quantities before each negative attempt, and the saved basket or reservation readback afterwards. Mark any absent assertion **Blocked**.

**Postconditions:**

* Record the backend revision and outcome of each validation category. Retain the before and after quantities in the local test report.

**Tags:** api-testing, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Review the quantity, upgrade eligibility and duplicate source-row results against the original valid basket. | One qualifying admission, sufficient stock, known one-unit limit. | The over-limit check returns HTTP 400, a saved source contributes once and upgrade eligibility does not grant additional units. No excess reservation is committed. |
| Review the absent-source and indirect-path results, including the saved basket and inventory assertions. | Isolated negative fixtures. | Only an eligible direct source qualifies the add-on. The rejected changes leave valid saved selections and inventory intact. |

### SPT-5950: Checkout API - Ticket Upsells - Reserve the final unit of allowance or stock in only one competing cart

**Description:** Engineering concurrency evidence for two different boundaries. Simultaneous checkouts cannot spend the same order’s last add-on unit or reserve the last ticket in stock twice.

**Preconditions:**

* Use a local integration runner with independent database connections and coordinated requests. For the allowance report, use the same buyer’s paid order, one remaining shared unit, two distinct linked carts and ample available add-on stock. Use **test_ticket_upsell_quantity_transactions.py**, **test_separate_baskets__order_allowances__serialize_without_cross_order_consumption**, for the order-scoped contention evidence.
* For the inventory report, use two different buyers with their own eligible sources and one available target ticket. Use **test_ticket_upsell_stock.py**, **test_distinct_qualifying_paths__concurrent_last_ticket__only_one_reservation_commits**. Evidence must identify both starting carts, independent connections, the competing operations and final counts. Mark the relevant branch **Blocked** without that evidence.

**Postconditions:**

* Record both results, winning reservation count and each losing cart’s final contents. Discard the runner’s local fixtures.

**Tags:** api-testing, basket, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Read the simultaneous reservation results for the one remaining order unit. Compare both carts with the original order and final reserved quantities. | One order unit, sufficient stock. | Exactly one reservation commits. The competing save rejects after the winner takes the last unit, and its cart has no excess reservation. |
| Read the last-stock competition result and final quantity. Compare the losing cart with its saved starting selection. | One remaining ticket, two independently eligible buyers. | Exactly one ticket is reserved. The losing cart keeps its previous valid contents. |

### SPT-5951: Public Checkout - Ticket Upsells - Keep carts independent as paid tickets are issued

**Description:** Engineering evidence check for checkout and ticket issuance. While one paid order is waiting for its tickets, another checkout can still buy its own qualifying add-ons. Issuance does not duplicate eligibility or debit.

**Preconditions:**

* Use **test_api_ticket_upsells.py**, **test_limited_upsell__paid_unissued_pair__independent_purchase_and_completion_replay** and **test_limited_upsell__paid_issuance_transition__no_double_credit_or_surplus**. These local fixtures use one buyer with two independent carts, each with its own qualifying admissions and limited add-ons, and allow issuance to be held or advanced.
* Obtain the build revision and evidence for paid unissued, admission issued first, add-on issued first and completed states. It must identify each cart and order, issued counts and remaining allowance. Require separate repeat-completion evidence after each partially issued state. The existing unissued replay and partial-issuance isolation results prove different assertions. Mark partial replay **Blocked** if its exact result is unavailable.

**Postconditions:**

* Record both order references, the observed issuance sequence and the final ticket counts. Discard the local fixtures.

**Tags:** checkout, post-purchase, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Review checkout results where order A is paid but unissued and cart B completes payment using its own admissions. | Same buyer, separate carts and orders. | B pays successfully while A is unissued. Each checkout uses its own qualifying tickets. |
| Compare the admission-first and add-on-first results. Check final issued counts and allowance after completion is processed again. | Separate fixture per issuance order. | Neither incomplete order creates extra allowance for another cart. The expected tickets issue once, and repeat completion does not increase the counts. |

### SPT-5952: Public Checkout - Ticket Upsells - Block a new payment when reserved add-ons lose eligibility

**Description:** Engineering evidence check for the first payment attempt. Losing all qualification or falling below the reserved quantity blocks a new payment while the buyer can still remove the unpaid add-on.

**Preconditions:**

* Prepare independent Beta test or local integration fixtures with a recorded paid order and a linked unpaid cart. In the ordinary-ticket fixture, two issued admissions support two saved restricted add-ons. Use one run with a single admission invalidated and one with both invalidated. **test_historical_ticket_upsells.py** and **test_historical_ticket_upsell_payment.py** supply baseline quantity and lost-qualification evidence.
* For each package fixture, the paid order contains one selectable Day 1 admission and one valid Day 2 admission. Their restricted extras have separate paths. Use the original **My Orders → View add-ons** entry to save one Day 1 Extra, then keep that cart open until the confirmed Day 1-only change. Verify reserving the Extra leaves the paid order and issued admissions unchanged. Run on a fresh order and cart for each confirmed Day 1-only change: accepted transfer, completed refund, and completed void. Use an independently transferable or adjustable Day 1 child and preserve Day 2. Mark a branch **Blocked** if the exact child-only change cannot be supported by an authorized fixture.
* Record the original order ID, affected issued ticket, linked cart reference and a pre-change provider check showing no initialized payment attempt. Merely stopping before the **Pay** button does not establish this. Obtain Engineering or approved test-provider evidence for the before and after payment attempt, charge, order and issuance records.

**Postconditions:**

* Record the rejection, final cart, and absence of new payment and order artifacts for each variant. Remove the invalid unpaid selection. Retain the original test order and the status of the unaffected Day 2 ticket where applicable.

**Tags:** checkout, payment, packages

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Review the saved cart and completed eligibility change in each fixture before its first payment attempt. | One ordinary qualifier lost, all ordinary qualifiers lost, or the only qualifying Day 1 child lost. | In the quantity branch one valid admission remains. In the complete-loss branches none remains for the selected add-on. The unpaid selection stays saved before validation. |
| For ordinary tickets, review the first purchase API result for the unchanged saved cart. For the daily package, review normal payment starting on the still-open cart before refresh or removal. Compare provider and order evidence for both paths. | Separate fresh cart for each variation. | The payment start is rejected with a qualifying-ticket message. No new provider attempt, charge, order or issued add-on exists. |
| Review cleanup and reopen the original order’s **View add-ons** result for the package variants. | Remove only the invalid unpaid extra. | The invalid extra is removable and any other valid cart items are retained. Day 1 is unavailable and Day 2 remains eligible subject to stock. |

### SPT-5953: Public Checkout - Ticket Upsells - Retry an eligible payment without creating another charge

**Description:** Engineering payment-retry evidence. One already exposed payment attempt can retain its existing reservation when qualification survives. A fresh attempt still requires current eligibility.

**Preconditions:**

* Use the isolated provider fixtures in **test_historical_ticket_upsell_payment_intent.py**, **test_limited_retry__remaining_source_still_qualifies__reuses_exposed_reservation**. Supply two issued admissions, two reserved add-ons and an existing exposed test payment attempt. Match its amount, currency, identifier and linked cart before invalidating one admission.
* Obtain a separate result for the unchanged retry, replacement or cancellation, changed amount, and total loss of qualification. Evidence includes remaining qualifying tickets and test-provider attempt and charge counts. Mark a branch **Blocked** without both the initial and final provider state.

**Postconditions:**

* Record the original and resulting payment attempt references and charge counts by branch. Discard local runner fixtures. Release any separately approved unpaid test reservation.

**Tags:** checkout, payment, api-testing

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Read the unchanged retry result for the exact exposed attempt while one qualifying admission remains. | Same amount, currency and attempt identity. | The valid retry can reuse the existing reservation and neither a second attempt nor a duplicate charge is created. |
| Review the separate reset fixtures for a canceled or replaced attempt and for an altered amount. | One valid admission remains for two selected extras. | Current quantity is checked for a fresh payment attempt and the invalid selection is rejected. |
| Review the unchanged retry after all qualifying admissions are invalidated. | Existing attempt, no qualification. | The retry is rejected for loss of qualification and no new provider attempt is created. |

### SPT-5954: Public Checkout - Ticket Upsells - Keep one order and one set of tickets when payment confirmation repeats

**Description:** Engineering evidence check for repeated payment completion. A successful payment stays tied to one order and the expected issued tickets, including when the upsell path changes after payment.

**Preconditions:**

* Obtain local integration or approved test-provider evidence for a paid upsell checkout with a trusted success result, provider charge reference, order ID and expected admission and add-on quantities. Keep distinct fixtures for ordinary repetition and path removal after payment.
* **test_api_ticket_upsells.py** covers repeat issuance, trusted paid recovery and return of the existing payment after path removal. To assert end-to-end duplicate-charge protection, require provider and ledger evidence across actual repeated completion for that fixture. Mark that evidence check **Blocked** if only issuance or recovery assertions are available.

**Postconditions:**

* Record the payment and order references, original and final charge counts, and issued ticket counts by type and completion variant. Local integration fixtures are discarded by the runner.

**Tags:** payment, orders, post-purchase

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Compare the paid checkout’s completion result with its repeated success result. Match the provider charge, order ID and issued ticket quantities. | One successful payment for the recorded cart. | Repeated completion produces no new charge or order and does not issue extra copies. |
| Review the fixture where the path disappears after payment succeeds. Check the paid attempt and fulfillment records across the repeated completion. | Path change follows provider success. | The existing payment is honored and the intended tickets issue once, without a second charge or loss of fulfillment. |

### SPT-5955: Core - Ticket Upsells - Keep regular checkout and waitlist reservations working alongside upsell changes

**Description:** Engineering concurrency evidence. Ordinary purchases, waitlist restoration and changes to the source quantity setting must leave saved carts, payment and stock consistent while another request is saving an upsell.

**Preconditions:**

* Use **test_ticket_upsell_quantity_transactions.py** in the local integration runner with separate database connections and controlled transaction timing. The runner prepares an eligible restricted add-on, a capped Event and distinct carts for the ordinary purchase, waitlist restoration and configuration-change branches.
* Obtain reports for the same buyer’s purchase and upsell save, the waitlist restoration and ordinary save, and an in-flight unrestricted save while **Match source quantity** is enabled and a later limited save arrives. Each report needs before and after reservation counts and the final status of both operations. Mark an unobservable branch **Blocked**.

**Postconditions:**

* Record each result, final cart and stock counts, and any resulting order. Discard the local fixtures.

**Tags:** api-testing, waitlists, checkout

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Review the overlapping ordinary purchase and limited basket save for the same buyer and Event. | Two distinct carts and independent connections. | Both operations finish without deadlock, duplicate payment or partial reservation. |
| Review the native waitlist inventory restoration alongside an ordinary basket save. | Separate waitlist and ordinary checkout fixtures. | Both operations finish. The restored unit is reserved to the waiting cart, which keeps its waitlist identity without entering the upsell-allowance lock path. The ordinary save retains its own valid selection. |
| Review the result when the Organizer’s quantity setting changes with a save already in progress and another save arriving later. | Unrestricted save first, setting enabled, later write. | The later save waits for the earlier transaction and revalidates with the committed setting. No units above the new allowance are saved. |

### SPT-5956: Checkout API - Ticket Upsells - Return exact add-on limits in cart details and an empty limit map in the cart list

**Description:** Engineering evidence check for two checkout API responses. Individual cart details state the exact add-on limits. The cart list leaves that map empty, while checkout still enforces the limits.

**Preconditions:**

* Obtain the local backend results from **test_api_ticket_upsells.py** for **test_list__limited_upsells__does_not_calculate_checkout_quantity_limits**, the two-source absolute cap and sibling limits. The report must identify the same authenticated buyer’s list and cart details, with two sibling extras and a concrete case where one has a positive maximum and the other has an explicit zero.
* Use the authoritative save and payment-admission report for an order whose allowance has been exhausted. It must show the saved quantities before and after rejection. Mark the branch **Blocked** if the exact cap or rejection is absent from the evidence.

**Postconditions:**

* Record the backend revision, cart reference, list and detail results, and the validation result.

**Tags:** api-testing, basket

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Compare the basket-list entries with detail for the same saved cart. Record the map and the two extra maximums. | Positive and zero maximums in the same run. | The list has `ticket_upsell_quantity_limits` equal to `{}`. Detail reports the expected maximum for the permitted extra and an explicit zero for the exhausted sibling. |
| Review authoritative save and payment admission for the over-limit selection, comparing the cart and payment result with the known fixture. | The cart’s saved allowance is fully used. | A new over-limit selection cannot save or pay. The preceding valid basket and inventory are preserved. |

### SPT-5957: My Orders - Ticket Upsells - Use the add-on allowance once after connecting a guest order

**Description:** Verify that a guest purchaser can connect a paid order to their Showpass account and use the original admission to buy an add-on once.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event with guest checkout available. The Organizer provides the public Event page and two ticket names, one public admission and one ordinary paid **Sellers only** add-on in stock. The admission has a saved **Upsell** path to the add-on with **Match source quantity** on. The add-on has at least two tickets available and a purchase maximum above one.
* Use a synthetic email inbox and matching Showpass account without earlier purchases for this Event. Start signed out with an empty cart. Use the approved test payment method for both orders. Keep the guest receipt link in the approved evidence location. Use a second test buyer who owns a separate paid order for one matching admission and has no add-ons reserved or purchased, to compare independent eligibility.

**Postconditions:**

* Record the original and add-on order IDs and the owner of each order. Remove any unpaid selections. Retain both paid test orders.

**Tags:** my-orders, guest-user, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| On the public Event page choose **Buy Tickets** and buy one admission as a guest using the synthetic email. Select **View order** on confirmation and record the order ID. | One admission and zero add-ons. | A guest order issues one admission and provides a way to connect the order to a Showpass account. |
| From the guest order, use **Login** with the matching email. If the page still shows **Connect account**, select **Confirm connection**. Open **My Orders** with the same account and find the recorded order ID. | Same email as checkout. | The original paid order is under this account and still contains one issued admission. |
| On that order choose **View add-ons**, select one add-on and try to increase it to two. Choose **Continue to checkout**, verify Review contains only the add-on, record the total and pay. Select **View order** and record the follow-up **Order ID**. | One add-on in a new order. | Only one unit is allowed. The distinct follow-up order contains one issued add-on and shows **Paid** for the recorded total. |
| Reopen the original order in **My Orders**. When the order loads successfully, check **View add-ons** if it appears. A failed load is inconclusive. As the other buyer, open only that buyer’s prepared paid order and try selecting one add-on without paying. | Match each order ID to its buyer. | The guest-claimed order cannot buy a second extra and retains its original admission. The other buyer can still select one on their own paid order. |

### SPT-5958: Dashboard - Ticket Upsells - Save two distinct upsell paths alongside one replacement upgrade

**Description:** Verify that a ticket type can have two different upsell destinations alongside its single replacement upgrade. Duplicate paths do not alter the saved configuration.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

* Use the Organizer Dashboard in a Beta Organization with **Upsells** available and permission to manage an isolated Event. Use a source admission, its saved upgrade destination, a second eligible replacement destination, and two distinct ordinary add-on ticket types. The Organizer provides the Event and exact ticket names.
* The test Event has one existing **Upgrade** path from the source and neither proposed **Upsell** path. All ticket types are available to configure in the same Organization. Require a verified second replacement destination selectable for a comparable source without an existing replacement. A missing or ineligible destination cannot establish duplicate-path protection.
* Require the backend duplicate-pair and second-replacement results from `test_configure__venue_enabled__allows_distinct_upsells_and_preserves_omission` in web-app’s `apps/tickets/tests/api/venue/upgrades/test_api_upgrade_path_configuration_admission.py`. Record the saved path count after both rejections.

**Postconditions:**

* Record the three saved paths and the outcomes of both duplicate attempts. Retain or remove only the isolated test paths as approved in the fixture plan.

**Tags:** dashboard, organizer, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Events → [test Event] → Promote → Upgrades** and confirm the original replacement from the source admission. Switch to **Upsells**, choose **Create** and save the source-to-first-add-on path. Repeat for the second add-on. | Same source, two distinct upsell destinations. | Both new upsell paths are saved. The original upgrade is still shown under **Upgrades**. |
| From **Upsells**, try to create the exact first path again. Reopen the list. | Same From and To as the first saved upsell. | The duplicate pair is unavailable to save or is rejected. The list still shows exactly two upsells for the source. |
| From **Upgrades**, try to create a second replacement for the same source using the other replacement destination. Reopen both lists. | Same source, distinct eligible replacement destination. | The second replacement is unavailable to save or is rejected. The original replacement and both distinct upsells remain saved. |
| Review the named Organizer API regression for the duplicate upsell pair and second replacement. | Matching valid path shapes | Both server-side duplicate attempts reject. The saved list still contains exactly one replacement and two upsells. If the evidence is unavailable, mark server enforcement **Blocked** even when the UI hides a choice. |

**Engineering evidence:** [Distinct paths and duplicate rejection](<../../../web-app/apps/tickets/tests/api/venue/upgrades/test_api_upgrade_path_configuration_admission.py#L124>)

### SPT-5906: Public Checkout - Ticket Upsells - Share the admission limit across add-ons and restore it on removal

**Description:** Verify that two ticket add-on types share the quantity of qualifying admission in a new checkout. Removing an add-on makes one unit available again after the cart saves.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| AdmissionCount | Select | Expected |
| --- | --- | --- |
| Two | 2 Standard | Splits of 2 A, 1 A + 1 B, and 2 B all save. The third unit is blocked. Run the removal and re-selection steps. |
| Three | 3 Standard | Select 2 A + 1 B. The fourth unit is blocked and three remains saved after reload. Skip the two-admission removal steps. |

Run each admission count in a fresh cart on each listed view, for four runs.

**Preconditions:**

* Use a published Beta Event with an on-sale, unassigned Public admission called Standard for this run. Verify three can be selected.
* Use two on-sale, published unassigned **Sellers only** tickets called Extra A and Extra B. Each has at least four available tickets, **Minimum purchase limit** one, and **Maximum purchase limit** at least four.
* In the Organizer Dashboard, open the Event’s **Promote → Upgrades → Upsells**. Verify the saved Standard-to-A and Standard-to-B paths both have **Match source quantity** selected.
* Use a regular customer account with an empty cart and no previous purchases or reservations for these tickets.

**Postconditions:**

* Remove the unpaid extras before removing Standard. Reload and confirm the cart is empty.

**Tags:** public, checkout, tickets

**Parameters:**

AdmissionCount: Two, Three

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event and select **Buy Tickets** or **Find Tickets**. Select the Standard quantity for this run and choose **Checkout**. | 2 or 3 Standard | The selected admission quantity is in the new cart. |
| In **Add-ons → Complete your experience**, use the quantity controls to save each split for the selected run. Wait for each save. | Splits in Description | Each split saves at the stated total. |
| After each saved split, try increasing both Extras. Check the saved editable rows in Cart and **Review** and then reload. If a required editable quantity control is missing, treat that surface check as inconclusive. | Attempt a third unit with Two or a fourth with Three. | The extra unit cannot be saved. The cart and reloaded Review show the selected limit total. |
| For Two, return to **Add-ons** and set one of each Extra. Confirm neither can increase in Cart and **Review**. In Review select **Remove** on B and confirm **Remove**. Increase A to two after the save. | 1 A + 1 B → 1 A → 2 A | B disappears and A can reach two. |
| For Two, remove the two Extra A from Review. Reopen **Add-ons** and select one of each Extra again. | 0 A + 0 B → 1 A + 1 B | Both offers can be selected again from zero. |

### SPT-5909: Public Checkout - Ticket Upsells - Preserve the valid cart when reducing original or upgraded admission

**Description:** Verify that decreasing or removing qualifying admission cannot leave more add-ons than the remaining admission allows. Reducing add-ons first lets the admission decrease save.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| AdmissionPath | Starting setup in checkout |
| --- | --- |
| Standard | Select 2 Standard, add 2 of Extra A, and leave Standard in the cart. |
| Upgraded | Select 2 Standard and 2 of Extra A, then use **Upgrade** in **Review** to replace both Standard with Premium. |

Run each admission path on each listed view, for four runs.

**Preconditions:**

* Use a published Beta Event with at least two available tickets in each unassigned Public admission type used by the run. Standard is on sale. For Upgraded use an on-sale Premium with a higher price and a saved Standard-to-Premium replacement under **Promote → Upgrades → Upgrades**.
* Extra A and Extra B are published, on sale, unassigned and **Sellers only**, with stock and purchase maximums of at least three.
* In **Promote → Upgrades → Upsells**, verify Standard has saved paths to A and B with **Match source quantity** on. For Upgraded, verify the same two paths from Premium.
* Start in an empty cart as a regular customer.
* For the one-save removal check, require a focused local run of `test_update__final_root_set__either_root_qualifies_and_last_removal_is_atomic` in web-app’s `apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py`. Match the selected admission and Extra before the save and their absence after it.

**Postconditions:**

* Remove the last Extra before removing the last qualifying admission. Reload and confirm empty cart. The cart remains unpaid.

**Tags:** public, checkout, tickets

**Parameters:**

AdmissionPath: Standard, Upgraded

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event. Select **Buy Tickets** or **Find Tickets** and add two Standard. In **Add-ons**, select two Extra A and choose **Continue** to open **Review**. | 2 Standard, 2 A | Review shows both quantities of two. |
| For Upgraded, use **Upgrade** on Standard. Wait and reload Review. Try adding an Extra B in **Add-ons**, then return to Review. | Replace both Standard with Premium. | Review shows 2 Premium and the same 2 Extra A, with Standard absent. An Extra B cannot be added. |
| In Review try decreasing the admission to one while Extra A is still at two. Reload Review. | 1 admission requested, 2 A unchanged | The invalid change cannot be saved. Two admissions and two Extra A remain. |
| Decrease Extra A to one, then decrease admission to one after the Extra save. Try adding a second Extra A or a first Extra B. | 1 admission, 1 A | Both quantities save. Both attempted increases are blocked at the new limit of one. |
| On the last admission, select **Remove** and confirm. Leave the Extra selected and reload. | Try removing admission only. | The last admission cannot be removed with one dependent Extra still selected. The saved cart remains at one of each. |
| Review the named Engineering result for removing the final admission and Extra together in one saved change. | Same qualifying pair before the joint removal. | Both rows are gone after the one save. Mark joint removal **Blocked** without the exact saved result. |

**Engineering evidence:** The [last-source removal regression](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L1467>) supplies the separate joint-removal check. Require a focused result showing both selections disappear in a single saved change. Ordered browser removal alone does not prove that check.

### SPT-5910: Core - Ticket Upsells - Keep new checkout limits separate from paid-order add-on limits

**Description:** Verify that a new public checkout and a directly purchased order each have an independent ticket add-on limit. The same customer can buy the balance on the paid order after emptying the ordinary cart.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| DirectPurchase | Issued original order | New admission quantity and expected cap | Balance available on the original order |
| --- | --- | --- | --- |
| StandardOne | 2 Standard + 1 Extra A | 1 Standard, cap 1 | 1 |
| StandardTwo | 4 Standard + 2 Extra A | 2 Standard, cap 2 | 2 |
| PremiumTwo | 4 Premium + 2 Extra A | 2 Premium, cap 2 | 2 |

Run each direct purchase variant on each listed view, for six runs. Select the listed admission directly during fixture preparation.

**Preconditions:**

* Use an on-sale, published Beta Event. Standard and Premium are the on-sale Public unassigned admission types used for the selected variant. Record the Event link and the exact ticket names.
* Extra A and Extra B are paid, on sale, published unassigned **Sellers only** types in the same Organization. Verify each has at least four available and a **Maximum purchase limit** of at least four after the original order has issued.
* In **Promote → Upgrades → Upsells**, verify both saved paths from the selected admission to the two Extras have **Match source quantity** on.
* Start in the same regular customer account that owns the issued original order. Record its **Order ID** and order details link, and confirm its issued quantities match the variant. Start with no active held extras and an empty cart. Use the approved Beta payment method for the follow-up purchases.

**Postconditions:**

* Keep the original receipt and Extra-only receipts with the checkout totals and the final remaining quantity on the original order.
* Clear any unpaid extra before clearing its qualifying admission.

**Tags:** checkout, my-orders, tickets

**Parameters:**

DirectPurchase: StandardOne, StandardTwo, PremiumTwo

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the original buyer, open the public Event and select **Buy Tickets** or **Find Tickets**. Inspect the ordinary list before selecting the admission, then add the new admission quantity. | Use the direct-purchase variant. | The ordinary selector omits the two restricted Extras. Only the new admission quantity starts the cart. |
| In **Add-ons**, select one Extra A from zero and remove it. Select Extra B from zero up to the new cart’s cap and try adding another Extra. Check the saved quantities and any available increases in Cart and **Review**, then reload. | New cap from Description | Both offers work from zero. The cap applies on Add-ons, Cart and Review. The saved total reflects only the new admissions and cannot increase past that cap. |
| In Review remove all Extras, then all admission. Confirm each removal and reload checkout. Return to the same Event’s ordinary ticket selector with the same account before opening the paid order. | Leave the new cart unpaid. | The fresh cart is empty. The restricted Extras remain unavailable from the ordinary Event selector without qualifying admission. |
| Open the saved original order link under **My Orders**, match its **Order ID**, then select **View add-ons**. Select one Extra B. Use **Continue to checkout** and confirm Review contains one Extra B. Record the total, pay once, and select **View order**. | One Extra B | A separate order shows one issued Extra B and the recorded **Paid** amount. The original admissions are absent from the new receipt. |
| Reopen the original order by ID. For StandardTwo or PremiumTwo, select one Extra A in **View add-ons**, try to increase either Extra, then use **Continue to checkout**. Record the total before paying, record the new receipt and reopen the original again. If **View add-ons** appears on the original, wait for it to load and try increasing either Extra. | One additional Extra A for the two-unit variants | In either two-unit run, only one unit can be selected after the first purchase and the new receipt lists one issued Extra A at its checkout total. After the final purchase, **View add-ons** is absent or no Extra can be increased on the successfully loaded add-ons page. |

### SPT-5911: My Orders - Ticket Upsells - Deduct a purchased add-on only from the order it came from

**Description:** Verify that paying for the last ticket add-on from one receipt does not change the balance on another receipt or a new checkout owned by the same customer.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event with on-sale, unassigned Public Standard admission and on-sale, published unassigned **Sellers only** Extra A and Extra B. Keep stock and purchase maxima above two, including after the purchase.
* Under **Promote → Upgrades → Upsells**, verify Standard is saved to both Extras with **Match source quantity** on.
* For the same regular customer, prepare two issued orders. Order A has two Standard and one Extra B. Order B has two Standard and no Extras. Record both **Order IDs** and details links.
* Start with an empty cart and no active Extra reservations. Use the approved Beta payment method. Use a verified clean cart context for each paid-order comparison.

**Postconditions:**

* Keep Order A, Order B and the follow-up receipt IDs, the checkout total and proof of the three independent limits. Remove unpaid reservations from the verification carts.

**Tags:** my-orders, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Before paying on A, open Order B by its saved **Order ID** in **My Orders**. Save one of each Extra, confirm a third is blocked, and clear the unpaid selections. | Order B before A’s purchase | B has two units before A spends its balance. |
| Open Order A by its saved **Order ID** in **My Orders**. Select **View add-ons**, choose one Extra A and try increasing either Extra after the save. | 1 A against Order A | The original Order A permits one shared unit. |
| Select **Continue to checkout**. Confirm Review shows one Extra A only, record the total and pay once. Open **View order**. | One paid A | A new **Order ID** shows one issued Extra A and the matching **Paid** amount. |
| Reopen Order A by ID after the payment. After the order and any available add-ons page load, try to add an Extra if the offers display. | Order A | The original admissions remain on A. **View add-ons** is absent or neither Extra is available to select on the successfully loaded add-ons page. |
| Return to the public Event. Start ordinary checkout with one new Standard and select one Extra. Try adding another, then remove the Extra before removing Standard. Reload checkout. | Fresh cart, 1 Standard | The fresh cart allows one Extra. After cleanup it is empty. |
| Open Order B by its saved **Order ID**, choose **View add-ons** and add one of each Extra. Try to increase either, then remove both unpaid selections. | Order B, 1 A + 1 B | Order B permits its own two units, independent of A. |
| In a clean cart context, reopen and reload Order A by its recorded **Order ID** after checking B and the ordinary cart. | Same Order A after the comparisons | The original Order A still has zero remaining Extras after successful load. |

### SPT-5912: My Orders - Ticket Upsells - Share and restore one order’s reserved allowance across carts

**Description:** With engineering-prepared separate carts, verify that a saved unpaid add-on reservation reduces the available units on the same order. Another order and ordinary checkout keep their own limits.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| OrderAdmission | Issued tickets on Order A |
| --- | --- |
| Standard | 2 Standard selected directly through public checkout |
| Upgraded | 2 Premium issued after replacing 2 Standard through **Upgrade** in checkout |

Run both variants in both listed views, for four runs. Use a separate Order A in each run.

**Preconditions:**

* Use a published Beta Event with the selected on-sale Public admission and two on-sale unassigned **Sellers only** Extras. Keep at least three additional Extra units available after the first cart reserves two. The ordinary purchase maximum stays above two. In **Promote → Upgrades → Upsells**, verify each admission used in the run has two paths with **Match source quantity** on.
* The same regular customer owns issued Order A with the selected two admissions and issued Order B with one Standard. Both orders have zero paid Extras. Verify both **Order IDs** in **My Orders**.
* Engineering supplies two confirmed distinct empty carts linked to Order A and an independent comparison session for Order B and ordinary checkout. The run record identifies each test session, cart ID and linked Order ID. Keep the test customer the same. If cart identities, links or independence cannot be confirmed, mark the cross-cart checks **Blocked**.

**Postconditions:**

* Keep the cart IDs and the saved quantities before and after release. Clear all unpaid test selections in their own carts.

**Tags:** my-orders, checkout, basket

**Parameters:**

OrderAdmission: Standard, Upgraded

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In the first prepared Order A session, open Order A and select **View add-ons**. Add one of each Extra and let both selections save. Leave them unpaid. | Order A, first cart, 1 A + 1 B | The first cart has two held Extras. |
| In the second session, reload Order A and match its **Order ID**, both saved cart IDs and their linked Order IDs. On the successfully loaded page, attempt to add a unit if the offers are shown. | Order A, second cart | The first cart still reserves two and the second reserves zero. The second cannot add another unit. A blank or failed load is inconclusive. |
| In the comparison session start ordinary checkout with one new Standard. Choose one Extra, try a second, then remove the Extra before Standard. Confirm the cart is empty and open Order B. Select **View add-ons**, try one Extra then a second, and remove the selection. | Ordinary cart and Order B | Each can select its own one Extra while Order A holds two in the first cart. Neither can select a second. |
| In the first cart, remove both Extras and verify the empty save. Reopen Order A in the second session. Match the **Order ID** and cart ID after reload, select two combined Extras and attempt a third. | Order A, release the first cart then reload the second cart | The first cart reserves zero. The second saves the restored two and blocks a third. |
| In the second cart, remove both unpaid Extras. Confirm the saved empty cart is still attached to Order A. Reload using the same cart ID, select two again and attempt a third. | Order A, second cart after release | A’s two units return after release, survive the empty-cart reload and still block a third. B’s units remain separate. |

### SPT-5913: My Orders - Ticket Upsells - Restore allowance when an expired reservation releases inventory

**Description:** Engineering-assisted regression on an issued order. A pending add-on hold whose deadline has passed still uses the order’s allowance until the expiry process releases the inventory.

**Preconditions:**

* Use the configured local `web-app` test database and the focused regression `UserBasedTicketBasketViewSetHistoricalUpsellsTestCase.test_quantity_limit__elapsed_reservation_counts_until_native_expiry` in `apps/tickets/tests/api/user/baskets/test_historical_ticket_upsells.py`.
* Confirm the test fixture provides one issued qualifying admission, one limited Extra with spare stock, and one unpaid hold for that Extra tied to the original order. The regression controls time and expiry for pending and selection-required holds.

**Postconditions:**

* Attach the focused run result with the before and after comparisons. Local fixture rollback releases all test records.

**Tags:** api-testing, my-orders, basket

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Run the named local regression and check its elapsed-hold assertion. | Elapsed deadline before release | The paid order shows zero available while the saved reservation still includes one unit. A second basket cannot reserve that unit. |
| Check the same regression’s normal expiry and repeat reservation assertions. | Release the original hold in the local fixture. | The old hold shows zero reserved and has expired. The same order can reserve one unit again. |

### SPT-5914: My Orders - Ticket Upsells - Allow one more add-on after refunding an issued add-on

**Description:** Verify that refunding one issued ticket add-on restores one shared unit on the original admission order. The customer can spend that restored unit on the other qualifying add-on.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |
| Dashboard | Desktop |

Use the Dashboard as the Organizer during each customer-view run.

**Preconditions:**

* Use a published Beta Event with on-sale Public unassigned Standard admission and on-sale published unassigned **Sellers only** Extra A and Extra B. Stock and ordinary purchase maxima allow more than one even after the setup purchases.
* In **Promote → Upgrades → Upsells**, verify both Standard-to-Extra paths have **Match source quantity** on.
* The regular customer owns an issued original order with two Standard. A linked paid receipt bought through that order’s **View add-ons** contains one issued Extra A and one issued Extra B. Both Extras are active and unscanned. Record the original and linked Order IDs and details links.
* Use a permitted Organizer employee who can issue a **Full refund** for a single selected ticket through **Transactions**. The linked receipt uses an approved Beta payment method and allows return to the original test payment method with inventory release. Have its recorded line amounts and applicable refund amounts before confirming. Require saved Organizer inventory readback for Extra A before and after the adjustment.

**Postconditions:**

* Record the original order, linked paid receipt, refunded item, completed refund, and new replacement receipt. Keep the amounts and final remaining allowance. Remove unpaid selections.

**Tags:** my-orders, refunds, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the customer, open the original Order ID in **My Orders**. If **View add-ons** appears, open it and let it load. Try increasing either Extra if visible. | Original two-admission order | **View add-ons** is absent or neither Extra is available to select on the successfully loaded add-ons page. |
| As the Organizer, open Beta Dashboard **Transactions** and find the exact linked Order ID. Open **Refund**, choose **Full refund**, then select only Extra A. Verify the confirmation names that one ticket and the expected amount before submitting once. Reload the transaction and verify inventory after completion. | Extra A, one issued line | The completed refund matches Extra A and the expected return, and inventory shows one released unit. Extra B stays issued. |
| As the customer, return to the original **Order ID** and open **View add-ons**. Select one Extra B, then try increasing either Extra. | 1 Extra B | The customer can add one unit and cannot add a second. |
| Select **Continue to checkout**. Record the total on the single Extra B order, complete payment and open **View order**. Reopen the original order. If **View add-ons** appears, wait for it to load, try increasing either Extra from zero and verify **Continue to checkout** is unavailable. | 1 Extra B paid | A separate receipt shows one issued Extra B and the checkout amount next to **Paid**. The original shows zero remaining on a successfully loaded order or add-ons page. |

### SPT-5915: My Orders - Ticket Upsells - Count purchased add-ons after their ticket type is archived

**Description:** Verify that archiving an add-on ticket type removes its offer while its previously issued ticket still counts against the paid order’s allowance. Completing a refund for that ticket restores the unit.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |
| Dashboard | Desktop |

Use the Dashboard as the Organizer during each customer-view run.

**Preconditions:**

* Use a published Beta Event with on-sale, unassigned Public Standard and on-sale published unassigned **Sellers only** Extra A. Extra A has more than two available and an ordinary maximum greater than two. Extra B was issued before it was archived.
* The regular customer owns an issued order containing two Standard and one unscanned Extra B. Record the original Order ID and Extra B's issued ticket reference.
* A prepared fixture report identifies the original Event, the saved **Match source quantity** paths from Standard to A and B, Extra B’s ticket type ID and its published and archived states. Match the same active issued Extra B before and after archiving. If the transition or issued ticket is unverified, mark that check **Blocked**.
* Use a permitted Organizer employee who can complete a **Full refund** of only the Extra B ticket in Beta **Transactions** with inventory release. Record the expected return and the approved test payment method from the original sale. Require Organizer readback of the refunded ticket’s released inventory even if the archived type cannot be reopened in the buyer’s catalogue.

**Postconditions:**

* Keep the archived fixture, original Order ID and completed adjustment as evidence. Remove unpaid Extra A selections.

**Tags:** my-orders, refunds, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **My Orders**, open the original Order ID and confirm its issued Extra B. Select **View add-ons**, add Extra A, and try increasing it to two. | Archived B, one previously issued B | Extra B is absent as an offer. Extra A can reach one and cannot reach two. |
| Remove the unpaid Extra A. As the Organizer, find the original Order ID in Dashboard **Transactions**. Choose **Refund → Full refund**, then select only the issued Extra B. Verify the confirmation names one ticket and the expected amount before submitting. Reopen the transaction and compare the inventory readback. | One Extra B | The refund matches Extra B only and inventory shows one released unit. Both Standard tickets remain issued. |
| As the customer, reopen the original order and use **View add-ons**. Select two Extra A and try a third. | 2 Extra A | Two now save, a third is blocked, and Extra B remains absent as an offer. |

### SPT-5916: My Orders - Ticket Upsells - Keep a transferred add-on counted against the buyer’s allowance

**Description:** Verify that an issued ticket add-on still consumes one unit from the original buyer’s allowance after another customer accepts its transfer.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use an on-sale, published Beta Event with two available unassigned **Sellers only** Extras, each with stock and purchase maximum above two, and Public unassigned Standard admission. In **Promote → Upgrades → Upsells**, each Standard-to-Extra path has **Match source quantity** on.
* The sender owns an issued admission order with two Standard and one transferable issued Extra A. Extra A can be on a separate paid receipt bought via that original order’s **View add-ons**. Record the original admission Order ID, the Extra’s receipt and the exact ticket reference.
* Use a separate synthetic recipient with an accessible inbox and an independent signed-in session. Permit transfer of Extra A and verify both customer accounts can complete transfer on the Event.

**Postconditions:**

* Record the recipient’s new order, the original buyer’s unchanged one-unit limit, and the transferred item. Remove unpaid Extra selections. Retain the issued recipient ticket as evidence.

**Tags:** my-orders, transfers, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the sender, open the original admission **Order ID** under **My Orders** and select **View add-ons**. Choose one Extra B, try increasing either Extra, then remove the unpaid selection. | 2 Standard, 1 already issued Extra A | The original order permits one more Extra. |
| Open the receipt containing the issued Extra A. Choose **Transfer to a friend**, select only Extra A, enter the synthetic recipient’s email, and complete the send. | Sender’s one issued A | Only Extra A starts transfer to the intended recipient. |
| As the recipient, open the transfer invitation and select **Accept transfer**. In **My Orders** open the resulting order. | The same Extra A | The recipient’s order contains the one issued Extra A. |
| As the sender, reopen the original admission Order ID, select **View add-ons**, then attempt to add one of each Extra. | Same original order | Exactly one unit is available across both Extras. The original two admissions are still on the order. |

### SPT-5917: My Orders - Ticket Upsells - Keep each buyer’s add-on reservations independent

**Description:** Verify that one customer's held ticket add-on does not consume another customer’s allowance on their own paid order.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event with on-sale Public unassigned Standard and a published on-sale unassigned **Sellers only** Extra. The Extra has at least three available and a **Maximum purchase limit** of at least three.
* In **Promote → Upgrades → Upsells**, verify the saved Standard-to-Extra path has **Match source quantity** on.
* Prepare two separate signed-in regular test buyer sessions. Each buyer owns their own issued order with one Standard and no Extras. Record each Order ID and details link. Both carts are empty and neither buyer has any active add-on holds.

**Postconditions:**

* Clear each unpaid reservation in its own buyer session. Record each order’s own accepted quantity and the empty carts.

**Tags:** my-orders, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As buyer A, match A’s **Order ID** in **My Orders**, select **View add-ons**, select one Extra and wait for it to save. Try increasing it. | A’s own issued order | A can reserve one Extra and cannot increase it to two. |
| As buyer B, match B’s own **Order ID**, select **View add-ons**, select one Extra and wait for it to save. Try increasing it. | B’s own issued order | B can reserve one Extra while A’s reservation is still active. B cannot increase it to two. |
| Reopen the respective carts without switching accounts. | One saved Extra per cart | Both buyers still have one saved Extra in their own cart. |

### SPT-5918: Public Checkout - Ticket Upsells - Count each qualifying admission once across ticket types

**Description:** Verify that two different qualifying admission types contribute one add-on unit each, even when both admissions qualify for both add-ons.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event with two on-sale Public unassigned admission types called Standard and Premium for the run. Both can be selected directly.
* Use two on-sale published unassigned **Sellers only** tickets called Extra A and Extra B. Verify stock and purchase maxima above two.
* In **Promote → Upgrades → Upsells**, verify four saved paths, one from each admission type to each Extra, with **Match source quantity** on for all four.
* Use a regular customer with an empty cart and no historical purchases or active reservations for these ticket types.

**Postconditions:**

* Remove the two Extras before the admission tickets. Reload checkout to confirm it is empty.

**Tags:** public, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| From the public Event's **Buy Tickets** or **Find Tickets** selector, add one Standard and one Premium directly. Continue to **Add-ons**. | 1 Standard + 1 Premium | Both admissions are in the same cart. Both Extras appear. |
| Under **Complete your experience**, select one of each Extra and let the selections save. Try increasing either Extra. | 1 A + 1 B | The two selections save and a third unit cannot be added. |
| Continue to **Review** and reload it. | Same unpaid cart | Review still shows one of each admission and one of each Extra. |

### SPT-5919: Checkout API - Ticket Upsells - Apply each admission only to the add-ons it qualifies for

**Description:** Engineering regression for overlapping ticket upsell paths. Extra capacity for one add-on cannot buy an add-on that has already reached the limit of its own qualifying sources.

**Preconditions:**

* Use the configured local `web-app` test database and `TicketUpsellBasketAPITestCase.test_limited_upsell__overlapping_direct_paths__cannot_spend_unrelated_surplus` in `apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py`.
* The regression supplies three qualifying admissions and three limited Extras. Admission A qualifies for L and M. Admission B qualifies for M and R. Admission C qualifies for R. Counts are A = 1, B = 1 and C = 10. Stock and ordinary maximums allow the accepted selections.

**Postconditions:**

* Retain the focused run result and the accepted and rejected quantity assertions. The local test resets the records.

**Tags:** api-testing, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Run the named regression and inspect its accepted selection assertion. | L = 1, M = 1, R = 10 | The valid selection saves. All 12 units use eligible sources. |
| Check the regression’s negative assertion with the same admission quantities. | L = 1, M = 2 | The selection is rejected for exceeding qualifying quantity. The extra R-only capacity cannot increase M. |

### SPT-5920: Public Checkout - Ticket Upsells - Respect available inventory and Maximum purchase limit

**Description:** Verify that physical stock and the ordinary online purchase maximum can each limit the selected add-on below the available admission allowance.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

| Limit | Extra A available stock | Extra A Maximum purchase limit | Expected cap |
| --- | --- | --- | --- |
| Stock | 1 | At least 5 | 1 |
| PurchaseLimit | At least 5 | 2 | 2 |

Run both variants in both listed views, for four runs. Start each with an empty cart and the prepared limit.

**Preconditions:**

* Use a published Beta Event with five selectable on-sale Public unassigned Standard tickets and an on-sale, published unassigned **Sellers only** Extra A. Keep Event capacity sufficient for five Standard and at least five Extra A.
* In **Manage → Tickets**, verify the selected fixture’s available Extra A stock. Open **Edit ticket type → Basic info → Purchase limits** to verify **Maximum purchase limit**. Record both values and the actual ticket names.
* In **Promote → Upgrades → Upsells**, verify the Standard-to-A path is saved with **Match source quantity** on.
* Use a regular customer with an empty cart and no unpaid holds affecting this test stock.

**Postconditions:**

* Remove the unpaid Extra first, then Standard, and confirm the empty cart. Record the saved stock and purchase maximum that applied to this run.

**Tags:** public, checkout, tickets

**Parameters:**

Limit: Stock, PurchaseLimit

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event and use **Buy Tickets** or **Find Tickets**. Select five Standard and open checkout **Add-ons**. | 5 Standard | Five qualifying admissions are in the cart and Extra A appears. |
| Select Extra A up to the expected cap. Wait for the save and try adding one more. | Stock: 1 then 2. PurchaseLimit: 2 then 3. | Extra A saves at the cap for the run and the next unit is blocked. |
| Continue to **Review** and reload. | Saved cart | Review shows five Standard and the exact saved cap for Extra A. |

### SPT-5921: Public Checkout - Ticket Upsells - Require qualifying admission when Match source quantity is off

**Description:** Verify that **Match source quantity** controls the number of extras that can be selected. An ordinary buyer still needs the qualifying admission to access the restricted extras when the option is off.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Prepare one approved isolated, published, on-sale Beta Event for the setting change. Use Public unassigned Standard and two published unassigned **Sellers only** tickets called Extra A and Extra B. Both Extras have at least three units of stock and an ordinary purchase maximum of at least three.
* In the Event’s **Promote → Upgrades → Upsells**, verify two saved paths from Standard to A and B. Both **Match source quantity** settings start off. Record the Event link and both path IDs. Require Organizer permission to edit and reopen those exact paths in the isolated Event. If a same-record change is unavailable, mark the transition **Blocked**.
* Use a regular customer without seller, voucher or hold access. Start each comparison with an empty cart.

**Postconditions:**

* Remove the unpaid Extras before removing Standard. Verify each cart is empty. Keep both saved option readbacks and the observed Review quantities for the same paths. Restore the baseline only within the approved fixture plan.

**Tags:** public, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event’s **Buy Tickets** or **Find Tickets** selector before adding Standard. | Both saved **Match source quantity** settings off | Both restricted Extras are absent from the ordinary selector. |
| Add one Standard, continue to **Add-ons**, choose one of each Extra, and continue to **Review**. Remove the Extras before removing Standard. | 1 Standard + 1 Extra A + 1 Extra B | Review saves two combined Extras for the one qualifying admission. |
| As the Organizer, reopen both saved paths in **Promote → Upgrades → Upsells**, enable **Match source quantity**, save and reopen each path. | Same path IDs | Both saved settings are on. |
| As the customer, start a fresh cart on the same Event and select one Standard. In **Add-ons**, select Extra A and try adding Extra B. Continue to **Review**. | Both settings on, 1 Standard | Review saves only one combined Extra. The second is blocked. |

### SPT-5922: Public Checkout - Ticket Upsells - Buy a Public add-on ticket without qualifying admission

**Description:** Verify that an ordinary Public target remains independently purchasable even when a ticket upsell path points to it. A separate restricted target still requires admission and follows its source limit.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebPublic | Mobile |

**Preconditions:**

* Use a published Beta Event with on-sale, unassigned **Public** Standard and Extra A and an on-sale, published, unassigned **Sellers only** Extra B. Both Extras have at least three available and an ordinary purchase maximum greater than one, including after the initial purchase.
* In **Promote → Upgrades → Upsells**, verify the Standard-to-A and Standard-to-B saved paths have **Match source quantity** on. Verify the two visibility values in **Manage → Tickets**.
* Start with an empty cart as a regular buyer without seller, voucher or hold access. Use the approved Beta payment method.

**Postconditions:**

* Record the sole issued Extra A order and its total. Remove unpaid Extra B before Standard in the second cart. Clear other unpaid selections and verify the cart is empty.

**Tags:** public, checkout, tickets

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event’s **Buy Tickets** or **Find Tickets** selector. Select one Extra A without Standard and proceed to **Review**. | 1 Public Extra A | The ordinary picker offers A and omits B. Review contains only Extra A. |
| Record the checkout total, pay once and select **View order**. | 1 Public Extra A, no admission | The new order shows one issued Extra A and the checkout total next to **Paid**. |
| Open the Event again and start a new cart. In the ordinary ticket selector choose one Standard and two Extra A. In **Add-ons**, add one Extra B and try increasing it to two. Continue to **Review** and reload. | 1 Standard, 2 A, 1 B | Review retains two Public Extra A and one restricted Extra B. The second B cannot be added. |

### SPT-5923: Checkout API - Ticket Upsells - Use only the admissions selected in each unpaid cart

**Description:** Engineering regression for two genuinely distinct unpaid carts owned by the same buyer. One cart’s unused qualifying admission does not grant another cart more add-ons.

**Preconditions:**

* Use the configured local `web-app` test database. The focused references in `apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py` are `TicketUpsellBasketAPITestCase.test_limited_upsell__another_baskets_unpaid_surplus_cannot_cover_extra_target` and `test_limited_upsell__peer_surplus__cannot_fund_sibling_target_in_another_basket` in the same class.
* The named regressions prepare a synthetic buyer with no paid orders, distinct ordinary carts, a qualifying admission and matching limited Extras with spare stock. Neither cart links to a paid receipt. Require a saved-cart report for the exact same two cart IDs before and after adding the spare admission to A. The existing regressions prove the narrower surplus rule. Mark the same-cart transition **Blocked** without its readback.

**Postconditions:**

* Attach the focused results and proof of distinct cart IDs and saved quantities. The named tests prove rejection and a separate valid one-unit cart. To claim that no reservation committed after rejection, require a saved reservation readback for that exact attempt. Otherwise mark the reservation check pending. The local tests reset the records.

**Tags:** api-testing, checkout, basket

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Match A and B each with one admission and one different Extra. After A adds an unused second admission, compare the same B cart’s quantity check and saved readback. | Same buyer and same two cart IDs throughout | Both original carts save. Only A gains admission. B cannot add a second Extra and keeps its prior reservation. |
| Run the two named focused regressions. Inspect the valid cart fixtures and the assertions on eligible quantities. | Same buyer, distinct cart IDs. One cart has two qualifying admissions and one selected Extra. | The first cart keeps its own unused unit. A separate one-admission cart can save one eligible Extra. |
| Check the rejected quantity assertion for the one-admission cart in each regression. Compare two of the same Extra with a split of one Extra from each type. | Attempt two Extras with only one admission in that cart. | The second cart cannot borrow the spare unit. Any claim about committed reservations agrees with a separate saved readback. |

## Intent audit against saved Qase cases

The December 15 read returned all 53 saved case definitions and 129 saved steps from the five child suites. The audit compared the actions, expected results, scenario variants and prerequisites with the 49 local draft definitions. The audit found narrower coverage in the first draft. The revisions below restore those checks or require separate evidence for them.

| Original intent | Where it is preserved in the revised draft |
| --- | --- |
| Saved SPT-5924 required all four purchase starts, both fresh-cart comparisons and two paid follow-up orders. | SPT-5924 uses one **PurchasePath** parameter. Every run checks 2/0, 1/1 and 0/2 in Cart and Review on both fresh admission types. The original order goes **2 → 1 → 0** and stays at zero in a clean cart context. SPT-5925 and SPT-5910 remain focused companion cases. |
| Saved SPT-5907 and SPT-5908 required the three-unit boundary and the return of one unit after removing a sibling Extra. | SPT-5906 checks both admission counts, every saved two-unit split, the blocked next unit after reload, sibling removal and re-selection. |
| Saved SPT-5928 required reducing the qualifying total after replacement. | SPT-5909 keeps the upgraded starting state, the two retained Extras, the blocked third, and the saved limit dropping to one after reducing the Extra and admission. Joint removal needs an Engineering result from the named regression. |
| Saved SPT-5930 required distinguishing unpaid zero from spent zero. | SPT-5929 carries the reserved-zero reload and one restored unit before payment, and paid-zero proof in the empty matching-order context afterwards. Where no editable rows remain, the saved explicit-zero result supplies that proof. |
| The saved account access, cart provenance, archiving, cancellation and settings cases required specific state transitions. | SPT-5936 ties the cart to the original receipt and SPT-5937 requires both non-owner denial and no reservation evidence. SPT-5911 rechecks the exhausted order after other activity, SPT-5912 reloads the same empty linked cart, SPT-5915 requires published-to-archived readback, SPT-5921 changes the same saved paths, and SPT-5923 compares the same two carts before and after the spare admission is added. |
| The saved package and booking cases required reservation and offer checks. Configuration cases required enforcement. | SPT-5939 and SPT-5941 include the previously separate Engineering assertions. SPT-5942 reserves the released spot and checks that it cannot be reserved again. SPT-5943, SPT-5944, SPT-5946 and SPT-5958 retain omitted-field, creation, same-fixture refresh and duplicate-path assertions. SPT-5948 and SPT-5950 through SPT-5955 retain their relevant saved cart, provider, transaction and final-state proof. |

Some original checks require Engineering evidence or an authorized fixture. The paired feature-state comparison in SPT-5946 does not prove the same-fixture refresh unless that transition is captured. The Day 1 refund and void branches, partial-issuance replay, and the exact provider replay after path removal remain **Blocked** wherever the named evidence is absent. SPT-5920 uses separate stock and purchase-limit fixtures to isolate the two original caps. The confirmed behavior correction in SPT-5939 retains an Extra when the regenerated package child still qualifies and rejects the change when the last qualifying child is lost. No test was run as part of this audit.

## Qase publication

**Applied and verified with user approval.** Qase saved 49 case definition updates, then saved the four title prefixes after their replacement cases passed readback. A separate suite read verified all 53 case IDs, 176 steps, and all 13 Single parameter names, values and types. Execution is **Not run**. [Ticket Upsells in Qase](https://app.qase.io/project/SPT?suite=1255)

The independent QA Lead passed publication preflight for this scope. The final readback matched the approved fields and confirmed the original child suite placement, tags, status, priority and automation metadata for all 53 records.

- **49 content updates.** Saved the approved titles, descriptions, prerequisites, postconditions and steps, including 167 steps across the revised definitions.
- **Four title-only updates.** Added `[delete]` to **SPT-5907**, **SPT-5908**, **SPT-5928** and **SPT-5930**. Readback verified their existing steps, descriptions, prerequisites, postconditions and parameters.

| Case | Child suite | Change | Previous title | Verified title | Saved tags | Saved Single parameter | Steps before → after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [SPT-5924](https://app.qase.io/case/SPT-5924) | 1250 | Case content | Ticket Upsells - Paid GA to Fast upgrade retains Pit allowance in My Orders and isolates fresh baskets | Core - Ticket Upsells - Keep paid-order add-ons and new checkout limits separate | ticket-upsell, SPW-21066 | PurchasePath = AddOnsFirst, UpgradeFirst, DirectStandard, DirectPremium | 4 → 7 |
| [SPT-5925](https://app.qase.io/case/SPT-5925) | 1250 | Case content | Ticket Upsells - Upgraded admission can discover and add its configured upsell | Public Checkout - Ticket Upsells - Unlock ticket add-ons after upgrading admission | ticket-upsell, SPW-21066 | Setup = PremiumOnly, TwoExtras | 2 → 4 |
| [SPT-5926](https://app.qase.io/case/SPT-5926) | 1250 | Case content | Ticket Upsells - Unqualified upgrade cannot retain a restricted upsell | Public Checkout - Ticket Upsells - Keep the cart when an upgrade would make an add-on ineligible | ticket-upsell, SPW-21066 | None | 3 → 3 |
| [SPT-5927](https://app.qase.io/case/SPT-5927) | 1250 | Case content | Ticket Upsells - Upgrade charges replacement admission plus full-price additive upsell | Public Checkout - Ticket Upsells - Charge the upgraded ticket price and the full add-on price | ticket-upsell, SPW-21066 | None | 2 → 3 |
| [SPT-5929](https://app.qase.io/case/SPT-5929) | 1251 | Case content | Ticket Upsells - My Orders preserves selected-order caps in empty and populated add-on baskets | My Orders - Ticket Upsells - Keep the selected order’s limit through cart changes and payment | ticket-upsell, SPW-21067 | StartingCart = NoCart, EmptySameOrganization | 3 → 5 |
| [SPT-5931](https://app.qase.io/case/SPT-5931) | 1251 | Case content | Ticket Upsells - Same-type split rows do not duplicate the target maximum | Public Checkout - Ticket Upsells - Share one purchase limit across split cart rows | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5932](https://app.qase.io/case/SPT-5932) | 1251 | Case content | Ticket Upsells - Adding order upsells preserves a compatible existing cart | My Orders - Ticket Upsells - Keep compatible cart items when adding tickets from an order | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5933](https://app.qase.io/case/SPT-5933) | 1251 | Case content | Ticket Upsells - Incompatible cart is preserved when entering order add-ons | My Orders - Ticket Upsells - Keep the existing cart when order add-ons cannot be added | ticket-upsell, SPW-21067 | ExistingCart = OtherOrganization, OtherOrder | 2 → 2 |
| [SPT-5934](https://app.qase.io/case/SPT-5934) | 1251 | Case content | Ticket Upsells - Loading and failed saves do not allow unsaved checkout | My Orders - Ticket Upsells - Allow checkout only after add-on selections save | ticket-upsell, SPW-21067 | None | 3 → 4 |
| [SPT-5935](https://app.qase.io/case/SPT-5935) | 1251 | Case content | Ticket Upsells - Rapid quantity edits keep the latest saved selection | My Orders - Ticket Upsells - Keep the last saved add-on quantity after rapid changes | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5936](https://app.qase.io/case/SPT-5936) | 1251 | Case content | Ticket Upsells - Historical checkout does not pitch ticket upsells a second time | Public Checkout - Ticket Upsells - Keep order add-ons in checkout without repeating ticket offers | ticket-upsell, SPW-21067 | Item = Ticket, Product | 2 → 3 |
| [SPT-5937](https://app.qase.io/case/SPT-5937) | 1251 | Case content | Ticket Upsells - Switching buyer accounts does not reuse cached order offers | My Orders - Ticket Upsells - Show only the signed-in customer’s order add-ons | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5938](https://app.qase.io/case/SPT-5938) | 1252 | Case content | Ticket Upsells - Daily package children qualify only their configured day | Core - Ticket Upsells - Offer package ticket add-ons for their matching event dates | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5939](https://app.qase.io/case/SPT-5939) | 1252 | Case content | Ticket Upsells - Removing a package cannot leave an unqualified daily extra | Public Checkout - Ticket Upsells - Keep a package add-on only while an included ticket qualifies | ticket-upsell, SPW-21067 | None | 3 → 4 |
| [SPT-5940](https://app.qase.io/case/SPT-5940) | 1252 | Case content | Ticket Upsells - Transferred, refunded or voided daily admission removes future Pit eligibility | My Orders - Ticket Upsells - Remove future offers only for the day that loses its qualifying ticket | ticket-upsell, SPW-21067 | AdmissionChange = Transfer, Refund, Void | 3 → 3 |
| [SPT-5941](https://app.qase.io/case/SPT-5941) | 1252 | Case content | Ticket Upsells - Booking extras keep exact location and physical capacity | My Orders - Ticket Upsells - Keep booking add-ons within each location’s available capacity | ticket-upsell, SPW-21067 | None | 3 → 4 |
| [SPT-5942](https://app.qase.io/case/SPT-5942) | 1252 | Case content | Ticket Upsells - Only native ticket release restores booking-extra stock | My Orders - Ticket Upsells - Restore booking capacity only when a ticket refund releases inventory | ticket-upsell, SPW-21067 | RefundChange = Pending, MoneyOnly, ReleaseAddOn, RefundBooking | 2 → 3 |
| [SPT-5943](https://app.qase.io/case/SPT-5943) | 1253 | Case content | Ticket Upsells - Source quantity option defaults off and survives unrelated edits | Dashboard - Ticket Upsells - Default Match source quantity to off and keep its saved value through edits | ticket-upsell, SPW-21067 | None | 3 → 5 |
| [SPT-5944](https://app.qase.io/case/SPT-5944) | 1253 | Case content | Ticket Upsells - Unsupported quantity-limit configuration fails without partial changes | Organizer API - Ticket Upsells - Reject Match source quantity on unsupported paths | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5945](https://app.qase.io/case/SPT-5945) | 1253 | Case content | Ticket Upsells - Path configuration respects venue scope and feature state | Organizer API - Ticket Upsells - Restrict upsell paths to eligible events in an enabled Organization | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5946](https://app.qase.io/case/SPT-5946) | 1253 | Case content | Ticket Upsells - Feature disabled suppresses ticket upsell offers | Core - Ticket Upsells - Keep product add-ons and ticket upgrades available when ticket upsells are off | ticket-upsell, SPW-21067 | None | 2 → 5 |
| [SPT-5947](https://app.qase.io/case/SPT-5947) | 1253 | Case content | Ticket Upsells - Authorized staff sales retain the intended exemption | Web Box Office - Ticket Upsells - Complete an in-person sale of a Sellers only ticket without qualifying admission | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5948](https://app.qase.io/case/SPT-5948) | 1253 | Case content | Ticket Upsells - Stale or unavailable offers cannot create unauthorized reservations | Public Checkout - Ticket Upsells - Block purchase of unavailable add-ons and allow removal | ticket-upsell, SPW-21067 | AvailabilityChange = PathRemoved, SaleEnded | 2 → 4 |
| [SPT-5949](https://app.qase.io/case/SPT-5949) | 1253 | Case content | Ticket Upsells - Direct requests cannot bypass source quantity or qualification | Checkout API - Ticket Upsells - Reject ineligible add-ons and quantities above the qualifying ticket limit | ticket-upsell, SPW-21067 | None | 3 → 2 |
| [SPT-5950](https://app.qase.io/case/SPT-5950) | 1253 | Case content | Ticket Upsells - Concurrent requests cannot reserve the same final allowance or stock unit | Checkout API - Ticket Upsells - Reserve the final unit of allowance or stock in only one competing cart | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5951](https://app.qase.io/case/SPT-5951) | 1253 | Case content | Ticket Upsells - Paid and partially issued pairs neither steal nor duplicate source credits | Public Checkout - Ticket Upsells - Keep carts independent as paid tickets are issued | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5952](https://app.qase.io/case/SPT-5952) | 1253 | Case content | Ticket Upsells - New payment admission rechecks a source invalidated after reservation | Public Checkout - Ticket Upsells - Block a new payment when reserved add-ons lose eligibility | ticket-upsell, SPW-21067 | None | 6 → 3 |
| [SPT-5953](https://app.qase.io/case/SPT-5953) | 1253 | Case content | Ticket Upsells - Unchanged exposed payment retry preserves native reservation rules | Public Checkout - Ticket Upsells - Retry an eligible payment without creating another charge | ticket-upsell, SPW-21067 | None | 3 → 3 |
| [SPT-5954](https://app.qase.io/case/SPT-5954) | 1253 | Case content | Ticket Upsells - Payment completion replay does not duplicate upsells | Public Checkout - Ticket Upsells - Keep one order and one set of tickets when payment confirmation repeats | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5955](https://app.qase.io/case/SPT-5955) | 1253 | Case content | Ticket Upsells - Buyer allowance locks do not deadlock ordinary or waitlist purchases | Core - Ticket Upsells - Keep regular checkout and waitlist reservations working alongside upsell changes | ticket-upsell, SPW-21067 | None | 3 → 3 |
| [SPT-5956](https://app.qase.io/case/SPT-5956) | 1253 | Case content | Ticket Upsells - Basket detail supplies caps while basket list retains its documented empty map | Checkout API - Ticket Upsells - Return exact add-on limits in cart details and an empty limit map in the cart list | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5957](https://app.qase.io/case/SPT-5957) | 1253 | Case content | Ticket Upsells - Guest order claim attributes qualifying allowance to its buyer | My Orders - Ticket Upsells - Use the add-on allowance once after connecting a guest order | ticket-upsell, SPW-21067 | None | 2 → 4 |
| [SPT-5958](https://app.qase.io/case/SPT-5958) | 1253 | Case content | Ticket Upsells - Multiple distinct UPSELL destinations coexist with one replacement upgrade | Dashboard - Ticket Upsells - Save two distinct upsell paths alongside one replacement upgrade | ticket-upsell, SPW-21066 | None | 3 → 4 |
| [SPT-5906](https://app.qase.io/case/SPT-5906) | 1254 | Case content | Ticket Upsells - New buyer shares two GA units across LEFT and RIGHT | Public Checkout - Ticket Upsells - Share the admission limit across add-ons and restore it on removal | ticket-upsell, SPW-21067 | AdmissionCount = Two, Three | 3 → 5 |
| [SPT-5909](https://app.qase.io/case/SPT-5909) | 1254 | Case content | Ticket Upsells - Source quantity edits revalidate the final upsell selection | Public Checkout - Ticket Upsells - Preserve the valid cart when reducing original or upgraded admission | ticket-upsell, SPW-21067 | AdmissionPath = Standard, Upgraded | 3 → 6 |
| [SPT-5910](https://app.qase.io/case/SPT-5910) | 1254 | Case content | Ticket Upsells - Fresh baskets exclude historical allowance; use the selected order for remaining add-ons | Core - Ticket Upsells - Keep new checkout limits separate from paid-order add-on limits | ticket-upsell, SPW-21067 | DirectPurchase = StandardOne, StandardTwo, PremiumTwo | 2 → 5 |
| [SPT-5911](https://app.qase.io/case/SPT-5911) | 1254 | Case content | Ticket Upsells - Previous add-on purchases consume only the selected order allowance | My Orders - Ticket Upsells - Deduct a purchased add-on only from the order it came from | ticket-upsell, SPW-21067 | None | 2 → 7 |
| [SPT-5912](https://app.qase.io/case/SPT-5912) | 1254 | Case content | Ticket Upsells - Concurrent add-on baskets share reservations only for the selected order | My Orders - Ticket Upsells - Share and restore one order’s reserved allowance across carts | ticket-upsell, SPW-21067 | OrderAdmission = Standard, Upgraded | 3 → 5 |
| [SPT-5913](https://app.qase.io/case/SPT-5913) | 1254 | Case content | Ticket Upsells - Elapsed reservation retains allowance until native expiry releases stock | My Orders - Ticket Upsells - Restore allowance when an expired reservation releases inventory | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5914](https://app.qase.io/case/SPT-5914) | 1254 | Case content | Ticket Upsells - Completed ticket refund restores one upsell unit | My Orders - Ticket Upsells - Allow one more add-on after refunding an issued add-on | ticket-upsell, SPW-21067 | None | 3 → 4 |
| [SPT-5915](https://app.qase.io/case/SPT-5915) | 1254 | Case content | Ticket Upsells - Archiving a purchased sibling does not reset usage | My Orders - Ticket Upsells - Count purchased add-ons after their ticket type is archived | ticket-upsell, SPW-21067 | None | 3 → 3 |
| [SPT-5916](https://app.qase.io/case/SPT-5916) | 1254 | Case content | Ticket Upsells - Transferring an upsell does not refund its purchaser allowance | My Orders - Ticket Upsells - Keep a transferred add-on counted against the buyer’s allowance | ticket-upsell, SPW-21067 | None | 2 → 4 |
| [SPT-5917](https://app.qase.io/case/SPT-5917) | 1254 | Case content | Ticket Upsells - Sources and reservations stay isolated between buyers | My Orders - Ticket Upsells - Keep each buyer’s add-on reservations independent | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5918](https://app.qase.io/case/SPT-5918) | 1254 | Case content | Ticket Upsells - Mixed qualifying source types contribute once | Public Checkout - Ticket Upsells - Count each qualifying admission once across ticket types | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5919](https://app.qase.io/case/SPT-5919) | 1254 | Case content | Ticket Upsells - Overlapping paths cannot borrow unrelated source capacity | Checkout API - Ticket Upsells - Apply each admission only to the add-ons it qualifies for | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5920](https://app.qase.io/case/SPT-5920) | 1254 | Case content | Ticket Upsells - Stock and ordinary purchase limits still cap limited upsells | Public Checkout - Ticket Upsells - Respect available inventory and Maximum purchase limit | ticket-upsell, SPW-21067 | Limit = Stock, PurchaseLimit | 2 → 3 |
| [SPT-5921](https://app.qase.io/case/SPT-5921) | 1254 | Case content | Ticket Upsells - Qualification-only paths retain ordinary quantity limits | Public Checkout - Ticket Upsells - Require qualifying admission when Match source quantity is off | ticket-upsell, SPW-21067 | None | 2 → 4 |
| [SPT-5922](https://app.qase.io/case/SPT-5922) | 1254 | Case content | Ticket Upsells - Public targets retain independent ordinary purchase access | Public Checkout - Ticket Upsells - Buy a Public add-on ticket without qualifying admission | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5923](https://app.qase.io/case/SPT-5923) | 1254 | Case content | Ticket Upsells - Independent baskets keep their own unpaid source credits | Checkout API - Ticket Upsells - Use only the admissions selected in each unpaid cart | ticket-upsell, SPW-21067 | None | 2 → 3 |
| [SPT-5907](https://app.qase.io/case/SPT-5907) | 1254 | Title only, merged into SPT-5906 | Ticket Upsells - New buyer with three GA has no fourth upsell allowance | [delete] Ticket Upsells - New buyer with three GA has no fourth upsell allowance | ticket-upsell, SPW-21067 | None | 2 → 2 |
| [SPT-5908](https://app.qase.io/case/SPT-5908) | 1254 | Title only, merged into SPT-5906 | Ticket Upsells - Cart and Review restore allowance when a sibling upsell is removed | [delete] Ticket Upsells - Cart and Review restore allowance when a sibling upsell is removed | ticket-upsell, SPW-21067 | None | 3 → 3 |
| [SPT-5928](https://app.qase.io/case/SPT-5928) | 1250 | Title only, merged into SPT-5909 | Ticket Upsells - Limited upsell allowance follows the replacement source quantity | [delete] Ticket Upsells - Limited upsell allowance follows the replacement source quantity | ticket-upsell, SPW-21066 | None | 2 → 2 |
| [SPT-5930](https://app.qase.io/case/SPT-5930) | 1251 | Title only, merged into SPT-5929 | Ticket Upsells - Zero remaining allowance stays zero after reload | [delete] Ticket Upsells - Zero remaining allowance stays zero after reload | ticket-upsell, SPW-21067 | None | 2 → 2 |

## Evidence and review

- [SPW-21328](https://showpass.atlassian.net/browse/SPW-21328) records the missing paid-order add-ons and the older expectation of four pooled units. [SPW-21335](https://showpass.atlassian.net/browse/SPW-21335) scopes new checkout to the tickets selected there and sends the buyer to My Orders for unused paid-order add-ons. The correct comparison is two remaining on the paid order and two in a separate checkout with two new qualifying tickets.
- Backend `81dbf90e5ea0` verifies the paid replacement, direct admission controls, exact issued items, shared allowance and independent fresh checkout. [Paid admission regression](<../../../web-app/apps/tickets/tests/api/user/baskets/test_api_ticket_upsells.py#L547>) · [Basket lifecycle](<../../../web-app/docs/systems/ticket_basket_lifecycle.md#L133>)
- Frontend `f43c49d0eab2` verifies the Organizer’s **Upsells** tab and **Match source quantity**, checkout’s **Upgrade** offer, and **View add-ons** in the selected order. The earlier Beta Event build did not verify a usable Upsells configuration. [Earlier Beta setup evidence](<../Events/Pulse Room EDM Night - Beta Draft.md>)
- The Customer Tester owns the buyer steps. The Organizer supplies the saved rules and the public Event page. Actual Event name, ticket type labels and Order IDs belong in run evidence. The related checkout wizard draft covers a one-extra selection cap without payment or My Orders. [Checkout Add-ons TC-12](<Checkout Add-ons Test Cases.md#TC-12>)
- Qase Police’s earlier change to SPT-5924 made a failed page load inconclusive. The QA Lead marked that revision **Ready to use as a draft**. The intent audit restored the saved SPT-5924 matrix in one Single parameter. SPT-5910 and SPT-5925 retain their distinct direct-checkout and newly eligible offer assertions.
- For the suite proposal, the Customer Tester owned the browser run design, with Organizer, staff and engineering setup named where needed. The independent Backend and Frontend Masters challenged the saved case steps and the fixture requirements. The QA Lead marked suite proposal revision 2 **Ready to use as a proposal**. A fresh read verified the same 53 saved case IDs and 129 steps on December 14, 2026. The exact revised Qase fields can be reviewed when the proposed destinations and setup are agreed. No Qase writes or live test execution occurred.
- On December 15, Qase Police reviewed the standalone case fields. The QA Lead marked the assembled 49-case document **Ready to use as local drafts**. The offline Qase parser verified 49 titles, 154 step rows and 12 Single parameter mappings. The 13 engineering evidence checks are blocked wherever the named fixture or result is unavailable. Exact publication scope and merges require separate approval. Execution remains **Not run**.
- The later intent audit re-read the original definitions, restored the narrower variants and evidence checks above, and verified the revised draft with the offline Qase parser. It accepted 49 definitions, 167 step rows and 13 Single parameter mappings. The independent QA Lead confirmed the distinct original intent is accounted for, with unprovided fixtures or results still **Blocked**. Qase was read-only.
