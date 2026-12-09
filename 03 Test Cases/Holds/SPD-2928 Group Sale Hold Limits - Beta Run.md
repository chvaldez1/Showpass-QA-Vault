---
title: SPD-2928 Group Sale Hold Limits - Beta Run
tags:
  - qa/browser-testing
  - holds
  - group-sales
---

# SPD-2928 Group Sale Hold Limits

## Overview

**Rerun, November 30, 2026.** A new staff-created Group Sale hold for **120 Adult** tickets reached **Payment** signed out in Chrome Incognito. This time the Stripe card form loaded. One approved synthetic payment completed, and fresh Event **Transactions** showed invoice **960871**, quantity **120 Adult**, and a total of **CAD $1,617.60**. The invoice displayed issued tickets for the QA group. [Event transactions](https://beta.showpass.com/manage/events/spd-2928-qa/transactions/)

On November 30, 2026, the Box Office Tester and Organizer Builder created **SPD-2928-QA**, Beta Event **651210**, in **1859-qa-cad** (Organization **1859**). The reopened Dashboard showed **Selling now**, the saved **50-ticket customer limit**, and both test ticket types at **50 online / 500 Box Office**. A 120-Adult **Group sale** hold reached Payment in Chrome Incognito without an event-limit error. The card form stayed loading and **Complete transaction** remained disabled. The unpaid hold was released, and **Transactions** showed no orders for the event. [Event overview](https://beta.showpass.com/manage/events/spd-2928-qa/overview/) · [SPD-2928](https://showpass.atlassian.net/browse/SPD-2928)

## Confirmed bugs

The first group checkout showed persistent loading in Payment. The card form loaded during the rerun. The first failure's cause remains unverified.

## Test index

- [TC-01 Create and publish the event](#tc-01-create-and-publish-the-event)
- [TC-02 Complete a 120-ticket group-sale hold](#tc-02-complete-a-120-ticket-group-sale-hold)
- [TC-03 Reject a 51-ticket ordinary checkout](#tc-03-reject-a-51-ticket-ordinary-checkout)
- [TC-04 Reject a 51-ticket regular hold](#tc-04-reject-a-51-ticket-regular-hold)
- [TC-05 Count the paid group order toward the buyer's limit](#tc-05-count-the-paid-group-order-toward-the-buyers-limit)

## Setup and prerequisites

- Use **Showpass Beta**, Organization **1859-qa-cad**, with **Manage Events**, **Box Office Sales**, **Manage Holds**, and **Group Sale Manager** as applicable. The staff session is the Codex in-app browser. The deployed Beta revision is unknown.
- **SPD-2928-QA** is scheduled for December 19, 2026, 1–4 p.m. Toronto time, at the saved **CN Tower** location. Event visibility is **Sellers only**. Both ticket types are **Public**, base price **CAD $5.00** each with configured fees, and inherit the event's sale timing. The separate ticket type **Per-user limit** fields are empty.
- The user confirmed Stripe sandbox and authorized a QA email alias. Verify the actual payment form is in sandbox mode and reconcile the final total before submitting a payment. Use a separate signed-out session for the buyer and an empty basket for each check.
- The expected event-wide rejection is **“You can purchase a maximum of 50 tickets for SPD-2928-QA across all orders and dates.”**
- Backend Master, Frontend Master, and Release Engineer reviewed the fixture and checkout controls. The independent QA Lead approved **rev 1** for setup and **rev 2** for the user's authorized separate Chrome session. The buyer run used a new Chrome **Incognito** window.

## TC-01 Create and publish the event

**What this tests.** The test event can sell both ticket types, and the saved limits and inventory make each checkout check meaningful.

**Start here.** In Beta Dashboard, confirm **1859-qa-cad**, then open **Build → Events → All events**.

1. Search for `SPD-2928-QA` in **Upcoming** and **Draft**. Select **Create event → One event**. Enter the exact name, **CN Tower**, category **Other**, and December 19, 2026 from **1:00 p.m.** to **4:00 p.m.** in **America/Toronto**. Save once.

   **Expected.** Search finds no duplicate, then one new Draft opens with the planned data.

   **Actual — Passed.** Both searches were empty. The reopened **Basic info** showed Draft **651210** with the requested name, chosen date, times and location. [Basic info](https://beta.showpass.com/manage/events/spd-2928-qa/basic-info/)

2. In **Advanced options**, save **Maximum tickets per customer** at **50**. In **Tickets**, create **Adult** with 250 and **Youth** with 100, each at **CAD $5.00**. For each editor, enter **Maximum purchase limit** 50 and **Box Office purchase limit** 500. Leave **Per-user limit** empty. Select **Continue** in each editor and **Save** on the Tickets page. Reload each owning screen and reopen the two ticket editors.

   **Expected.** All limits, prices and quantities persist.

   **Actual — Passed.** Advanced options reopened at **50**. The ticket list reopened with **Adult 1631592** at 250 and **Youth 1631593** at 100, both Public and priced at **5.00**. Both detail editors reopened at **50 / 500**, with blank Per-user limit and no ticket-specific sales dates. [Advanced options](https://beta.showpass.com/manage/events/spd-2928-qa/advanced/) · [Tickets](https://beta.showpass.com/manage/events/spd-2928-qa/ticket-types/)

3. Save **Basic info → Discovery → Visibility** as **Sellers only** and reopen to verify it. Select **Publish event → Publish now** and confirm. Verify **Selling now** on **Overview** and search for the event under **Operations → Box Office → Sell**.

   **Expected.** The published event has the intended visibility, zero sales, and both types are available to staff.

   **Actual — Passed.** The reopened visibility was **Sellers only**. The published event Overview showed **Selling now**, **0** sold, **350** remaining and **$0.00 CAD** net revenue. Box Office returned the exact event and displayed **250 Adult**, **100 Youth**, zero on hold, and an empty cart. **Group sale mode** was available. [Event overview](https://beta.showpass.com/manage/events/spd-2928-qa/overview/)

## TC-02 Complete a 120-ticket group-sale hold

**What this tests.** A signed-out recipient can pay for a staff-created group-sale hold above the 50-ticket event limit.

**Start here.** In **Operations → Box Office → Sell**, confirm the cart is empty and search for **SPD-2928-QA**.

1. Open the inventory menu and choose **Group sale mode → Enter group sale**. Add **120 Adult** tickets. Assign a dedicated group with the approved QA customer alias. Open **Checkout** and select **Create hold**. In **Box Office → Holds**, expand the exact group hold and copy its link.

   **Expected.** One Group Sale Basic hold reserves exactly 120 Adult tickets.

   **Actual — Passed.** **Hold created successfully!** was displayed. The reopened **Holds** row for **SPD-2928-QA Group** showed **Group sale**, no expiry, **120** tickets and **CAD $1,617.60**. Expanding the row showed **120 Adult** at **CAD $5.00**, a **CAD $600.00** base subtotal and the generated buyer link. [Box Office Holds](https://beta.showpass.com/manage/box-office/holds/)

2. Open the copied link in a signed-out private session, confirm 120 Adult, select **Checkout**, and save **Your information** if prompted. Confirm the card form is in Stripe sandbox mode. Reconcile the final total, then submit one test payment. Match the confirmation to one paid **Transactions** order and the new **Group sales** entry with 120 Adult tickets.

   **Expected.** Checkout reaches Payment without an event-limit error. One paid order contains all 120 tickets.

   **Actual — Passed through Payment.** The link opened **Checkout** in Chrome Incognito with **120 items** and **CAD $1,617.60**, matching the staff hold. Selecting **Checkout** opened **Payment** with the saved group contact already displayed in **Your information**, with no form to save and no event-limit error. The displayed amounts reconciled to CAD $600.00 subtotal, $258.00 ticket fee, $547.20 service fees, $60.00 HST, $43.20 GST and $109.20 VAT.

   **Actual — Blocked at payment.** The card entry area stayed on loading placeholders and **Complete transaction** remained disabled after one reload. Stripe test mode could not be verified on the active form. No payment was attempted. The browser activity includes the Payment screenshot. [Event transactions](https://beta.showpass.com/manage/events/spd-2928-qa/transactions/)

3. In staff **Holds**, expand **SPD-2928-QA Group → More actions → Release Hold → Confirm**. Reopen **Holds**, search the event in **Sell**, and check the event's **Transactions**.

   **Expected.** The unpaid hold disappears, the 120 reserved Adult tickets return to stock, and **Transactions** has no new order.

   **Actual — Passed.** The Dashboard showed **Hold released successfully!** and the hold was absent after reload. **Sell** showed **250 Adult** and **100 Youth** available, both with zero sold and zero on hold. Event **Transactions** showed **No results found** with **SPD-2928-QA** selected. [Holds](https://beta.showpass.com/manage/box-office/holds/) · [Event transactions](https://beta.showpass.com/manage/events/spd-2928-qa/transactions/)

### Rerun with a separate QA order

1. **Start from a new hold.** Verify the earlier unpaid hold is gone, confirm the staff cart is empty and **Adult** has at least 120 available. Choose **Group sale mode → Enter group sale**, add **120 Adult**, select **Existing customer group → SPD-2928-QA Group**, then select **Checkout → Create hold**. Copy the new link from the saved group row in **Holds**.

   **Expected.** The buyer link opens the new, unpaid hold for all 120 tickets.

   **Actual — Passed.** The empty staff cart and **200 Adult available** were visible before creation. The reopened hold and the signed-out buyer link both showed **120** tickets and **CAD $1,617.60**.

2. **Complete buyer payment.** Open the new link in Chrome Incognito and select **Checkout → Credit card**. Verify the total and complete one synthetic card payment using the user-confirmed Stripe sandbox.

   **Expected.** The credit card option loads, the 50-ticket event cap allows the staff hold, and payment reaches **Order confirmation**.

   **Actual — Passed.** **Payment** showed the saved group buyer, 120 items, and **CAD $1,617.60** with no limit error. The card fields loaded and one submission reached **Order confirmation**. The Payment screenshot was shown in the browser activity.

3. **Verify the saved order.** In the event's **Transactions**, open **More detail** under the sale for **SPD-2928-QA Group**.

   **Expected.** One paid order exists for the separate QA group and contains all 120 Adult tickets.

   **Actual — Passed.** **Invoice 960871** was the single sale for the dedicated QA group. The invoice showed **120 Adult** at **CAD $5.00** each, a **CAD $1,617.60** total and issued ticket rows. The user's separate order **960861** had **50 Adult and 70 Youth** and was identified by the user as theirs. [Event transactions](https://beta.showpass.com/manage/events/spd-2928-qa/transactions/)

## TC-03 Reject a 51-ticket ordinary checkout

**What this tests.** The 50-ticket event-wide limit sums quantities across ticket types in ordinary public checkout.

**Start here.** Open the [public event](https://beta.showpass.com/spd-2928-qa/) as a fresh signed-out test customer with an empty cart.

1. Select **26 Adult** and **25 Youth**, then continue toward checkout.

   **Expected.** Showpass rejects the basket with the event's 50-ticket limit and creates no order or charge.

   **Actual — Not run.** The public event loaded in Incognito and showed **Log In** and **BUY TICKETS**. Its cart still showed the earlier group hold. Chrome stopped responding to browser controls before a fresh empty cart could be verified. The 51-ticket basket was never submitted.

## TC-04 Reject a 51-ticket regular hold

**What this tests.** Public checkout still enforces the event cap for an ordinary staff hold.

**Start here.** Open **Operations → Box Office → Sell**, make sure **Group sale mode** is off and start with an empty cart.

1. Add **26 Adult** and **25 Youth** from **SPD-2928-QA** and use **Checkout → Create hold** to create a regular Basic hold. Copy its link. Open it in a clean signed-out session with fresh test customer details, then continue toward payment.

   **Expected.** Showpass rejects checkout with the event's 50-ticket limit and creates no order or charge. A generic hold preparation error alone is inconclusive.

   **Actual — Not run.** Chrome stopped responding to browser controls before a clean buyer session could be verified. No regular hold was created.

2. If the hold remains active, open its exact row under **Box Office → Holds**, choose **Release Hold**, and select **Confirm**. Reopen the Holds list and check both ticket quantities in **Sell**.

   **Expected.** The run's unpaid hold is no longer active and both reserved quantities return to inventory.

   **Actual — Not run.** No regular hold was created.

## TC-05 Count the paid group order toward the buyer's limit

**What this tests.** An ordinary purchase counts the buyer's 120 Adult tickets from the completed group sale, even when the next ticket is Youth.

**Start here.** After TC-02 is paid and verified, open the public event in a clean signed-out cart. Use the exact guest email saved on the paid group order.

1. Select **1 Youth** and proceed through the ordinary checkout with the original group buyer's email.

   **Expected.** Showpass rejects the new purchase with the same 50-ticket event-limit message and creates no new order or charge.

   **Actual — Not run.** The rerun created the qualifying 120-ticket order. The follow-up checkout with that buyer was not attempted.

## Qase regression case

Published as [SPT-6053](https://app.qase.io/case/SPT-6053) in **Group Sales + Holds (688)** on December 6, 2026. The case checks that a signed-out customer can complete a Group Sale hold above the Event's saved **Maximum tickets per customer**. Qase execution is **Not run**. [SPT-4030](https://app.qase.io/case/SPT-4030) covers standard public Group Sale hold checkout, and [SPT-4027](https://app.qase.io/case/SPT-4027) covers above-ticket-type-limit hold creation.

### TC-6: Complete a Group Sale hold above Maximum tickets per customer

**Title:** Public Checkout - Group Sales - Complete a hold above Maximum tickets per customer

**Description:** When a Box Office employee creates a Group Sale hold for 120 tickets and the event allows 50 tickets per customer, verify that the signed-out customer can use the hold link to pay for all 120 tickets in one order.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebBoxOffice | Desktop |
| WebPublic | Desktop |

**Preconditions:**

**Organization and access**

* Use a test Organization in Showpass Beta with the **Events** and **Group Sales** modules. Confirm with the setup owner that its public card gateway is in sandbox mode and get the approved test card and billing details.
* The employee creating the hold has **Box Office Sales**, **Manage Holds** and **Group Sale Manager**. The employee preparing the Event has **Manage Events**. Verify the sale in **Transactions** as the employee who created the hold or an employee with **Administer Transactions**.
* The test Organization has the **Maximum tickets per customer** field enabled in **Advanced options**. If the field is missing, ask the setup owner to confirm the Organization's `enable_event_customer_ticket_limit` setting is on before running the case.

**Event and ticket**

* In **Build → Events → All events**, use one dedicated future, on-sale test Event in this Organization. Record the Event name.
* In its editor, save **Advanced options → Maximum tickets per customer** as **50**.
* In **Tickets**, use one Public general admission ticket type named **Adult**, priced at **CAD $5.00** with at least **120 available** in Box Office. Any shared Event inventory must also allow at least 120.
* Open **Edit ticket type → Purchase limits**. Save **Maximum purchase limit** as **50** and **Box Office purchase limit** as **500**. Leave **Per-user limit** blank.

**Customer group and starting state**

* Get the name and controlled test email of an existing test customer group in this Organization from the setup owner. Its contact first name, last name, email and phone are saved.
* In **Box Office → Holds**, verify the test group has no active hold for the Event.
* In the Event's **Transactions**, open **Toggle filters** if needed. Clear other filters, set **Event** to the recorded Event and enter the group's test email in **Email**. Verify there is no order.
* Start with an empty employee cart and a separate signed-out Incognito window with an empty customer cart.

**Postconditions:**

* Keep the completed sandbox invoice as test evidence.
* If the purchase stops before completion, check **Transactions** for a sale under the test group before taking any other action. If there is no sale and the test hold is still active, open its menu in **Box Office → Holds**, select **Release Hold → Confirm**, and verify that the hold disappears and 120 Adult tickets return to availability. If payment is still processing, wait for the result before releasing the hold or retrying.

**Tags:** box-office, group-sales, holds

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Reopen the Event's **Advanced options** and the Adult ticket's **Purchase limits**. | Use the recorded Event name. | The Event shows **Maximum tickets per customer** of **50**. Adult shows **Maximum purchase limit** of **50**, **Box Office purchase limit** of **500**, and a blank **Per-user limit**. |
| In **Operations → Box Office → Sell**, search for the Event. Open the three-dot inventory actions menu and select **Group sale mode → Enter group sale**. Enter the Adult quantity and select **Apply**. | 120 Adult | **Group sale override** is visible and the cart contains **120 Adult** tickets for the recorded Event. |
| Select **Add customer → Existing customer group**. Search for the recorded group, select **Add Customer Group** on its matching row, and select **Continue**. | Recorded group name and test email | Staff **Checkout** shows the selected group and all **120 Adult** tickets. **Create hold** is available. |
| Leave **Hold expiry** unset if it appears, then select **Create hold**. Open **Box Office → Holds** and expand the new row for the recorded group. Copy its link and record the displayed total. | Recorded group name and Event | The active row is labeled **Group sale** and shows the buyer link and **120 Adult** tickets. |
| Open the copied link in the signed-out Incognito window. Check the Adult quantity on the review page and select **Checkout**. Check **Your information** and the cart on **Payment**. | Recorded test group email and hold total | The hold shows **120 Adult** tickets. **Payment** opens without a ticket-limit error and shows the group's email, **120 tickets**, a **CAD $600.00** ticket subtotal and a total matching the saved hold. |
| Select **Credit card**. Verify with the setup owner that the gateway used by this public card form is in sandbox mode. Stop before entering payment if the card fields do not load or sandbox mode cannot be confirmed. Enter the approved test details and select **Complete transaction** once. Record the completion time and any order reference shown. | Approved sandbox card and billing details | **Order confirmation** shows the purchase completed. |
| In the Event editor, open **Transactions**. Open **Toggle filters** if needed. Clear other filters, set **Event** to the recorded Event and enter the group's test email in **Email**. Select **More detail** on the matching sale and record the **Invoice ID**. | Recorded test group email and hold total | Exactly one sale matches the Event and email. Its invoice contains **120 Adult** tickets for the Event, and its paid total matches the recorded hold total. |

## Postconditions and references

Qase search on November 30, 2026, around 1:20 p.m. Mountain time retrieved **2,492 unique active SPT cases**. The search covered IDs, titles, tags, descriptions, prerequisites, parameters and steps for Group Sale holds and event, basket and customer purchase limits. The six cases in suite **688** and nearby limit cases were reviewed. The ordinary checkout, regular hold and returning buyer checks are separate from this successful purchase case.

Qase Police marked the final submitted fields **Ready to copy** and the independent QA Lead marked them **Ready to use**. On December 6, the user approved the exact TC-6 create in the existing suite **688**. Qase assigned **SPT-6053**. Readback matched the approved title, description and Platform/View table, preconditions, postconditions, all **7 steps** in order, no parameters, and tags `box-office`, `group-sales`, `holds`. [SPT-6053](https://app.qase.io/case/SPT-6053)

### Coverage check for publication

| Failure and who would see it | Vault evidence | Assertion |
| --- | --- | --- |
| An Organizer tests the wrong Event or a cap that never saved. | [TC-01](#tc-01-create-and-publish-the-event) · [[03 Test Cases/Holds/Holds QA Library#Setup and proof|Hold setup]] | TC-6 step 1 reopens the recorded Event and verifies the **50-ticket Event cap**, **50 online**, **500 Box Office**, and a blank ticket-type **Per-user limit**. |
| The Box Office employee saves a regular hold, reserves the wrong quantity, or assigns it to the wrong buyer. | [TC-02 rerun](#rerun-with-a-separate-qa-order) · [SPT-4027](https://app.qase.io/case/SPT-4027) covers creating holds above the online ticket-type limit. | TC-6 steps 2–4 verify **Group sale override**, the selected group, and a saved active **Group sale** row with the buyer link and **120 Adult**. |
| The signed-out buyer is blocked by the Event cap or loses tickets before Payment. | [TC-02 rerun](#rerun-with-a-separate-qa-order) · [SPT-4030](https://app.qase.io/case/SPT-4030) covers standard public link checkout. | TC-6 step 5 requires Payment to open without a limit error and show the correct buyer, 120 tickets, CAD $600.00 subtotal and the recorded hold total. |
| The buyer sees confirmation, but the employee finds a missing, duplicate, or incomplete paid order. | [TC-02 rerun](#rerun-with-a-separate-qa-order), Beta invoice **960871** | TC-6 steps 6–7 verify checkout completion and exactly one matching sale, with 120 Adult tickets and the held total. |
| The Event cap fails to block ordinary checkout, a regular hold, or a later order by the group buyer. | [TC-03](#tc-03-reject-a-51-ticket-ordinary-checkout), [TC-04](#tc-04-reject-a-51-ticket-regular-hold), [TC-05](#tc-05-count-the-paid-group-order-toward-the-buyers-limit) are **Not run**. | Deferred from this publication. Each needs its own buyer attempt and proof that the event-limit message appears without a new sale. |

The event remains on sale. The first unpaid hold was released and stock was restored. Chrome stopped responding later in that first attempt, so its local cart could not be rechecked. The rerun kept the separate paid QA order as evidence. A third **GA** tier with 1,000 tickets appeared on the first attempt's final Dashboard readback outside this run's setup. [Tickets](https://beta.showpass.com/manage/events/spd-2928-qa/ticket-types/)

The publication and Payment screenshots were captured in the browser activity. The saved event, hold and inventory results above are from fresh Dashboard and Box Office readback. Local backend commit `5c44e77432` includes regression tests for the hold behavior, including a mocked paid intent. [Backend purchase rule](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/order_management/order_basket.py:1362>) · [Backend regression test](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/tests/api/user/baskets/test_group_sale_hold_customer_limits.py:83>)

## Results

| Check / scenario | Status | Observed result or exact gap | Go to test |
| --- | --- | --- | --- |
| Event setup and publication | Passed | Event 651210 selling now. Both ticket tiers and the event limit verified after reopening. | [TC-01](#tc-01-create-and-publish-the-event) |
| 120-ticket group-sale hold | Passed on rerun | Separate paid invoice **960871** has 120 Adult tickets for **CAD $1,617.60**. First attempt blocked at card loading and its hold was released. | [TC-02](#tc-02-complete-a-120-ticket-group-sale-hold) |
| Ordinary 51-ticket checkout | Not run | Public event loaded. Chrome control stopped before a clean cart and the 51-ticket submission. | [TC-03](#tc-03-reject-a-51-ticket-ordinary-checkout) |
| Regular staff hold for 51 tickets | Not run | Chrome control stopped before a clean buyer session. No regular hold created. | [TC-04](#tc-04-reject-a-51-ticket-regular-hold) |
| One-ticket purchase after group sale | Not run | The rerun now has a qualifying paid order. The ordinary one-ticket checkout with that buyer email remains untested. | [TC-05](#tc-05-count-the-paid-group-order-toward-the-buyers-limit) |
