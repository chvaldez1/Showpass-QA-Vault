---
title: "BOGO \u2014 Coverage and Readiness"
date: 2026-10-04
tags:
  - qa/bogo
status: Qase publication and checkout suite placement verified 2026-12-15. Not run.
---

# BOGO — Coverage and Readiness

## Develop case coverage

The starter cases cover the Dashboard and public web checkout in a desktop browser. The Dashboard case proves the settings on a new discount offer persist. The checkout cases prove when an active offer changes the price and what the buyer receives. **Not run.** The test environment, Venue settings, test Event and approved purchase setup still need to be confirmed. [[03 Test Cases/Discounts/BOGO/00 Start Here|Start Here]]

| Case | Proof |
| --- | --- |
| TC-4 | One inactive code offer is saved against an existing Event. Reopening it shows the saved code, qualifying and reward tickets, discount and checkout location. |
| TC-1 | The automatic reward applies and clears when the ticket quantity changes. |
| TC-2 | One ticket is ineligible. Two tickets remain full price without the code, get the reward after entry and lose it if the cart becomes ineligible. |
| TC-3 | One successful payment, one matching order and two issued tickets. |

Frontend `develop` at `312dda0310f3` contains the December 3 merge `557b5418b7` (compared to parent `f7ea36f7f5`). It adds the wizard under **Promote → Discounts**. The organizer needs **Manage Events**, the Events module and `enable_discounts_redesign` ON for the Venue. The backend configuration and pricing rules are compatible at `11e5691dba0c`. The three shopper cases keep the usual cart and discount field. [Frontend merge](https://github.com/showpass/showpass-frontend/commit/557b5418b79911d9d13aee085640cce9a73cfe33) · [Backend discount endpoint](https://bitbucket.org/showpass/web-app/src/11e5691dba0c71a819fcc8dad7c66f8bca7355a5/apps/financials/api/venue_based/viewsets/discounts.py)

### December 3 Dashboard source snapshot

- **Use Edit to check the whole offer.** The Discount Codes list can show **100%** without the Buy/Get quantities because the list response omits the rule. The edit screen retrieves it. [List formatting](https://github.com/showpass/showpass-frontend/blob/557b5418b79911d9d13aee085640cce9a73cfe33/packages/core/src/app-contexts/dashboard/features/discounts/data/utils/discounts-table-utils.ts#L39-L62)
- **Check a limit where you set it.** The wizard's **Review** labels **Item limit per customer** as **Per order limit**. The starter case leaves the limits at **No limit**. [Wizard steps](https://github.com/showpass/showpass-frontend/blob/557b5418b79911d9d13aee085640cce9a73cfe33/packages/core/src/app-contexts/dashboard/features/discounts/ui/components/wizard/DiscountWizardStepCards.web.tsx)
- **Bulk access in the December 3 build.** The wizard could display **Bulk discount codes** and submit it as automatic. Current `develop` hides that choice for BOGO. [December 3 access control](https://github.com/showpass/showpass-frontend/blob/557b5418b79911d9d13aee085640cce9a73cfe33/packages/core/src/app-contexts/dashboard/features/discounts/ui/components/wizard/DiscountWizardStepCards.web.tsx#L646-L705) · [Current access control](https://github.com/showpass/showpass-frontend/blob/f43c49d0eab2fa3093ddbbd5738f2409dc73fc10/packages/core/src/app-contexts/dashboard/features/discounts/ui/components/wizard/DiscountWizardStepCards.web.tsx#L695-L705)

### Written case review

On December 2, 2026, the Backend and Frontend Masters checked pricing and checkout behavior. The Release Engineer checked that the cases cover distinct outcomes. Qase Police reviewed each case on its own and the QA Lead marked the exact drafts **Ready to use**. The local case parser read 3, 6, and 5 steps respectively.

The reviewed checkout case field revisions are TC-1 `71c21d74`, TC-2 `eeb2dd06`, and TC-3 `a806b0f9`. Their fields still match the December 2 review.

On December 3, the source reviewers and Release Engineer checked the new Dashboard case against the merged wizard and the backend save. Qase Police checked the case on its own. The QA Lead marked TC-4 revision `079aa6ba` **Ready to use**. The local case parser read its nine steps. Execution remains **Not run**.

### Qase candidates

Start with the four reviewed drafts below. The expanded list covers current Buy/Get setup, application, sales and order changes on the desktop web surfaces that have source evidence. Each new row is a **candidate** with a clear pass result. All execution is **Not run**. The four starter drafts are linked below, and TC-5 through TC-37 have [[#Qase test case drafts|standalone test case drafts]] below.

| Reviewed draft | What it proves |
| --- | --- |
| [[03 Test Cases/Discounts/BOGO/Organizer and Venue/00 Organizer and Venue - How to Test#TC-4: Save and reopen a buy-one-get-one offer\|TC-4 · Save and reopen a code offer]] | Reopen the new offer under **Discount Codes**. Both ticket selections, Buy 1/Get 1, the 100% reward and **Not active** status persist. |
| [[03 Test Cases/Discounts/BOGO/Customer/00 Customer - How to Test#TC-2: Apply a buy-one-get-one code to two tickets\|TC-2 · Apply a BOGO code]] | One $20 ticket fails the quantity requirement. Two get $20 off after code entry. Dropping back to one clears the offer. |
| [[03 Test Cases/Discounts/BOGO/Customer/00 Customer - How to Test#TC-1: Apply an automatic buy-one-get-one offer\|TC-1 · Apply BOGO automatically]] | A second $20 ticket gives $20 off without a code. Removing it clears the offer. |
| [[03 Test Cases/Discounts/BOGO/Customer/00 Customer - How to Test#TC-3: Complete a buy-one-get-one order with a code\|TC-3 · Complete a BOGO purchase]] | The approved test payment matches the independently calculated charge and creates one order with two issued tickets. |

#### Dashboard → Promote → Discounts

Use a test Organization with **Manage Events**, the Events module and Discounts redesign enabled, unless the case checks access. Use owned offers with unique codes and a selectable single-day Event with unassigned, standalone tickets. The selectors can start with every ticket checked. Verify only the intended tickets are selected separately under **Customer buys** and **Customer gets**. For the theatre example, use General Admission $20, Group Admission $18 and Priority Early Entry $32 only when their order limits allow the selected quantities. Use separate offers or Events where a competing promotion could change the price. The Organizer Tester records each offer's Event, ticket types, settings, code or name, and status for the next actor. The saved offer from TC-4 stays inactive. Checkout needs a separately prepared or approved active offer.

| Candidate | Action and pass result |
| --- | --- |
| TC-5 · Save and reopen an automatic offer | Choose **Auto discount** in **Buy X, Get Y**, save, and reopen from **Discount Codes**. The access method and Buy/Get settings persist. The wizard accepts the save without a customer-entered code. |
| TC-6 · Edit the Buy and Get tickets independently | Edit an unused offer with General Admission as Buy and Priority Early Entry as Get. Change Buy to a third ticket and select Priority Early Entry again under Get. Save and reopen. Both selections show the new Buy ticket and the intended Get ticket. |
| TC-7 · Keep ticket selections when navigating the wizard | Set different Buy and Get tickets. Move back and forward without edits, then change the Buy ticket. The unchanged trip preserves both selections. Changing Buy clears the dependent Get selection. Select Get again and verify **Review** shows the new pair. |
| TC-8 · Reject incomplete or invalid setup | Try one invalid input per run: duplicate code, missing Buy or Get ticket, Get ticket from another Event, zero or over-100% percentage reward, or an end before the start. No new offer is created. For a duplicate code, record the existing row before testing and verify it stays the same. Correct the input and use a unique code to save one new offer. **Customer must buy** and **Get quantity** offer whole numbers 1–100. |
| TC-9 · Cancel an unfinished offer | Enter a fresh code and start the ticket setup. Use **Back** to return to **Basic information**, then select **Cancel**. The code is absent from **Discount Codes** and can be used for a fresh offer. |
| TC-10 · Duplicate an existing offer | Use **Duplicate** on a test code offer with distinct Buy and Get tickets. Save a new code, then reopen both offers. The copy has its own code and the same Buy/Get settings. The original still has its original code and settings. |
| TC-11 · Save limits, dates and checkout locations | Set distinct values for **Total usage limits**, **Per customer limit** and **Item limit per customer**, choose only **Online public checkout**, and set a start and end in the Venue timezone shown in the wizard. Reopen **Promotion limits** and **Active dates** to verify each saved value. Read **Item limit per customer** at its input because **Review** labels it **Per order limit**. |
| TC-12 · Activate and deactivate an offer | Use **Activate**, refresh the **Discount Codes** list, then use **Deactivate** and refresh again. The row shows **Active** and then **Not active**. The Customer Tester uses a fresh cart for the price check. |
| TC-13 · Change how an unused offer applies | Change an unused **Discount code** offer to **Auto discount**, save and reopen. Change it back and reopen again. Each access method persists and the original code is available again in code mode. |
| TC-14 · Lock the access method while the offer is in a cart | Have a Customer apply the offer in an open cart without paying. Reopen the offer as Organizer. The access method stays locked and the saved mode is unchanged. Clear the owned cart after recording the result. |
| TC-15 · Protect an offer after a sale | Open an offer with a completed test sale. Attempt to change the Buy quantity or Get ticket, then reopen. The rule is unchanged. Make an allowed description edit and verify it saves separately. |
| TC-16 · Offer BOGO on the right creation screen | For a Venue with the redesign enabled, open the Organization's **Promote → Discounts → Create discount**. **Buy X, Get Y** opens its wizard and BOGO has no bulk access choice. Check the Event-scoped Create discount menu and the legacy Organization path with the redesign disabled in already configured venues. The BOGO create option is absent on those paths. |
| TC-17 · Protect Organizer configuration from a Box Office employee | Use an account with **Use Box Office** and without **Manage Events**. The employee can sell on the assigned account but cannot open or edit the BOGO configuration. Use a permitted Organizer account as the visibility control. |
| TC-18 · Delete an unused offer | With approval to remove a test-only offer and proof it has no baskets or sales, use **Delete** and confirm. A fresh search in **Discount Codes** no longer finds that offer. |

#### Public web checkout

Start with an empty cart and a published Event supplied by the Organizer Tester. Use an active offer with the expected channel and feature settings. Compare ticket quantities, ticket amounts and the **Applied discount** before fees and tax. Clear test carts before the next scenario. For checkout cases that change quantities on **Review**, use a Venue with that control enabled.

| Candidate | Action and pass result |
| --- | --- |
| TC-19 · Count Buy 2/Get 1 at the quantity boundaries | Use one $20 Ticket Type with enough stock and an order maximum of at least six. In an automatic Buy 2/Get 1 at 100% cart, quantities 2, 3, 5 and 6 give $0, $20, $20 and $40 off respectively, with exactly the selected number of tickets. |
| TC-20 · Reward a different ticket only when it is selected | Use Buy 2 General Admission/Get up to 3 Reward tickets at 100%. A cart with only Reward tickets gets no discount. In a fresh cart, select two Buy tickets, then add two Reward tickets. Before the addition, no ticket or discount is added automatically. After it, both Reward tickets get the reduction. An unrelated ticket stays at full price. |
| TC-21 · Reward the lowest-priced eligible ticket | With separate Buy and Get ticket sets, choose one Buy ticket, two eligible Get options at $18 and $32, and an ineligible $10 ticket. Buy 1/Get 1 at 100% takes $18 off. Verify the $18 eligible ticket receives the reduction in the per-item breakdown. Mark that allocation proof pending if only the combined discount is visible. |
| TC-22 · Apply the configured reward amount without exceeding the ticket price | With a $20 reward ticket, run separate offers for 25%, $7 fixed and $25 fixed. Confirm $5, $7 and $20 off respectively. The qualifier still costs its full price. |
| TC-23 · Enforce the total reward limit | Set **Total usage limits** to 1. In a first cart with four $20 tickets, apply the code and see $20 off. With that reward still reserved, a second customer with two eligible tickets cannot use the same code. After the confirmed removal or expiry of the first reservation, a fresh qualifying cart can use the code again. |
| TC-24 · Stop repeat redemption for the same customer | Run the same sale-and-new-cart check with only **Per customer limit** or only **Item limit per customer** set to 1. After one paid redemption, the same customer cannot redeem again on that Event, while a different customer can. Keep the other usage limits unlimited. Use backend tests to check how each limit resolves its scope. |
| TC-25 · Apply an offer only during its scheduled window | Keep a code offer active and start a fresh qualifying cart before, during and after the saved window. The same code gives the configured reward only during the window. Record the displayed Venue timezone and observed times. |
| TC-26 · Remove and reapply a BOGO code | With two eligible tickets, apply the code, explicitly remove it, then enter it again. The reward clears and returns while the same two tickets stay in the cart. |
| TC-27 · Combine compatible discounts | With stacking enabled, use a 50% automatic Buy 1/Get 1 and a regular $5 per-ticket code eligible on both $20 tickets with no usage cap. On the $40 subtotal, verify $10 off from each offer and $20 in ticket charges before fees and tax. If Cart shows a combined amount, use the saved breakdown for each offer or record per-offer proof as pending. |
| TC-28 · Keep the existing offer when stacking is denied | With stacking disabled, start with an automatic BOGO and add a separate set of tickets eligible for a code offer. Enter the code. Checkout rejects it and keeps the original reward and totals. Verify the code works in a fresh cart containing only the tickets eligible for the code. |
| TC-29 · Apply two offers to separate tickets | On a Venue with multi-discount support, use two automatic offers for disjoint ticket sets. Add each set separately and then together. Each offer takes its known amount off only its own eligible tickets. Quantity edits to one set leave the other offer intact. |

#### Web Box Office

Use the assigned Venue and employee account with **Use Box Office**. For any completed cash sale, use an approved test Event and a separate test Customer identity. Give the Organizer Tester checking **Transactions** the Event, test Customer lookup, transaction ID, offer code or description, paid amount and currency, discount amount and issued quantity.

| Candidate | Action and pass result |
| --- | --- |
| TC-30 · Complete a BOGO cash sale | Refresh the earlier [[03 Test Cases/Discounts/BOGO/Box Office/00 Box Office - How to Test#TC-B01 — Box Office - Discounts - Complete an in-person cash sale with a Buy Get reward\|TC-B01]] draft. Record the Ticket Type's available stock before creating the cart. Select the Customer, add three $20 tickets under automatic Buy 2/Get 1, and complete one approved cash sale. Confirm a $20 reduction, one cash transaction, three issued tickets for that Customer and three fewer available tickets of the same type. |
| TC-31 · Respect the permitted checkout channel | Compare otherwise identical code offers with **Online public checkout** only and **Box office** only. Use fresh eligible carts in public web and **Box Office → Sell**. Each code applies in its configured checkout and leaves the price unchanged in the other. |
| TC-32 · Apply usage to the customer on the sale | Make separate eligible carts for a Customer who has already used a one-reward-per-customer code offer and a Customer who has not. In each cart, select the Customer before **Apply code** and enter the same code. The first Customer gets no reward and the second Customer gets it. |

#### Transactions, My Orders and Reports

Use the saved order ID, payment reference, expected fees and tax, and ticket quantities from the approved sale. The employee checking financial results needs the matching Transactions, Reports or adjustment permissions. Use an independent order for each operation. Record the report or file name in the run setup, with permission to see the relevant columns.

| Candidate | Action and pass result |
| --- | --- |
| TC-33 · Match the receipt, order and exports | Reopen the order and compare paid amount, ticket count, offer and usage with the saved payment and exported rows for that order. Invoice Items export labels the type **Buy/Get discount**. For a sale with compatible stacking, the invoice export includes the applied codes. Count the rewarded units as well as the issued tickets. Export proof needs the exact accessible report and columns in the run setup. |
| TC-34 · Refund the saved paid value and release usage | Use a separate order that used the last reward of an active offer. Record the paid ticket values, approved **Base refund** amount and expected inventory count after this refund. Refund all items. The refund matches the paid values under that policy, tickets are refunded, inventory matches the verified return policy and a fresh otherwise-eligible cart can use the reward. |
| TC-35 · Void tickets and release usage | Use a separate order that used the last reward. Confirm permission to void paid tickets and record the expected inventory count, then perform the approved full **Void**. Tickets become void, inventory matches the verified return policy and a fresh otherwise-eligible cart can use the reward. The transaction shows the Void without a refund payment. |
| TC-36 · Exchange using the paid ticket value | Start with an itemized test order that used the last reward and that identifies a $30 paid ticket and a $0 reward. Preview the reward alone and verify $0 merchandise credit. For the pair, verify $30 credit and a $10 merchandise balance on a $40 replacement. Original tickets stay valid and the reward stays used until the replacement completes. Then the originals become void, credit settles once and a fresh eligible cart can use the reward. Requires confirmed itemized exchange settings, permission and visible saved reward value. |
| TC-37 · Keep completed order history when an offer is disabled | Deactivate only the offer attached to the test sale. Match the saved order, receipt and report to the original payment and discount. Require a fresh qualifying cart to show no new reward. |

#### Coverage that needs a different setup or test layer

| Area | Disposition and proof |
| --- | --- |
| Widget, signed-out web, Electron, mobile and Kiosk | **Needs verification.** Use an approved Widget host, a Venue that offers **Continue as guest**, an assigned Electron or mobile app/build, or an assigned Kiosk. Verify the actual cart, customer identity and any supported code-entry and payment controls for each. Kiosk needs confirmation of which offer modes its flow supports. Repeat pricing, one order and two tickets after the path is confirmed. |
| Transfer and admission | **Needs setup.** Use issued tickets from the approved order, a supported transfer policy or Check In device, and authorized recipient or Employee. Prove one valid owner per transferred ticket or one successful admission per valid ticket, with duplicate admission rejected. |
| All rule shapes and limits | **Backend/integration.** Exhaustive quantities and combinations, overlapping Buy/Get pools, two offers competing for the same unit, stable lowest-price ties and seat allocation, zero-value rewards, fee/tax/rounding and split vs grouped allocation. Test API-only per-basket limit, global/identity/Event budgets, guest/email changes, cart reservation expiry and two carts competing for the final reward. |
| Checkout guardrails and unsupported offer types | **Backend/integration.** Prove permission and Venue isolation, rollback on invalid or partial writes (including zero or fractional Buy/Get quantities), and cache changes after save. Verify code and automatic gate differences, inclusion at exact date boundaries, timezone handling, and code rejection when BOGO is disabled. When stacking is off, entering a code second is rejected, while starting with the code keeps it without the automatic reward. Check generated bulk and incompatible apply-once combinations, and preserve unaffected prices on rejected edits. Check option absence or rejection for cross-Event Buy/Get, non-standalone or recurring ticket targets, Product/Membership rewards and bulk BOGO. Exclude Complimentary, Auto-generated, Reward Points and waitlist at runtime where applicable. |
| Purchase and adjustment recovery | **Controlled integration.** Verify price revalidation before charging, inventory and last-use locking, declined or interrupted payments, provider callbacks and retries, and single order/credit creation. A saved configuration change can reprice before charge. Confirmed payment finalization uses its saved allocation. Test partial refund or void against the saved paid allocation and remaining reward counts, and validate adjustment failure/replay without moving money twice. |
| Internal configuration and deployment | **Engineering.** Verify migration and mixed-version rollout safety, backend permissions, used-configuration locks after returns, cache consistency, saved-history behavior after retyping or deletion, and diagnostics. Admin access is outside the QA Vault workflow. |

#### Evidence for the candidate review

Current source checked at backend `81dbf90e5ea0` and frontend `f43c49d0eab2`. Public and Box Office pricing use the same Buy/Get calculation with distinct checkout channels. Automatic mode needs its own plan, Venue and rollout gates. Code mode is checked separately. Current **Review** displays Accepted Locations and date defaults as **Now** and **Never**. Source and test assertions support the expected results. Live venue settings, approval to publish the theatre Event and actual purchase or adjustment outcomes have not been verified for these candidates. [Backend Buy/Get overview](https://bitbucket.org/showpass/web-app/src/81dbf90e5ea051f7e87a786cbda1235d69bed0d2/docs/knowledge/bogo_admin_mvp_rollout.md) · [Checkout and adjustment tests](https://bitbucket.org/showpass/web-app/src/81dbf90e5ea051f7e87a786cbda1235d69bed0d2/apps/tickets/tests/test_api_buy_get_discounts.py) · [Dashboard wizard](https://github.com/showpass/showpass-frontend/blob/f43c49d0eab2fa3093ddbbd5738f2409dc73fc10/packages/core/src/app-contexts/dashboard/features/discounts/ui/components/wizard/DiscountWizardStepCards.web.tsx)

On December 15, 2026 at 10:35 a.m. MT, a complete Qase **SPT** scan returned **2,530** unique cases. Filtering titles, tags, setup, parameters and steps for BOGO and Buy/Get variants found no saved case that explicitly checks BOGO. The four nearby hits for terms such as “2 for 1” or “qualifying ticket” concerned packages, upsells or Bandsintown. Full case fields for SPT-1743, SPT-1749, SPT-3306, SPT-3308, SPT-3309, SPT-3310, SPT-3311 and SPT-4789 covered regular codes, other automatic discounts, zero-dollar checkout, discount removal or stacking. The QA Lead agreed that the four BOGO drafts add distinct checks. This scan established the baseline before publication.

On December 15, the Backend and Frontend Masters checked current behavior, Qase Police reviewed the candidate actions and results, and the QA Lead approved **candidate coverage** on revision `5a7a9d17e924`. TC-5 through TC-37 were selected for publication. The four earlier written drafts retain their existing review decisions. Execution is **Not run**.

## Qase publication preview

On December 15, 2026, the approved batch created [**Buy X Get X**](https://app.qase.io/project/SPT?suite=1271) (suite **1271**) under [**Discounts**](https://app.qase.io/project/SPT?suite=194) (suite **194**) in **SPT**. Qase assigned **SPT-6076 through SPT-6108** to **TC-5 through TC-37**. Execution is **Not run**.

The suite readback confirmed the title and parent. A full readback of all 33 saved definitions matched the approved titles, descriptions and Platform/View, preconditions, postconditions, tags, action/data/expected result in all 175 steps, and the types and values of all six Single parameters.

Qase Police reviewed each case on its own. The source and role reviews checked the organizer, checkout, Box Office and transaction paths. The QA Lead marked the exact written draft revision `4838c31aa437625bae4d7006a02a9672a335d847d8a6ed6ec726cb9d9b485d3d` **Ready to use**. The final local dry run parsed 175 steps and six Single parameters across the 33 cases.

The table lists the verified titles and suites after the December 17 update.

| Draft | Published case | Current suite | Qase title | Tags | Single parameter values | Steps |
| --- | --- | --- | --- | --- | --- | ---: |
| TC-5 | [SPT-6076](https://app.qase.io/case/SPT-6076) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Save and reopen an automatic offer | dashboard, discounts | — | 10 |
| TC-6 | [SPT-6077](https://app.qase.io/case/SPT-6077) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Change the qualifying ticket and reselect the original reward ticket | dashboard, discounts | — | 7 |
| TC-7 | [SPT-6078](https://app.qase.io/case/SPT-6078) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Keep ticket selections when moving back and forward without edits | dashboard, discounts | — | 10 |
| TC-8 | [SPT-6079](https://app.qase.io/case/SPT-6079) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Reject invalid settings and save after correction | dashboard, discounts | InvalidSetting = DuplicateCode, MissingBuyTicket, MissingGetTicket, DifferentGetEvent, ZeroPercent, AboveHundredPercent, EndBeforeStart | 9 |
| TC-9 | [SPT-6080](https://app.qase.io/case/SPT-6080) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Cancel an unsaved offer | dashboard, discounts | — | 11 |
| TC-10 | [SPT-6081](https://app.qase.io/case/SPT-6081) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Duplicate an inactive offer | dashboard, discounts | — | 7 |
| TC-11 | [SPT-6082](https://app.qase.io/case/SPT-6082) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Save and reopen usage limits, checkout locations and dates | dashboard, discounts | — | 11 |
| TC-12 | [SPT-6083](https://app.qase.io/case/SPT-6083) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Activate and deactivate an offer | dashboard, discounts | — | 5 |
| TC-13 | [SPT-6084](https://app.qase.io/case/SPT-6084) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Switch an unused offer between code and automatic | dashboard, discounts | — | 5 |
| TC-14 | [SPT-6085](https://app.qase.io/case/SPT-6085) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Block switching to automatic while a cart uses the code | dashboard, discounts, checkout | — | 4 |
| TC-15 | [SPT-6086](https://app.qase.io/case/SPT-6086) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Lock qualifying and reward settings after a sale | dashboard, discounts | Change = BuyQuantity, RewardTicket | 4 |
| TC-16 | [SPT-6087](https://app.qase.io/case/SPT-6087) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Show the offer option on redesigned Organization Discounts | dashboard, discounts | CreatePath = OrganizationRedesign, EventRedesign, OrganizationLegacy | 2 |
| TC-17 | [SPT-6088](https://app.qase.io/case/SPT-6088) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Prevent Box Office-only staff from opening the offer editor | dashboard, discounts, box-office | — | 3 |
| TC-18 | [SPT-6089](https://app.qase.io/case/SPT-6089) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Delete an unused offer | dashboard, discounts | — | 4 |
| TC-19 | [SPT-6090](https://app.qase.io/case/SPT-6090) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Give one Buy 2, Get 1 reward per group of three tickets | public, discounts | — | 4 |
| TC-20 | [SPT-6091](https://app.qase.io/case/SPT-6091) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Discount a different ticket only when the buyer selects it | public, discounts | — | 5 |
| TC-21 | [SPT-6092](https://app.qase.io/case/SPT-6092) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Discount the cheapest eligible ticket | public, discounts | — | 2 |
| TC-22 | [SPT-6093](https://app.qase.io/case/SPT-6093) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Cap the reward at the ticket price | public, discounts | RewardValue = PercentTwentyFive, FixedSeven, FixedAbovePrice | 3 |
| TC-23 | [SPT-6094](https://app.qase.io/case/SPT-6094) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Reserve the last reward until the code is removed | public, discounts | — | 4 |
| TC-24 | [SPT-6095](https://app.qase.io/case/SPT-6095) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Block a second use of the code by the same customer | public, discounts, payment | LimitType = PerCustomer, PerCustomerForEvent | 4 |
| TC-25 | [SPT-6096](https://app.qase.io/case/SPT-6096) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Apply a code only during its active dates | public, discounts | — | 3 |
| TC-26 | [SPT-6097](https://app.qase.io/case/SPT-6097) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Remove and reapply a discount code | public, discounts | — | 3 |
| TC-27 | [SPT-6098](https://app.qase.io/case/SPT-6098) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Combine an automatic reward with a regular per-ticket code | public, discounts | — | 3 |
| TC-28 | [SPT-6099](https://app.qase.io/case/SPT-6099) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Keep the automatic reward when a second offer is rejected | public, discounts | — | 4 |
| TC-29 | [SPT-6100](https://app.qase.io/case/SPT-6100) | [1274](https://app.qase.io/project/SPT?suite=1274) | Public Checkout - Buy X, Get Y - Apply two automatic offers to separate ticket types | public, discounts | — | 5 |
| TC-30 | [SPT-6101](https://app.qase.io/case/SPT-6101) | [1274](https://app.qase.io/project/SPT?suite=1274) | Box Office - Buy X, Get Y - Complete an automatic Buy 2, Get 1 cash sale | box-office, discounts, transactions | — | 6 |
| TC-31 | [SPT-6102](https://app.qase.io/case/SPT-6102) | [1274](https://app.qase.io/project/SPT?suite=1274) | Core - Buy X, Get Y - Apply a code only in the allowed checkout | checkout, discounts, box-office | AcceptedLocation = OnlineOnly, BoxOfficeOnly | 4 |
| TC-32 | [SPT-6103](https://app.qase.io/case/SPT-6103) | [1274](https://app.qase.io/project/SPT?suite=1274) | Box Office - Buy X, Get Y - Limit code use to one reward per selected customer | box-office, discounts, orders | — | 4 |
| TC-33 | [SPT-6104](https://app.qase.io/case/SPT-6104) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Match the paid order and receipt to sales and discount reports | reports, discounts, transactions | — | 5 |
| TC-34 | [SPT-6105](https://app.qase.io/case/SPT-6105) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Refund the amount paid for the tickets and release the reward | dashboard, refunds, discounts | — | 6 |
| TC-35 | [SPT-6106](https://app.qase.io/case/SPT-6106) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Void both tickets without a refund and release the reward | dashboard, transactions, discounts | — | 6 |
| TC-36 | [SPT-6107](https://app.qase.io/case/SPT-6107) | [1271](https://app.qase.io/project/SPT?suite=1271) | Box Office - Buy X, Get Y - Use the original paid ticket values for an exchange | box-office, exchanges, discounts | — | 7 |
| TC-37 | [SPT-6108](https://app.qase.io/case/SPT-6108) | [1271](https://app.qase.io/project/SPT?suite=1271) | Dashboard - Buy X, Get Y - Keep order history after deactivating an offer | dashboard, discounts, orders | — | 5 |

## Qase checkout suite move

On December 15, 2026, Qase moved **TC-19 through TC-32** from [Buy X Get X, suite 1271](https://app.qase.io/project/SPT?suite=1271) into [Core - Checkout - Discounts, suite 998](https://app.qase.io/project/SPT?suite=998). The batch covered eleven public checkout cases, two Box Office checkout cases and one case covering both channels.

The December 15 readback confirmed all 14 existing IDs in suite 998 and the other 19 published IDs in suite 1271. The saved case details matched the pre-move versions, including all 54 steps and three Single parameters for the moved cases. Execution is **Not run**.

| Draft | Qase case | Title at the time of the move | Tags | Single parameter values | Steps |
| --- | --- | --- | --- | --- | ---: |
| TC-19 | [SPT-6090](https://app.qase.io/case/SPT-6090) | Public Checkout - Discounts - Count rewards at the Buy Two, Get One quantity boundaries | public, discounts | — | 4 |
| TC-20 | [SPT-6091](https://app.qase.io/case/SPT-6091) | Public Checkout - Discounts - Discount a different ticket only when the buyer selects it | public, discounts | — | 5 |
| TC-21 | [SPT-6092](https://app.qase.io/case/SPT-6092) | Public Checkout - Discounts - Reward the cheapest eligible ticket | public, discounts | — | 2 |
| TC-22 | [SPT-6093](https://app.qase.io/case/SPT-6093) | Public Checkout - Discounts - Cap a reward at the ticket price | public, discounts | RewardValue = PercentTwentyFive, FixedSeven, FixedAbovePrice | 3 |
| TC-23 | [SPT-6094](https://app.qase.io/case/SPT-6094) | Public Checkout - Discounts - Share one available reward across customers | public, discounts | — | 4 |
| TC-24 | [SPT-6095](https://app.qase.io/case/SPT-6095) | Public Checkout - Discounts - Stop a second redemption by the same customer | public, discounts, payment | LimitType = PerCustomer, PerCustomerForEvent | 4 |
| TC-25 | [SPT-6096](https://app.qase.io/case/SPT-6096) | Public Checkout - Discounts - Apply a discount code only during its active dates | public, discounts | — | 3 |
| TC-26 | [SPT-6097](https://app.qase.io/case/SPT-6097) | Public Checkout - Discounts - Remove and reapply a buy-one-get-one code | public, discounts | — | 3 |
| TC-27 | [SPT-6098](https://app.qase.io/case/SPT-6098) | Public Checkout - Discounts - Combine an automatic reward with a regular per-ticket code | public, discounts | — | 3 |
| TC-28 | [SPT-6099](https://app.qase.io/case/SPT-6099) | Public Checkout - Discounts - Keep an automatic reward when a second offer is rejected | public, discounts | — | 4 |
| TC-29 | [SPT-6100](https://app.qase.io/case/SPT-6100) | Public Checkout - Discounts - Apply two automatic offers to distinct tickets | public, discounts | — | 5 |
| TC-30 | [SPT-6101](https://app.qase.io/case/SPT-6101) | Box Office - Discounts - Complete an automatic buy-two-get-one cash sale | box-office, discounts, transactions | — | 6 |
| TC-31 | [SPT-6102](https://app.qase.io/case/SPT-6102) | Checkout - Discounts - Apply a buy-one-get-one code only in its accepted checkout | checkout, discounts, box-office | AcceptedLocation = OnlineOnly, BoxOfficeOnly | 4 |
| TC-32 | [SPT-6103](https://app.qase.io/case/SPT-6103) | Box Office - Discounts - Limit a buy-one-get-one code to one reward per selected customer | box-office, discounts, orders | — | 4 |

## Qase title update and checkout subsuite

On December 17, 2026, Qase saved the approved title updates for **SPT-6076 through SPT-6108**. The titles follow `Surface - Buy X, Get Y - Action or result`.

Qase created [**Buy X Get X**, suite **1274**](https://app.qase.io/project/SPT?suite=1274) under [**Core - Checkout - Discounts**, suite **998**](https://app.qase.io/project/SPT?suite=998) and moved **SPT-6090 through SPT-6103** (**TC-19 through TC-32**) into it. The other 19 cases are in [**Buy X Get X**, suite **1271**](https://app.qase.io/project/SPT?suite=1271) under Dashboard Discounts.

Readback verified all 33 case IDs and titles, the new suite's parent, and its 14 checkout cases. It confirmed the saved descriptions, including Platform and View, tags, all 175 steps and all six Single parameters matched the pre-update definitions. The [[#Qase publication preview|publication table]] lists the current title and suite for each case. Execution is **Not run**.

## Qase test case drafts

The 33 cases below cover TC-5 through TC-37. Each case includes the relevant setup, controls and expected results. Their verified Qase locations are in the [[#Qase publication preview|publication table]]. Execution is **Not run**.

### TC-5: Save and reopen an automatic Buy X, Get Y offer

**Title:** Dashboard - Buy X, Get Y - Save and reopen an automatic offer

**Description:** An organizer saves an inactive Buy X, Get Y offer whose discount would apply to eligible tickets automatically after activation. Reopen the offer to verify the automatic setting, both ticket selections and the reward amount.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one upcoming, published, single-day Event reserved for testing. Record its name and date and one individual ticket type without assigned seats, called **Ticket A** in this case.
* Choose a unique **Discount description** such as `Automatic ticket offer 1234`, replacing `1234` with digits unused in **Discount Codes**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Dashboard → Promote → Discounts**, select **Create discount**, choose **Buy X, Get Y** and select **Next**. | — | The wizard opens at **Basic information**. |
| If the header says **Active**, open it and select **Deactivate**. | — | The header shows **Not active**. |
| Select **Auto discount** and enter the **Discount description**. | Your unique description | **Auto discount** is selected and the code entry field is hidden. |
| Select **Next**. | — | **Customer buys** opens without asking for a code. |
| Set **Customer must buy** to **1**. In **Select qualifying items**, choose **Event Type → Single** and use **Search event** to select the recorded Event. Leave only Ticket A selected and select **Next**. | Event name and Ticket A | **Customer gets** opens. |
| Set **Get quantity** to **1** and **Discount Amount** to **100** with the **%** unit. In **Select rewarded items**, choose **Event Type → Single**, search for the same Event and leave only Ticket A selected. Select **Next**. | Ticket A, 100% off | **Promotion limits** opens. |
| Keep the usage limits at **No limit** and leave **Online public checkout** selected. Select **Next**, leave the date fields blank and select **Next** again. | — | **Review** shows one Ticket A under **Purchase requirement** and one Ticket A at 100% off under **Reward**. |
| Select **Save**. In **Discount Codes**, enter the exact description in **Search discount code**. | Your unique description | One new **Buy X, Get Y** row matches the description and shows **Not active**. |
| Open the new row's menu and select **Edit**. | — | **Basic information** still shows **Auto discount** and the saved description, with the code entry field hidden. |
| Select **Next** through **Customer buys** and **Customer gets** without making edits. | — | Both steps retain the same Event, Ticket A and quantity **1**. **Customer gets** retains **100%**. |

**Postconditions:**

* Record the exact description, Event and **Not active** status of the new offer. Leave it inactive and exit without saving further changes.

### TC-6: Change a qualifying ticket and keep the intended reward

**Title:** Dashboard - Buy X, Get Y - Change the qualifying ticket and reselect the original reward ticket

**Description:** An organizer changes the ticket a customer needs to buy and deliberately reselects the original discounted ticket. Reopening the offer shows that the new ticket qualifies and the original ticket still receives the reward.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one upcoming, published, single-day Event reserved for testing that has three different individual ticket types without assigned seats. Record the names as **Original Buy**, **Get** and **New Buy**.
* Have the code of an inactive, unused test offer for this Event. In **Promote → Discounts → Discount Codes**, it must show **Buy X, Get Y** and **Not active**. Its settings must be **Discount code**, Buy **1** Original Buy, Get **1** Get at **100%** off. It must have no cart or sale activity.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Dashboard → Promote → Discounts → Discount Codes**. Find the exact code with **Search discount code** and select **Edit** from the row's menu. | Existing code | The matching offer opens and shows **Not active**. |
| Select **Next** to open **Customer buys**. | — | Only Original Buy is selected in **Select qualifying items**, and **Customer must buy** is **1**. |
| Clear Original Buy and select New Buy on the same Event. Select **Next**. | New Buy ticket | **Customer gets** opens with the previous ticket selection cleared. |
| In **Select rewarded items**, use **Event Type → Single** and **Search event** to open the same Event. Leave only Get selected and select **Next**. | Original Get ticket | **Promotion limits** opens. |
| Select **Next** through **Promotion limits** and **Active dates**. | — | **Review** shows only New Buy under **Purchase requirement** and only Get under **Reward**, with quantities **1** and reward **100%**. |
| Select **Save**. Find the same code in **Discount Codes** and select **Edit**. | Same code | Exactly one row shows the existing code and **Not active** status. |
| Open **Customer buys** and **Customer gets** without editing the form. | — | Only New Buy is selected under **Select qualifying items**, and only Get is selected under **Select rewarded items**. |

**Postconditions:**

* Record the code and the saved Buy and Get ticket names. Leave the edited offer **Not active**.

### TC-7: Keep the Buy and Get tickets when moving back and forward

**Title:** Dashboard - Buy X, Get Y - Keep ticket selections when moving back and forward without edits

**Description:** An organizer chooses one ticket a customer must buy and a different ticket that gets the discount. Navigating without edits keeps both choices. Changing the ticket a customer must buy clears the reward ticket so the organizer can choose it again.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one upcoming, published, single-day Event reserved for testing with three different individual ticket types without assigned seats. Record the Event name and the ticket names as **Original Buy**, **Get** and **New Buy**.
* Choose an unused code beginning with `BOGOQA` followed by digits. Use that code as the **Discount description** too.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Dashboard → Promote → Discounts**, select **Create discount**, choose **Buy X, Get Y** and select **Next**. | — | The wizard opens at **Basic information**. |
| Select **Discount code**, enter the new code and **Discount description**, then select **Next**. | Same unused code in both fields | **Customer buys** opens. |
| Set **Customer must buy** to **1**. Under **Select qualifying items**, choose **Event Type → Single**, find the Event with **Search event** and leave only Original Buy selected. Select **Next**. | Original Buy ticket | **Customer gets** opens. |
| Set **Get quantity** to **1** and **Discount Amount** to **100** with the **%** unit. Under **Select rewarded items**, choose **Event Type → Single**, find the same Event and leave only Get selected. Select **Next**. | Get ticket | **Promotion limits** opens. |
| Select **Back** twice. | — | **Customer buys** still shows Original Buy as the only qualifying ticket. |
| Select **Next** without editing the Buy selection. | — | **Customer gets** still shows Get as the only selected reward ticket. |
| Select **Back**, clear Original Buy and select only New Buy. Select **Next**. | New Buy ticket | **Customer gets** has no selected reward ticket. |
| Search for the same Event under **Select rewarded items** and select only Get again. Select **Next**. | Same Get ticket | The wizard advances to **Promotion limits**. |
| Keep **Online public checkout** selected and use **Next** through **Promotion limits** and **Active dates**. | No date window | **Review** shows New Buy under **Purchase requirement** and Get under **Reward**. |
| Use **Back** to return to **Basic information**, select **Cancel**, then search for the exact code in **Discount Codes**. | Your unused code | **Discount Codes** has no row for the code. |

**Postconditions:**

* The offer was discarded before saving.

### TC-8: Reject invalid Buy X, Get Y settings and save after correction

**Title:** Dashboard - Buy X, Get Y - Reject invalid settings and save after correction

**Description:** An organizer prepares a Buy X, Get Y offer. Run once for each value of **InvalidSetting**, using a fresh offer each time. Try the one invalid setting in the table, verify how the wizard blocks it, then use the listed correction and save.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

| InvalidSetting | What to enter and check | Correction |
| --- | --- | --- |
| DuplicateCode | In **Basic information**, enter the recorded existing code. Complete the valid steps and select **Save** on **Review**. Saving is rejected and the wizard remains open. | Go back to **Basic information** and replace the existing code with your unused code. |
| MissingBuyTicket | In **Customer buys**, select **1** and leave **Select qualifying items** empty. **Next** keeps you on **Customer buys** and shows that a qualifying ticket is required. | Find the Event and select only the Buy ticket. |
| MissingGetTicket | In **Customer gets**, enter the normal quantity and amount but leave **Select rewarded items** empty. **Next** keeps you on **Customer gets** and shows that a ticket is required. | Find the same Event and select only the Get ticket. |
| DifferentGetEvent | In **Customer gets**, select the Get ticket from the second Event instead. **Next** keeps you there and shows **Reward tickets must belong to the qualifying event**. | Remove the second Event selection. Search for the first Event and select only its Get ticket. |
| ZeroPercent | Enter **0** in **Discount Amount** with **%** selected. **Next** stays on **Customer gets** and shows that the amount must be greater than 0. | Replace **0** with **100**. |
| AboveHundredPercent | With **%** selected, highlight **100** in **Discount Amount** and paste **101**. The field does not accept **101**. Check the field before selecting **Next**. | Use **100** for the saved offer. |
| EndBeforeStart | In **Active dates**, set tomorrow as both dates in the displayed Venue timezone, with **Start Time** at **11:00 a.m.** and **End Time** at **10:00 a.m.** **Next** stays on **Active dates** and shows that the end must be after the start. | Change **End Time** to **12:00 p.m.** and leave both dates as entered. |

**Tags:** dashboard, discounts

**Parameters:**
InvalidSetting: DuplicateCode, MissingBuyTicket, MissingGetTicket, DifferentGetEvent, ZeroPercent, AboveHundredPercent, EndBeforeStart

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one upcoming, published, single-day Event reserved for testing with two different individual ticket types without assigned seats. Record the Event name and its **Buy** and **Get** ticket names.
* For **DifferentGetEvent**, record the name of a second upcoming, published, single-day Event in the same Organization and the name of one individual ticket without assigned seats on that Event.
* Choose an unused code beginning with `BOGOQA` followed by digits for each run. Use that unused code as the **Discount description**, including on the duplicate-code attempt.
* For **DuplicateCode**, find an existing inactive test code using **Dashboard → Promote → Discounts → Discount Codes → Search discount code**. Record its code, description and status before starting.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Dashboard → Promote → Discounts**, select **Create discount**, choose **Buy X, Get Y** and select **Next**. | — | The wizard opens at **Basic information**. |
| If the header says **Active**, open it and select **Deactivate**. | — | The header shows **Not active**. |
| Select **Discount code**, enter the code and **Discount description**, and select **Next**. | Your unused code and description, except for the code specified by **DuplicateCode** | **Customer buys** opens. |
| Open **Customer must buy** and check the quantity choices. Use **1**. Under **Select qualifying items**, set **Event Type → Single** and use **Search event** to find the first Event. Leave only its Buy ticket selected, unless the scenario says to leave the selection empty. Select **Next**. | Buy ticket from the first Event | The quantity choices are whole numbers **1–100**. For **MissingBuyTicket**, confirm the table's error, correct the input and select **Next** again. **Customer gets** opens. |
| Open **Get quantity** and check the quantity choices. Use **1** and enter **100** in **Discount Amount** with the **%** unit. Under **Select rewarded items**, set **Event Type → Single**, find the first Event with **Search event** and leave only Get selected. Follow the table if the selected scenario changes this step. Select **Next**. | Get ticket from the first Event, with the selected scenario's exception | The quantity choices are whole numbers **1–100**. Confirm the table's rejection where applicable. With the corrected settings, **Promotion limits** opens. |
| Leave **Online public checkout** selected and select **Next**. On **Active dates**, leave the dates blank unless the scenario says to set them. Select **Next**. | Date and time values for **EndBeforeStart** only | For **EndBeforeStart**, confirm the table's error, correct the end time and select **Next** again. **Review** opens. |
| Select **Save**. For **DuplicateCode**, confirm the rejection, select **Basic information** in the wizard, replace the code with the unused code and use **Next** to return to **Review**. Select **Save** again. | Unused code on the final attempt | The corrected offer saves and **Discount Codes** opens. |
| Search for the unused code and select **Edit** from the matching row. Go to the screen where you made the correction. | Unused code | Exactly one **Not active** offer has the new code, and the corrected value or selection is saved. |
| For **DuplicateCode** only, return to **Discount Codes** without saving edits and search for the original code. | Recorded existing code | Exactly one row matches the original code, with its recorded description and status. |

**Postconditions:**

* Leave the corrected offer **Not active** and record its code and the error or final result for the selected scenario.

### TC-9: Cancel an unfinished Buy X, Get Y offer

**Title:** Dashboard - Buy X, Get Y - Cancel an unsaved offer

**Description:** An organizer starts setting up a Buy X, Get Y offer and cancels it before saving. The unfinished offer is absent from **Discount Codes**, and the same code can be saved in a fresh offer.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one upcoming, published, single-day Event reserved for testing. Record the Event name and one individual ticket type without assigned seats, called **Ticket A** in this case.
* Choose an unused code beginning with `BOGOQA` followed by digits. Confirm that **Search discount code** in **Dashboard → Promote → Discounts → Discount Codes** shows no exact match.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Dashboard → Promote → Discounts**, select **Create discount**, choose **Buy X, Get Y** and select **Next**. | — | The wizard opens at **Basic information**. |
| Select **Discount code**, enter the unused code and give it the **Discount description** `Canceled attempt`, followed by the code. Select **Next**. | Unused code | **Customer buys** opens. |
| Set **Customer must buy** to **1**. Use **Event Type → Single** and **Search event** to select the Event. Leave only Ticket A selected. | Recorded Event and Ticket A | Ticket A is selected as the only qualifying ticket. |
| Select **Back**, then **Cancel**. | — | The wizard closes and **Discount Codes** opens. |
| Search for the exact code in **Search discount code**. | The code from the canceled offer | The list has no row with that exact code. |
| Select **Create discount**, choose **Buy X, Get Y** and select **Next**. | — | A fresh **Basic information** screen opens with an empty code field. |
| Set the status to **Not active** using the header's **Deactivate** action if needed. Choose **Discount code**, enter the same code and set **Discount description** to `Saved after cancel` followed by the code. Select **Next**. | Same code, different description | **Customer buys** opens in the fresh offer. |
| Set **Customer must buy** to **1** and use **Event Type → Single** and **Search event** to select only Ticket A. Select **Next**. | Ticket A | **Customer gets** opens. |
| Set **Get quantity** to **1** and **Discount Amount** to **100** with **%**. Use **Event Type → Single** and **Search event** to select only Ticket A from the same Event, then select **Next**. | Ticket A, 100% off | **Promotion limits** opens. |
| Keep **Online public checkout** selected. Use **Next** through **Promotion limits** and **Active dates** and select **Save** on **Review**. | No date window | The fresh offer saves and **Discount Codes** opens. |
| Search for the exact code again in **Search discount code**. | Same code | Exactly one row shows that code and the `Saved after cancel` description with **Not active** status. |

**Postconditions:**

* Leave the fresh offer **Not active** and record its code and description.

### TC-10: Duplicate an inactive Buy X, Get Y offer

**Title:** Dashboard - Buy X, Get Y - Duplicate an inactive offer

**Description:** An organizer copies an inactive offer to a new code. Reopen both offers to verify that they are separate and each retains the intended tickets, quantities and reward.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one upcoming, published, single-day Event reserved for testing with two different individual ticket types without assigned seats. Record the Event name and the **Buy** and **Get** ticket names.
* Have the code and description of an inactive, unused test offer for this Event. In **Promote → Discounts → Discount Codes**, it must show **Buy X, Get Y** and **Not active**, with **Discount code**, Buy **2** Buy and Get **1** Get at **50%** off. It must have no cart or sale activity.
* Choose an unused code beginning with `BOGOQA` followed by digits for the copy and use `Copy` followed by that code as the new description.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Dashboard → Promote → Discounts → Discount Codes**, use **Search discount code** to find the original. Open its row menu and select **Duplicate**. | Original code | A new **Basic information** screen opens with **Discount code** selected, the original description and an empty code field. |
| If the header says **Active**, open it and select **Deactivate**. | — | The new offer shows **Not active**. |
| Enter the unused code and the copy's description. Select **Next**. | New code and description | **Customer buys** shows **2** and only the original Buy ticket. |
| Select **Next** without editing the Buy section. | — | **Customer gets** shows **1**, **50%**, and only the original Get ticket. |
| Select **Next** through **Customer gets**, **Promotion limits** and **Active dates**. Select **Save** on **Review**. | — | The new offer saves and **Discount Codes** opens. |
| Search for the new code and open **Edit** from the matching row. Use **Next** to read the Buy and Get steps. | Copy's code | One **Not active** offer has the new code, copy description, Buy **2**, Get **1**, **50%** and the original ticket selections. |
| Return to **Discount Codes** without saving edits. Find the original code and choose **Edit**, then use **Next** to read the Buy and Get steps. | Original code | The original offer still shows its recorded code and description, **Not active** status, Buy **2**, Get **1**, **50%** and the original ticket selections. |

**Postconditions:**

* Leave both offers **Not active** and record their separate codes.

### TC-11: Save and reopen offer limits, checkout locations and dates

**Title:** Dashboard - Buy X, Get Y - Save and reopen usage limits, checkout locations and dates

**Description:** An organizer sets how many discounted tickets the offer can give, where customers can use it, and when it starts and ends. Reopen the offer to check each saved value in its own field.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in to the Dashboard for a test Organization with **Manage Events** permission.
* The Organization has the Events module and `enable_discounts_redesign` is ON for its Venue.
* Use one published, single-day Event reserved for testing that takes place at least one week from now. Record its name and one individual ticket type without assigned seats, called **Ticket A** in this case.
* Choose an unused code beginning with `BOGOQA` followed by digits. Use that code as the **Discount description** too.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Dashboard → Promote → Discounts**, select **Create discount**, choose **Buy X, Get Y** and select **Next**. | — | The wizard opens at **Basic information**. |
| If the header says **Active**, open it and select **Deactivate**. | — | The new offer shows **Not active**. |
| Select **Discount code** and enter the new code and **Discount description**. Select **Next**. | Same unused code in both fields | **Customer buys** opens. |
| Set **Customer must buy** to **1**. Under **Select qualifying items**, choose **Event Type → Single** and use **Search event** to select the Event. Leave only Ticket A selected and select **Next**. | Ticket A | **Customer gets** opens. |
| Set **Get quantity** to **1** and **Discount Amount** to **100** with the **%** unit. Under **Select rewarded items**, choose **Event Type → Single** and use **Search event** to select only Ticket A from the same Event. Select **Next**. | Ticket A, 100% off | **Promotion limits** opens. |
| Select **Set a limit** under each of the three limit headings and enter its value. | **Total usage limits** = **20**. **Per customer limit** = **4**. **Item limit per customer** = **2**. | Each limit field displays its assigned value. |
| Under **Accepted Locations**, select **Online public checkout** and clear **Box office**. Select **Next**. | Online public checkout only | **Active dates** opens. |
| Set and record all four fields using the Venue timezone displayed beside the time fields. Select **Next**. | **Start Date** tomorrow and **Start Time** **10:00 a.m.**. **End Date** the following day and **End Time** **4:00 p.m.**. | **Review** shows the selected start and end and lists only **Online public checkout** under **Accepted Locations**. |
| Select **Save**. Find the exact code in **Discount Codes** and use the row menu to select **Edit**. | New code | One **Buy X, Get Y** row has that code and shows **Not active**. The saved offer opens. |
| Select **Next** to reach **Promotion limits**. Read each number in its own field. | 20 total, 4 per customer, 2 items per customer | All three inputs retain their exact values and only **Online public checkout** is selected. |
| Select **Next** to open **Active dates**. Compare the four fields with your recorded values and timezone. | Recorded start and end dates and times | All four fields retain the saved values in the displayed Venue timezone. |

**Postconditions:**

* Leave the saved offer **Not active** and record the code, three limits, checkout location and dated time window.

### TC-12: Activate and deactivate a Buy X, Get Y offer

**Title:** Dashboard - Buy X, Get Y - Activate and deactivate an offer

**Description:** An organizer changes the status of an offer that gives a discount when a customer buys the required tickets. The status survives a refresh after both changes.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in as an organizer with **Manage Events** in a test Organization that has Events and the Discounts redesign enabled.
* Have the exact code of an unused **Buy X, Get Y** offer in that Organization. It must be **Not active** and reserved for this test. Keep the code out of other test runs while the offer is active.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Promote → Discounts → Discount Codes** and use **Search discount code** to find the offer. | Exact code | The matching **Buy X, Get Y** row shows **Not active**. |
| Open the row menu and select **Activate**. | — | The row shows **Active**. |
| Refresh the page and search the code again. | Same code | The row still shows **Active**. |
| Open the row menu and select **Deactivate**. | — | The row shows **Not active**. |
| Refresh and find the same row again. | Same code | The row still shows **Not active**. |

**Postconditions:**

* Leave the offer **Not active**.

### TC-13: Change how a new offer applies

**Title:** Dashboard - Buy X, Get Y - Switch an unused offer between code and automatic

**Description:** An organizer switches a ticket offer from **Discount code**, which a customer enters at checkout, to **Auto discount**, which applies on its own, then switches it back. The original code is still saved.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Use a test Organization with the Events module, Discounts redesign and **Manage Events** access.
* Get the exact code and Event name of an inactive **Buy X, Get Y** offer using **Discount code**. The offer must have never been applied to a cart or used on an order.
* The offer requires one General Admission ticket and gives 100% off one additional General Admission ticket for the same Event. Record its unique saved description and the current qualifying and reward selections.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Promote → Discounts → Discount Codes**, search for the exact code and select **Edit** from its row menu. | Original code | **Basic information** shows **Discount code** and the recorded code. |
| Select **Auto discount**, use **Next** through **Review**, and choose **Save**. | Keep the saved ticket selections and reward | One matching **Buy X, Get Y** offer is listed. |
| In **Discount Codes**, enter the saved description in **Search discount code** and use **Edit** on the matching row. | Exact saved description | **Basic information** has **Auto discount** selected. |
| Select **Discount code**, use **Next** through **Review**, and choose **Save**. | Original code | The saved row still has the original code. |
| Reopen the row and check **Basic information**, **Customer buys**, and **Customer gets**. | Recorded Event and ticket selections | **Discount code** and the original code persist, along with one General Admission ticket on each side and the 100% reward. |

**Postconditions:**

* Leave the original offer **Not active** in **Discount code** mode.

### TC-14: Lock the access method while an offer is in checkout

**Title:** Dashboard - Buy X, Get Y - Block switching to automatic while a cart uses the code

**Description:** Once a customer applies a ticket offer to an open cart, the organizer cannot switch it from code entry to automatic application.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Tags:** dashboard, discounts, checkout

**Preconditions:**

* Use separate test sessions for a customer and an organizer with **Manage Events** in the same test Organization. The Organization has Events and the Discounts redesign enabled.
* Have the Event page link and exact code of an active **Buy X, Get Y** offer available for **Online public checkout**. The offer is set to **Discount code** and gives 100% off one of two selected $20 General Admission tickets. The Event is published, has two tickets available, and has no competing discounts.
* The setup record shows `enable_bogo_discounts` is ON for the test environment. Record the Event’s ticket button label, usually **Buy Tickets**. Start with an empty customer cart and an offer with no prior cart or sale use.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the organizer, open **Promote → Discounts → Discount Codes**, find the code, and select **Edit**. | Exact code | **Basic information** has **Discount code** selected and **Auto discount** is available. |
| As the customer, open the supplied Event page, select the recorded ticket button, choose two **General Admission** tickets, and select **Checkout**. | 2 × $20 | **Cart** shows two tickets and no **Applied discount**. |
| Open **Add discount or gift cards**, enter the code under **Add discount**, and select **Apply**. | Same code | **Applied discount** shows $20 off. Leave the cart open at **Review**. |
| In the organizer session, reopen the same offer through **Edit**. | Same code | **Discount code** is still selected and **Auto discount** cannot be selected. |

**Postconditions:**

* In the customer session use **Remove** beside the tickets on **Review**, then confirm **Remove**. Verify the cart is empty and stop before payment.

### TC-15: Protect ticket settings after a sale

**Title:** Dashboard - Buy X, Get Y - Lock qualifying and reward settings after a sale

**Description:** After a customer has used a ticket offer on a completed order, the organizer can update its description. The purchase requirement and reward ticket remain protected.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

Run each Change value separately against the same original ticket rule.

| Change | What to try |
| --- | --- |
| BuyQuantity | On **Customer buys**, try changing **Customer must buy** from 1 to 2. If this resets the reward selection, restore the original Reward ticket before trying to save. |
| RewardTicket | On **Customer gets**, under **Select rewarded items**, try replacing the saved Reward ticket with the supplied Alternative ticket. Leave the Buy ticket and both quantities as recorded. |

**Tags:** dashboard, discounts

**Parameters:**

Change: BuyQuantity, RewardTicket

**Preconditions:**

* Use an organizer with **Manage Events** in a test Organization with Events and the Discounts redesign enabled.
* Get the exact code and recorded order ID for an offer used on a completed test sale. It requires one ticket of the recorded Buy Ticket Type and gives 100% off one ticket of the recorded Reward Ticket Type. A third standalone ticket type on the same Event is available as the Alternative. Record the saved description and all three Ticket Type names.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Promote → Discounts → Discount Codes**, find the offer by code, select **Edit**, and check **Customer buys** and **Customer gets**. | Recorded ticket names and quantities | Buy and Get each show quantity 1 and the two originally recorded ticket selections. |
| Try the selected **Change**. If the form allows it, advance to **Review** and choose **Save**. | Selected Change mapping | The protected change is blocked by the form or rejected when saved. |
| Return to **Discount Codes** and reopen the original offer using **Edit**. | Original code | Original Buy quantity, Buy ticket, Get quantity, Reward ticket and 100% reward are still saved. |
| On **Basic information**, add “ description check” to **Discount description**. Advance to **Review** and save. Reopen the same offer. | Recorded description followed by the suffix | The new description is saved and the original Buy/Get settings still match. |

**Postconditions:**

* Restore the original description on the test offer and verify it after reopening. Keep the completed order.

### TC-16: Find Buy X, Get Y on the Organization Discounts page

**Title:** Dashboard - Buy X, Get Y - Show the offer option on redesigned Organization Discounts

**Description:** The organizer uses the Organization-wide Discounts page to create a Buy X, Get Y ticket offer. The available options change with the selected screen and the Organization's Discounts redesign setting.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

Run each CreatePath once. Use the Organization and Event from the recorded setup.

| CreatePath | Where to start and what to expect |
| --- | --- |
| OrganizationRedesign | In the redesign-enabled Organization, open **Promote → Discounts**, then **Create discount**. **Buy X, Get Y** is available. |
| EventRedesign | In the same Organization, open the supplied Event in **Manage Events** and select its **Discounts** page under **Promote**. **Create discount** offers the Event's available discount types without **Buy X, Get Y**. |
| OrganizationLegacy | In the Organization with the redesign disabled, open **Promote → Discounts** and select **Create discount** in the header. **Discount Code** is available without **Buy X, Get Y**. |

**Tags:** dashboard, discounts

**Parameters:**

CreatePath: OrganizationRedesign, EventRedesign, OrganizationLegacy

**Preconditions:**

* Use test Organizations where the Events module is enabled and the organizer has **Manage Events**. Have a setup record naming one with the Discounts redesign enabled and one with it disabled. For the Event path, have the name of an existing Event in the enabled Organization. Use the saved settings and leave them as supplied.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the screen and create choices for the selected **CreatePath**. | Selected CreatePath mapping | The matching screen opens and the availability of **Buy X, Get Y** matches the mapping. |
| For **OrganizationRedesign**, choose **Buy X, Get Y** and select **Next**. For the other paths, close the create choices. | Selected CreatePath | When the wizard opens, **Basic information** offers **Discount code** and **Auto discount**, without a **Bulk discount codes** choice. The other paths return to the Discounts page. |

**Postconditions:**

* If the wizard is open, select **Cancel** on **Basic information** without saving.

### TC-17: Keep offer setup limited to organizers with Manage Events

**Title:** Dashboard - Buy X, Get Y - Prevent Box Office-only staff from opening the offer editor

**Description:** Staff who can sell tickets in Box Office cannot open the organizer's Buy X, Get Y offer editor.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebBoxOffice | Desktop |

**Tags:** dashboard, discounts, box-office

**Preconditions:**

* Have two accounts in the same test Organization with Events and Discounts redesign enabled. The organizer has **Manage Events**. The employee has **Use Box Office** and does not have **Manage Events**.
* Have the exact code of an existing **Buy X, Get Y** offer and the name of an upcoming Event that the employee can sell in Box Office. Use separate browser sessions.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the organizer, open **Promote → Discounts → Discount Codes**, find the code, and select **Edit**. Copy the editor address from the browser. | Exact code | The organizer sees **Basic information** and the saved offer. |
| As the employee, open **Box Office → Sell** and find the assigned Event. | Recorded Event name | The employee can open the Sell screen and find the Event. |
| In the employee session, open the editor address copied from the organizer session. | Same Organization and saved offer | The Dashboard shows **It appears you don't have permission to view this page.** The offer's fields and **Save** remain unavailable. |

**Postconditions:**

* Exit both screens without selling tickets or saving an offer.

### TC-18: Delete an unused Buy X, Get Y offer

**Title:** Dashboard - Buy X, Get Y - Delete an unused offer

**Description:** An organizer deletes an approved test offer that has never been used. A fresh search no longer finds it.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Tags:** dashboard, discounts

**Preconditions:**

* Sign in as an organizer with **Manage Events** in a test Organization with Events and the Discounts redesign enabled.
* Have explicit approval to delete one dedicated test **Buy X, Get Y** offer. Record its exact code and description. The organizer who prepared it must have confirmed it was never activated, applied to a cart, or used on an order. Stop if the saved offer or approval cannot be matched.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Promote → Discounts → Discount Codes** and search for the exact code. | Approved code and description | One matching **Buy X, Get Y** row is **Not active**. |
| Open that row's menu and choose **Delete**. | Matching row only | The **Delete discount** confirmation opens. |
| Select **Delete** in the confirmation. | — | The approved offer disappears from the list. |
| Refresh the page and search the same code. | Same exact code | No matching row is returned. |

**Postconditions:**

* Record the removed test code and its verification result.

### TC-19: Count rewards at the Buy Two, Get One quantity boundaries

**Title:** Public Checkout - Buy X, Get Y - Give one Buy 2, Get 1 reward per group of three tickets

**Description:** Checks how many of the selected tickets get the discount. Every group of three $20 tickets gives one $20 reward. Ticket amounts below exclude fees and tax.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer in a desktop browser with an empty cart.
* Open the Organizer Tester's setup record for this test environment. Match the public Event URL, published Event ID, **General Admission** ticket ID and offer ID. The ticket is $20 CAD, has at least six unassigned tickets available and permits six per order.
* The saved offer is Active, allows **Online public checkout** and uses **Auto discount**. Buy 2 and Get 1 use the same **General Admission** type. Get is 100% off. All usage limits are unlimited. This Event has no other offers or credits.
* The record shows `enable_bogo_discounts` and `enable_multi_auto_discount` ON, the Venue ID included in `multi_auto_discount_venue_ids`, **Allow auto discount** and **Allow multi discounts** ON at a Standard or Premium Venue, and `enable_customer_basket_extend` ON for **Review** quantity edits. Mark **Blocked** before adding tickets if the setup record is missing. Once **Review** opens, record a missing quantity control as a failure if its setting was confirmed.
* Record the ticket button label on the Event page, usually **Buy Tickets**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event, select the recorded ticket button, choose two **General Admission** tickets and select **Checkout**. | 2 tickets | **Cart** shows 2 tickets, **Subtotal** $40, and no **Applied discount**. |
| On **Review**, select **+** once and wait for **Cart** to update. | 3 tickets | **Cart** shows 3 tickets, **Subtotal** $60, and $20 off. |
| On **Review**, increase the quantity to five, waiting for each update. | 5 tickets | **Cart** shows 5 tickets, **Subtotal** $100, and $20 off. |
| On **Review**, select **+** once and wait for **Cart** to update. | 6 tickets | **Cart** shows 6 tickets, **Subtotal** $120, and $40 off. |

**Postconditions:**

* On **Review**, select **Remove** beside **General Admission** and confirm **Remove**. Verify **Cart** is empty before leaving. Stop before payment.

### TC-20: Discount a different ticket only when the buyer selects it

**Title:** Public Checkout - Buy X, Get Y - Discount a different ticket only when the buyer selects it

**Description:** Two General Admission tickets qualify the buyer for a discount on up to three Reward Admission tickets. The buyer can use part of the reward by selecting just two. The regular Extra Admission ticket stays full price.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer in a desktop browser with an empty cart.
* Open the Organizer Tester's setup record. Match the published Event ID and public URL, ticket type IDs and offer ID. The Event has unassigned **General Admission** at $30 CAD with two available, **Reward Admission** at $20 with at least three available and **Extra Admission** at $10 with one available. The tickets can be selected together.
* The saved Active **Auto discount** has **Online public checkout** enabled, **Customer must buy** 2 General Admission and **Get quantity** 3 Reward Admission at 100% off. All limits are unlimited. The unrelated Extra Admission ticket is outside the offer. There are no other offers or credits.
* The record shows `enable_bogo_discounts` and `enable_multi_auto_discount` ON, the Venue ID in `multi_auto_discount_venue_ids`, and a Standard or Premium Venue with **Allow auto discount** and **Allow multi discounts** ON. Mark **Blocked** before adding tickets if any setup is missing.
* Before checkout, record who can provide the authorized saved item breakdown for this run. Match it by cart ID, test customer, Event and checkout time. The cart totals can still be checked if this evidence is unavailable.
* Record the ticket button label on the Event page, usually **Buy Tickets**.
* Record the evidence reviewer’s name and run-evidence location in the setup record. Give that reviewer the test customer, Event and checkout start time. Ask them to return one matching cart ID, its ticket type IDs, the recorded offer IDs and the discount by ticket type in the run evidence. Mark the detailed proof Blocked if that cart cannot be uniquely matched.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event. Select the recorded ticket button, choose two **Reward Admission** tickets and select **Checkout**. | 2 Reward Admission | **Cart** shows those two tickets, **Subtotal** $40, and no **Applied discount**. |
| On **Review**, remove the selected ticket type and confirm **Remove**. Reopen the same Event, choose two **General Admission** tickets using the recorded ticket button and select **Checkout**. | 2 General Admission | **Cart** shows only the two General Admission tickets, **Subtotal** $60, and no **Applied discount**. |
| Clear **Cart** on **Review**. Reopen the Event and use the recorded ticket button to select two of each eligible type, then select **Checkout**. | 2 General Admission + 2 Reward Admission | **Cart** shows all 4 selected tickets, **Subtotal** $100, and $40 off. |
| Clear **Cart** again. Reopen the Event and repeat the previous selection with one **Extra Admission** ticket, then select **Checkout**. | 2 General Admission + 2 Reward Admission + 1 Extra Admission | **Cart** shows 5 tickets, **Subtotal** $110, and the same $40 off. The ticket amount after the discount is $70, $10 more than before. |
| Ask the authorized test evidence reviewer for the saved item breakdown matched to this cart using the test customer, Event and checkout time. | 2 rewarded Reward Admission tickets at $20 off each. $0 off the other ticket types. | The $40 belongs to both chosen Reward Admission tickets. Mark allocation proof **Blocked** if the breakdown for this cart is unavailable. |

**Postconditions:**

* On **Review**, remove each selected ticket type and confirm each removal. Verify **Cart** is empty. Stop before payment.

### TC-21: Reward the cheapest eligible ticket

**Title:** Public Checkout - Buy X, Get Y - Discount the cheapest eligible ticket

**Description:** The customer selects one qualifying ticket and three other tickets. Only the two reward types can receive the discount. The $18 reward gets the reduction even though an ineligible $10 ticket costs less.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer with an empty cart. Use the published test Event from the Organizer Tester's setup record. Match the public Event URL, Event ID, offer ID and four unassigned ticket type IDs. All four must be available for purchase together. Use **General Admission** $30 CAD, **Balcony Reward** $18, **Orchestra Reward** $32 and **Extra Admission** $10.
* The active offer is **Auto discount** with **Online public checkout**, **Customer must buy** 1 General Admission, **Get quantity** 1 at 100% off, and only Balcony Reward and Orchestra Reward as rewarded types. All limits are unlimited. There are no other offers or credits.
* The record shows `enable_bogo_discounts` and `enable_multi_auto_discount` ON, the Venue ID in `multi_auto_discount_venue_ids`, and a Standard or Premium Venue with **Allow auto discount** and **Allow multi discounts** ON. Mark **Blocked** before adding tickets if the matching setup is missing.
* Identify the authorized test evidence reviewer and where they will provide the saved item-level breakdown for this exact cart. The breakdown must include the cart ID, all four ticket type IDs and the discount amount for each type. The cart total can be checked independently if the breakdown is unavailable.
* Record the ticket button label on the Event page, usually **Buy Tickets**.
* Record the evidence reviewer’s name and run-evidence location in the setup record. Give that reviewer the test customer, Event and checkout start time. Ask them to return one matching cart ID, its ticket type IDs, the recorded offer IDs and the discount by ticket type in the run evidence. Mark the detailed proof Blocked if that cart cannot be uniquely matched.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| On the Event page, select the recorded ticket button. Select one ticket of each displayed type and then select **Checkout**. | 1 General Admission, 1 Balcony Reward, 1 Orchestra Reward, 1 Extra Admission | **Cart** shows all four tickets, **Subtotal** $90, and **Applied discount** $18. |
| Record the test customer, Event and checkout time. Compare the authorized item breakdown matched to the same saved cart. | $18 off Balcony Reward. $0 off each other type. | The $18 reduction belongs to **Balcony Reward**. Mark this allocation proof **Blocked** if only the combined amount is available or the cart ID cannot be matched. |

**Postconditions:**

* On **Review**, remove each selected ticket type and confirm each removal. Verify **Cart** is empty. Stop before payment.

### TC-22: Cap a reward at the ticket price

**Title:** Public Checkout - Buy X, Get Y - Cap the reward at the ticket price

**Description:** Checks the price reduction on one $20 CAD Reward Admission ticket. A separate $30 General Admission ticket qualifies for the offer and is charged at full price. Run each **RewardValue** choice using its own code and an empty cart. Amounts exclude fees and tax.

| RewardValue | Saved reward | Expected discount | Ticket amount after discount |
| --- | --- | --- | --- |
| PercentTwentyFive | 25% off | $5 | $45 |
| FixedSeven | $7 off | $7 | $43 |
| FixedAbovePrice | $25 off a $20 ticket | $20 | $30 |

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Parameters:**

RewardValue: PercentTwentyFive, FixedSeven, FixedAbovePrice

**Preconditions:**

* Sign in as the assigned test customer with an empty cart. Use the published test Event in the Organizer Tester's setup record. Match its public URL and Event ID, the IDs for unassigned **General Admission** at $30 CAD and **Reward Admission** at $20, and the offer ID and code for the selected **RewardValue**.
* The offer is Active, with **Discount code**, **Online public checkout**, **Customer must buy** 1 General Admission and **Get quantity** 1 Reward Admission. Use the reward value in the table. Both tickets are on sale. All usage limits are unlimited and no other offer or credit is applied.
* The setup record shows `enable_bogo_discounts` ON. Mark **Blocked** before adding tickets if the matching Event, offer or code is missing.
* Before checkout, record who can provide the authorized saved item breakdown for this run. Match it by cart ID, test customer, Event and checkout time. The cart totals can still be checked if this evidence is unavailable.
* Record the ticket button label on the Event page, usually **Buy Tickets**.
* Record the evidence reviewer’s name and run-evidence location in the setup record. Give that reviewer the test customer, Event and checkout start time. Ask them to return one matching cart ID, its ticket type IDs, the recorded offer IDs and the discount by ticket type in the run evidence. Mark the detailed proof Blocked if that cart cannot be uniquely matched.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| On the Event page, select the recorded ticket button, choose one of each ticket type, and select **Checkout**. | 1 General Admission + 1 Reward Admission | **Cart** shows both tickets, **Subtotal** $50, and no **Applied discount**. |
| In **Cart**, open **Add discount or gift cards**. Under **Add discount**, enter the selected code and select **Apply**. | Code and expected discount for the selected **RewardValue** | Both tickets remain in **Cart**. **Applied discount** and the ticket amount after that reduction match the selected table row. |
| Ask the authorized test evidence reviewer for the saved item breakdown matched to this cart using the test customer, Event and checkout time. | General Admission $30. Reward Admission $20 minus the selected discount. | General Admission stays full price and only Reward Admission is reduced. Mark allocation proof **Blocked** if the breakdown for this cart is unavailable. |

**Postconditions:**

* On **Review**, remove both ticket types and confirm each removal. Verify **Cart** is empty before the next parameter run. Stop before payment.

### TC-23: Share one available reward across customers

**Title:** Public Checkout - Buy X, Get Y - Reserve the last reward until the code is removed

**Description:** One code has one reward available across all buyers. The first cart reserves it without paying. The second customer can use the reward after the first customer removes the code.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Open the Organizer Tester's setup record. Match the published public Event URL and ID, the $20 CAD **General Admission** ticket type ID, and the Active offer ID and code. There must be at least six unassigned tickets available, with at least four allowed in an order.
* The offer uses **Discount code**, **Online public checkout**, Buy 1 and Get 1 of the same ticket at 100% off, **Total usage limits** 1, and no other usage limits. There are no prior orders or carts using its only reward. The setup record shows `enable_bogo_discounts` ON. There are no competing discounts or credits.
* Assign two different test customers, A and B, with separate desktop browser profiles so both carts can stay open. Start with empty carts and perform the first two attempts before A's reservation expires. Record the start time and hold deadline for A, then compare B's rejection time with that deadline. Mark **Blocked** before adding tickets if the matching offer, two accounts or a usable reservation window is missing.
* Record the ticket button label on the Event page, usually **Buy Tickets**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As A, open the Event, select the recorded ticket button, choose four **General Admission** tickets and select **Checkout**. In **Cart**, open **Add discount or gift cards**, enter the code under **Add discount** and select **Apply**. | A's cart, 4 tickets | **Cart** shows **Subtotal** $80, exactly $20 off and four tickets. A still has the reward when B begins. |
| As B, open the same Event. Select the recorded ticket button, choose two tickets and select **Checkout**. Apply the same code under **Add discount**. | B's cart, 2 tickets | Checkout rejects the code. B's cart is still at two tickets, **Subtotal** $40, and no **Applied discount**. |
| Back in A's cart, select **Remove** beside the code. If the code appears under **View discounts**, open it and select **Remove discounts**. | Leave A's four tickets selected. | A's code and $20 discount are gone. The four tickets and $80 **Subtotal** remain. |
| As B, close the code dialog if it stayed open. On **Review**, remove both tickets and confirm **Remove**. Pick two again from the same Event and apply the code in the new cart. | B's fresh cart, 2 tickets | B now sees two tickets and exactly $20 off. |

**Postconditions:**

* Clear both carts on **Review** using **Remove** and confirm each removal. Verify both carts are empty. Stop before payment.

### TC-24: Stop a second redemption by the same customer

**Title:** Public Checkout - Buy X, Get Y - Block a second use of the code by the same customer

**Description:** Customer A pays for two tickets with one free reward. The same customer's next qualifying cart cannot use the code again, and customer B can. Run both **LimitType** choices with separate offers and no prior usage.

| LimitType | Saved limit |
| --- | --- |
| PerCustomer | **Per customer limit** 1. **Item limit per customer** stays at **No limit**. |
| PerCustomerForEvent | **Item limit per customer** 1. **Per customer limit** stays at **No limit**. Check the value in **Promotion limits**, where it is set. |

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts, payment

**Parameters:**

LimitType: PerCustomer, PerCustomerForEvent

**Preconditions:**

* Open the Organizer Tester's setup record. Match the published public Event URL and ID, the $20 CAD unassigned **General Admission** ticket type ID and the Active offer ID and code for the selected **LimitType**. Confirm two tickets per order and at least six available. Use email delivery with individual tickets that can be counted in **My Orders**.
* The selected offer uses **Discount code**, **Online public checkout**, and Buy 1, Get 1 at 100% off on that same ticket type. Set the limit in the table. Other limits are unlimited. Both assigned test customers have no prior use of this offer, and there are no competing offers, credits or extras. The setup shows `enable_bogo_discounts` ON.
* Assign test customers A and B in separate desktop browser profiles with empty carts. The approved test payment for A has a named provider test account and a verifier who can list all attempts for A during the checkout window and match charges to the Order ID. Read the expected $20 CAD ticket amount, fees, tax, final charge and currency independently from the setup record. Mark **Blocked** before adding tickets if the offer or account handoff is missing. Mark the purchase **Blocked** before **Complete transaction** if payment setup or expected charge is missing.
* Record the ticket button label on the Event page, usually **Buy Tickets**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As A, open the Event, select the recorded ticket button, choose two **General Admission** tickets, and select **Checkout**. In **Cart**, open **Add discount or gift cards**, enter the code under **Add discount** and select **Apply**. | 2 tickets, the selected offer code | **Cart** shows two tickets, $20 off, and the expected **Total**. |
| On **Review**, select **Continue**. Enter the approved test payment details. Record the time before selecting **Complete transaction** once if **Total** still matches. Open **My Orders**, then **View order** for the new order. | Record checkout start time, **Order ID** and **Total paid**. Match the provider test charge by **Order ID** through the named verifier. | A has one confirmed order for the expected charge with two issued **General Admission** tickets. The verifier confirms exactly one successful charge among all attempts for A in that window, linked to this order. Mark payment proof **Blocked** if the verifier cannot confirm it. |
| As A, return to the same Event and create a new cart with two tickets. Apply the same code again. | A's new cart, 2 tickets | The code is rejected. A's new cart has two tickets, **Subtotal** $40, and no **Applied discount**. |
| As B, open the same Event and start a fresh cart with two tickets. Apply the same code. | B's fresh cart, 2 tickets | The same code gives B $20 off on the two tickets. Stop before paying as B. |

**Postconditions:**

* Clear A's second cart and B's cart on **Review**. Keep A's completed test order and payment reference for evidence.
* If the first payment times out, stop before the second application test. Give the payment verifier A's test account, start time and **Order ID** if shown. A retry requires a resolved result for the first attempt.

### TC-25: Apply a discount code only during its active dates

**Title:** Public Checkout - Buy X, Get Y - Apply a code only during its active dates

**Description:** Checks the same code in a fresh cart before, during and after its scheduled window. The venue's timezone is part of the saved schedule.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Open the Organizer Tester's setup record for a published public test Event. Match the Event ID and URL, the $20 CAD unassigned **General Admission** ticket type ID and the Active offer ID and code. Two tickets are available per cart and stay on sale throughout the observation.
* The offer uses **Discount code**, **Online public checkout**, Buy 1/Get 1 on the same ticket at 100% off, and no limits or competing offers. The setup record shows `enable_bogo_discounts` ON. Under **Active dates**, it gives the saved start and end times on a future test day in the Venue timezone, with a 15-minute window. Verify the window against that setup record.
* Record the Venue timezone and three times in it. Check five minutes before the start, five minutes after the start, and five minutes after the end. Use the same signed-in test customer with a fresh desktop cart at each time. Mark **Blocked** before starting if the window, timezone or code is missing or the first observation window has already passed.
* Record the ticket button label on the Event page, usually **Buy Tickets**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| At the recorded before-start time, open the Event, select the recorded ticket button, pick two **General Admission** tickets and select **Checkout**. In **Cart**, open **Add discount or gift cards**, enter the code under **Add discount** and select **Apply**. | Before start. Record the observed time and timezone. | The code is rejected. **Cart** shows two tickets, **Subtotal** $40, with no **Applied discount**. |
| Clear the cart on **Review** with **Remove**. At the recorded inside-window time, repeat the same selection, checkout and entry in a fresh cart. | Inside window. Record the observed time and timezone. | **Cart** shows the same two tickets and $20 off. |
| Remove the tickets and confirm the cart is empty. At the recorded after-end time, repeat the same selection, checkout and entry in a fresh cart. | After end. Record the observed time and timezone. | The code is rejected. **Cart** shows two tickets, **Subtotal** $40, with no **Applied discount**. |

**Postconditions:**

* On **Review**, remove both tickets and confirm **Remove**. Verify the cart is empty. Stop before payment.

### TC-26: Remove and reapply a discount code

**Title:** Public Checkout - Buy X, Get Y - Remove and reapply a discount code

**Description:** Removing the code clears its discount while the tickets stay selected. Applying the same code again restores the discount.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer in a desktop browser with an empty cart. Match the published public Event URL and ID, **General Admission** ticket ID and the Active offer ID and code in the Organizer Tester's setup record. Two unassigned $20 CAD tickets are available.
* The offer uses **Discount code**, **Online public checkout**, Buy 1 and Get 1 of the same **General Admission** type at 100% off. All limits are unlimited, `enable_bogo_discounts` is ON and there are no other offers or credits. Mark **Blocked** before adding tickets if the matching setup or code is missing.
* Record the ticket button label on the Event page, usually **Buy Tickets**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event, select the recorded ticket button, choose two **General Admission** tickets and select **Checkout**. In **Cart**, use **Add discount or gift cards**, enter the code under **Add discount** and select **Apply**. | 2 tickets, supplied code | **Cart** shows two tickets, $40 **Subtotal** and $20 off. |
| In **Cart**, select **Remove** beside the code. If the code appears under **View discounts**, open it and select **Remove discounts**. | Keep both tickets selected. | The code and **Applied discount** disappear. The two tickets still have a $40 **Subtotal**. |
| Select **Add discount or gift cards** and apply the same code again. | Same code and cart | Both tickets stay in the cart and the $20 discount returns. |

**Postconditions:**

* On **Review**, remove the tickets and confirm **Remove**. Verify **Cart** is empty. Stop before payment.

### TC-27: Combine an automatic reward with a regular per-ticket code

**Title:** Public Checkout - Buy X, Get Y - Combine an automatic reward with a regular per-ticket code

**Description:** Two $20 CAD tickets cost $40 before reductions. The automatic offer takes $10 off one ticket and the regular code takes $5 off each ticket. The two discounts leave $20 in ticket charges before fees and tax.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer in a desktop browser with an empty cart. Match the published public Event URL and ID, the unassigned $20 CAD **General Admission** ticket ID, two offer IDs and the regular code in the Organizer Tester's setup record. At least two tickets are available.
* Both offers are Active and allow **Online public checkout**. The **Auto discount** is Buy 1/Get 1 of the same ticket at 50% off. The regular code gives $5 off each **General Admission** ticket using **Apply to each**. All limits are unlimited. No other offers or credits are in use.
* The record shows `enable_bogo_discounts`, `enable_multi_auto_discount` and `enable_manual_and_auto_discount_stacking` ON, the Venue ID included in `multi_auto_discount_venue_ids`, and Standard or Premium with **Allow auto discount** and **Allow multi discounts** ON. Mark **Blocked** before adding tickets if the setup or regular code is missing.
* Identify the authorized test evidence reviewer and where the reviewer can provide both offer IDs and each applied amount for the same saved cart. The combined amount can be checked independently if this breakdown is unavailable.
* Record the ticket button label on the Event page, usually **Buy Tickets**.
* Record the evidence reviewer’s name and run-evidence location in the setup record. Give that reviewer the test customer, Event and checkout start time. Ask them to return one matching cart ID, its ticket type IDs, the recorded offer IDs and the discount by ticket type in the run evidence. Mark the detailed proof Blocked if that cart cannot be uniquely matched.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event, select the recorded ticket button, choose two **General Admission** tickets, and select **Checkout**. | 2 tickets | **Cart** shows **Subtotal** $40 and automatic savings of $10. |
| In **Cart**, open **Add discount or gift cards**. Enter the regular code under **Add discount** and select **Apply**. | The regular $5-per-ticket code | **Cart** still shows two tickets and **Subtotal** $40. **Applied discount** is $20, leaving $20 in ticket charges before fees and tax. |
| Open **View discounts** if present to identify the offers. Match the cart using the test customer, Event and checkout time to its authorized saved breakdown. | $10 from the automatic offer and $10 from the regular code. Match both offer IDs. | The same cart shows both expected amounts. Mark per-offer proof **Blocked** if only a combined amount or configured discount values are visible. |

**Postconditions:**

* On **Review**, remove **General Admission** and confirm **Remove**. Verify the cart is empty. Stop before payment.

### TC-28: Keep an automatic reward when a second offer is rejected

**Title:** Public Checkout - Buy X, Get Y - Keep the automatic reward when a second offer is rejected

**Description:** The cart already has an automatic reward. With discount stacking disabled, the new code is rejected and the existing reward stays. A fresh cart with only the eligible code tickets proves the code itself works.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer with an empty desktop cart. Match the published public Event URL and ID, unassigned **Standard Admission** at $20 CAD, unassigned **Special Admission** at $30 CAD, their IDs, the two offer IDs and the code in the Organizer Tester's setup record. Confirm at least two available per type and both types can be selected together.
* Both offers are Active and allow **Online public checkout**. The automatic offer is Buy 1/Get 1 at 100% off on **Standard Admission** only. The code offer is Buy 1/Get 1 at 100% off on **Special Admission** only. All limits are unlimited. No other offers or credits are active.
* The setup shows `enable_bogo_discounts` and `enable_multi_auto_discount` ON, `enable_manual_and_auto_discount_stacking` OFF, the Venue ID in `multi_auto_discount_venue_ids` and a Standard or Premium Venue with **Allow auto discount** and **Allow multi discounts** ON. Mark **Blocked** before adding tickets if this setup or the code is missing.
* Record the ticket button label on the Event page, usually **Buy Tickets**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the Event, select the recorded ticket button, choose both ticket types and select **Checkout**. | 2 Standard Admission + 2 Special Admission | **Cart** shows four tickets, **Subtotal** $100, and the automatic $20 discount. Record the ticket amount and **Total**. |
| In **Cart**, select **Add discount or gift cards**. Enter the Special Admission code under **Add discount** and select **Apply**. | The supplied code on the same cart | Checkout rejects the code. The four tickets, $100 **Subtotal**, $20 discount and **Total** are unchanged. |
| Close the dialog if it stayed open. On **Review**, remove both ticket types and confirm each removal. Reopen the Event, select only two **Special Admission**, and select **Checkout**. | 2 Special Admission in a fresh cart | **Cart** shows **Subtotal** $60 and no **Applied discount**. |
| Apply the same supplied code under **Add discount**. | Same code, 2 Special Admission | **Cart** shows the same two tickets and $30 off. |

**Postconditions:**

* On **Review**, remove **Special Admission** and confirm **Remove**. Verify the cart is empty. Stop before payment.

### TC-29: Apply two automatic offers to distinct tickets

**Title:** Public Checkout - Buy X, Get Y - Apply two automatic offers to separate ticket types

**Description:** One automatic offer takes $20 off a pair of Standard Admission tickets. The other takes $15 off a pair of Special Admission tickets. The test checks each pair by itself, both pairs together, and the remaining saving after one pair is broken up.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Tags:** public, discounts

**Preconditions:**

* Sign in as the assigned test customer with an empty desktop cart. Match the published public Event URL and ID, unassigned **Standard Admission** at $20 CAD and **Special Admission** at $30 CAD, both ticket type IDs and both offer IDs in the Organizer Tester's setup record. Each ticket type has at least two available and both can be selected together.
* Both Active offers use **Auto discount** and allow **Online public checkout**. The first is Buy 1/Get 1 at 100% off on **Standard Admission** only. The second is Buy 1/Get 1 at 50% off on **Special Admission** only. All limits are unlimited. No other offers or credits are active.
* The setup shows `enable_bogo_discounts` and `enable_multi_auto_discount` ON, the Venue ID in `multi_auto_discount_venue_ids`, a Standard or Premium Venue with **Allow auto discount** and **Allow multi discounts** ON, and `enable_customer_basket_extend` ON for edits in **Review**. Mark **Blocked** before adding tickets if the setup record is missing. Once **Review** opens, record a missing quantity control as a failure if its setting was confirmed.
* Before checkout, record who can provide the authorized saved item breakdown for this run. Match it by cart ID, test customer, Event and checkout time. The cart totals can still be checked if this evidence is unavailable.
* Record the ticket button label on the Event page, usually **Buy Tickets**.
* Record the evidence reviewer’s name and run-evidence location in the setup record. Give that reviewer the test customer, Event and checkout start time. Ask them to return one matching cart ID, its ticket type IDs, the recorded offer IDs and the discount by ticket type in the run evidence. Mark the detailed proof Blocked if that cart cannot be uniquely matched.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| From the Event page, select the recorded ticket button, choose two **Standard Admission**, and select **Checkout**. | 2 Standard Admission only | **Cart** shows **Subtotal** $40 and $20 off. |
| On **Review**, remove the tickets and confirm **Remove**. Reopen the Event, choose only two **Special Admission** using the recorded ticket button, and select **Checkout**. | 2 Special Admission only | **Cart** shows **Subtotal** $60 and $15 off. |
| Clear the cart again. Reopen the Event and choose both pairs using the recorded ticket button, then select **Checkout**. | 2 Standard Admission + 2 Special Admission | **Cart** shows four tickets, **Subtotal** $100 and $35 off. |
| Ask the authorized test evidence reviewer for the saved item breakdown matched to this cart using the test customer, Event and checkout time. | $20 off Standard Admission from the first offer and $15 off Special Admission from the second. | Each offer gives the expected savings on its own ticket type. Mark allocation proof **Blocked** if the same-cart breakdown is unavailable. |
| On **Review**, select **−** once beside **Standard Admission**. Wait for **Cart** to update. | 1 Standard Admission + 2 Special Admission | **Cart** shows three tickets, **Subtotal** $80, and only the $15 Special Admission saving. |

**Postconditions:**

* On **Review**, remove both ticket types and confirm each removal. Verify the cart is empty. Stop before payment.

### TC-30: Complete an automatic buy-two-get-one cash sale

**Title:** Box Office - Buy X, Get Y - Complete an automatic Buy 2, Get 1 cash sale

**Description:** A Box Office employee sells three $20 tickets. The automatic offer takes $20 off, the customer receives three tickets, and available inventory falls by three.

| Platform | View |
| --- | --- |
| WebBoxOffice | Desktop |
| Dashboard | Desktop |

**Tags:** box-office, discounts, transactions

**Preconditions:**

* Use the assigned test Organization and a controlled customer account. The sale records test cash only.
* The selling employee has **Use Box Office**. The employee checking the order and stock can open **Transactions** with **Administer Transactions** and **View Transaction Totals**, and the Event's **Stats & Info** page.
* Record the assigned Event name and exact test customer email. Select one published single-day test Event with an individually sold, unseated **General Admission** ticket type at $20. At least three tickets are available. Keep other sales off this ticket type during the check.
* In Dashboard → **Promote → Discounts → Discount Codes**, find the assigned active **Buy X, Get Y** offer by its exact saved description in **Search discount code**, then select **Edit**. Confirm **Auto discount**, Buy 2, Get 1, 100%, the same $20 ticket type on both steps, and **Box office** under **Accepted Locations**. Record the description and offer, Event and ticket type IDs from the test setup. No usage limit or other offer affects the sale.
* The run setup confirms **enable_bogo_discounts** and **enable_multi_auto_discount** are on, the Venue is on the automatic-discount rollout list, the Venue is on a Standard or Premium plan, and **Allow auto discount** and **Allow multi discounts** are enabled.
* Have the expected cash total and currency calculated from $40 after the discount, plus the saved cash fees and tax. Mark the cash sale **Blocked** if this total, the approved test cash setup or the matching saved offer is missing.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In Dashboard, open the Event's **Stats & Info** and select the ticket name in **Ticket type breakdown**. Record **Available inventory** before opening a cart. | Event and ticket type IDs | At least three tickets are available. |
| Open **Operations → Box Office → Sell**, select the Event and add three **General Admission** tickets. Select the test customer through **Search customer**. | Exact customer email and ticket type from setup | The cart contains three of the intended ticket and names the selected customer. |
| Check the price in the cart. Select **Continue** and choose **Cash** under **Payment Method**. | $60 ticket price before discount and $40 afterward | The discount takes $20 off and the Cash total matches the expected amount and currency. |
| Select **Process Transaction** once and record the transaction ID. | Approved test cash amount | The cash completion shows the selected customer and the new transaction ID. |
| Open **Operations → Box Office → Transactions** and search by **Transaction ID**. Open the matching order and count the issued tickets. | New transaction ID | The saved transaction records **Cash**, the same customer, the expected cash total, $20 off and three issued tickets for the Event. |
| In the Event's **Stats & Info**, select the same ticket name in **Ticket type breakdown**. | Original available count and ticket type ID | **Available inventory** is three lower. |

**Postconditions:**

* Keep the order, issued ticket count and before and after inventory values in the run evidence.
* Preserve the completed cash sale.

### TC-31: Apply a buy-one-get-one code only in its accepted checkout

**Title:** Core - Buy X, Get Y - Apply a code only in the allowed checkout

**Description:** A Buy 1, Get 1 code gives $20 off when two $20 tickets are selected in the checkout named on its offer. Do both checkout checks for each value of AcceptedLocation using fresh carts. Two runs cover four carts.

| AcceptedLocation | Required offer setting | Public web | Web Box Office |
| --- | --- | --- | --- |
| OnlineOnly | Only **Online public checkout** | $20 off | No discount |
| BoxOfficeOnly | Only **Box office** | No discount | $20 off |

| Platform | View |
| --- | --- |
| WebPublic | Desktop |
| WebBoxOffice | Desktop |

**Tags:** checkout, discounts, box-office

**Parameters:**
AcceptedLocation: OnlineOnly, BoxOfficeOnly

**Preconditions:**

* Use the assigned test Organization. Sign in to public web with a controlled customer. Use a separate Box Office employee account with **Use Box Office**.
* Select one published single-day Event with two available, individually sold $20 **General Admission** tickets. Record the public Event link and Event and ticket type IDs.
* Have two distinct active **Buy X, Get Y** offers saved under **Promote → Discounts → Discount Codes**. Both use **Discount code**, Buy 1, Get 1, 100%, and the same $20 ticket type for the purchase and reward. Only **Accepted Locations** differs, as mapped in Description. Record both codes and match their saved Event and ticket type to the run. No usage limits, other discounts or credits affect either offer.
* The run setup confirms **enable_bogo_discounts** is on. If either exact offer, the public Event link or the employee's **Apply code** control is missing, mark the affected run **Blocked**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the supplied public Event and select two **General Admission** tickets. Select **Checkout**. | Two $20 tickets | **Cart** shows two tickets, $40 **Subtotal** and no **Applied discount**. |
| In **Cart**, select **Add discount or gift cards**, enter the selected offer's code under **Add discount**, and select **Apply**. Check the cart after closing the dialog if it remains open. | Code for the selected AcceptedLocation | The Public web column in Description matches the result. Both tickets stay selected. Where no discount is allowed, the ticket price stays $40 and checkout displays a code error. |
| In **Review**, select **Remove** beside the ticket and confirm **Remove**. | The test tickets only | The public cart is empty. |
| Open **Operations → Box Office → Sell** with an empty cart. Add the same two tickets. Select **Apply code**, enter the same code and select **Apply**. | Same Event, quantity and code | The Web Box Office column in Description matches the result. Both tickets stay in the cart. Where no discount is allowed, the ticket price stays $40. |

**Postconditions:**

* In Box Office, select the cart's trash icon and confirm **Remove All Items**. Check that the cart is empty.
* Stop before payment in both checkouts.

### TC-32: Limit a buy-one-get-one code to one reward per selected customer

**Title:** Box Office - Buy X, Get Y - Limit code use to one reward per selected customer

**Description:** A $20 reward that one customer has already used is unavailable to that customer when the Box Office employee enters the same code again. Another customer can still use the offer.

| Platform | View |
| --- | --- |
| WebBoxOffice | Desktop |

**Tags:** box-office, discounts, orders

**Preconditions:**

* Use the assigned test Organization and an employee with **Use Box Office** whose **Sell** cart offers **Search customer** and **Apply code**.
* Select one published single-day test Event with two available, individually sold $20 **General Admission** tickets. Record the Event and ticket type IDs.
* In **Promote → Discounts → Discount Codes**, identify one active **Buy X, Get Y** offer with **Discount code** selected, Buy 1, Get 1, 100%, the same eligible ticket type on both steps, **Box office** accepted, and **Per customer limit** set to 1. Total and item limits must leave another reward available. Record the exact code. No other discounts or credits are eligible.
* The run setup confirms **enable_bogo_discounts** is on. It supplies two different controlled customer accounts and the order reference showing that the first customer already used the one reward. The second customer has no carts or purchases that use the offer.
* If the recorded prior order, ownership, saved offer or distinct second account is missing, mark the comparison **Blocked**.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| In **Operations → Box Office → Sell**, add two **General Admission** tickets and use **Search customer** to select the customer from the recorded order. | Customer who used the offer | The correct customer appears in the cart, with two tickets and $40 before fees and tax. |
| Select **Apply code**, enter the test code, and select **Apply**. | Same code used in the prior order | The cart keeps two tickets and $40 before fees and tax. The offer gives no reward. |
| Use the cart's trash icon and select **Remove All Items**. Add the same two tickets in the fresh cart and use **Search customer** to select the other customer. | Customer who has never used the offer | The second customer appears in the cart with the same ticket selection. |
| Select **Apply code**, enter the same code, and select **Apply**. | Same code | The cart keeps both tickets and shows $20 off. |

**Postconditions:**

* Select the cart's trash icon and confirm **Remove All Items**. Verify the cart is empty.
* Stop before payment. Keep the first customer's existing order as evidence.

### TC-33: Match the paid order and receipt to Buy/Get exports

**Title:** Dashboard - Buy X, Get Y - Match the paid order and receipt to sales and discount reports

**Description:** A completed two-ticket order used one buy-one-get-one reward and a compatible second discount. The receipt, saved order, transactions export, item rows and offer usage agree with the recorded sale.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Tags:** reports, discounts, transactions

**Preconditions:**

* Use a Venue employee with **Administer Transactions**, **View Transaction Totals** and **Manage Reports**. Have access to the order's controlled customer account and receipt.
* Select an approved completed order in the assigned test Organization. It contains two $30 tickets of one individually sold ticket type, with a Buy 1, Get 1 at 100% code and a compatible $2 per-ticket discount applied to the remaining paid ticket. The ticket amount is $28 before fees and tax.
* The run setup identifies the only completed use of this Buy/Get offer in the report period. It includes both offer codes, the Event and ticket type IDs, the Dashboard **Transaction ID** from the saved transaction, the customer **Order ID** from order confirmation, the receipt and one matched payment record, expected $32 discount, $28 ticket amount, fees and tax, paid total, currency, and expected **Gross Sales** calculated under the reporting policy for this Venue. The order has no refund protection or other add-ons.
* In Dashboard → **Reports**, use CSV reports **Transactions**, **Itemized Sales Report**, and **Discount Usage Stats** for the saved Venue and purchase period. The run setup supplies any required report access and exact dates. For Transactions require **Transaction ID**, **Discount Code**, **Discount Amount** and **Gross Sales**. For Itemized Sales require **Transaction ID**, **Ticket Type ID**, **Item Quantity** and **Discount Type**. For usage require **Discount Code** and **Quantity Discount Used**. Mark the affected comparison **Blocked** if one of these reports, columns or original evidence cannot be read.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Operations → Box Office → Transactions** and find the recorded **Transaction ID**. Compare the saved payment and sales amounts with the run evidence. | Recorded sale and matching payment | One matching order has the expected discount and paid total. |
| As the customer, open **My Orders → View order** for the matching **Order ID** and compare it with the supplied receipt. Count the issued tickets across the ticket cards. | Original order and receipt | The order and receipt agree on two tickets and the paid total. |
| In **Reports**, download the **Transactions** CSV for the recorded purchase period. Find the **Transaction ID**. | Recorded date filters and codes | **Discount Code** lists both codes. **Discount Amount** reflects $32 off, and **Gross Sales** matches the independently recorded report expectation. |
| Download the **Itemized Sales Report** CSV for the same purchase period and Event. Find the rows for the **Transaction ID** and ticket type. | Same Transaction ID and Ticket Type ID | The ticket rows total two in **Item Quantity**. The saved Buy/Get row is labeled **Buy/Get discount** under **Discount Type**. |
| Download **Discount Usage Stats** for the same period. Find the exact Buy/Get **Discount Code**. | Only recorded use of this code in the period | **Quantity Discount Used** is 1, while the order issued two tickets. |

**Postconditions:**

* Keep the order ID and relevant report rows in the run evidence.
* Preserve the original transaction and offers.

### TC-34: Refund both Buy/Get tickets and release the used reward

**Title:** Dashboard - Buy X, Get Y - Refund the amount paid for the tickets and release the reward

**Description:** A full Base refund returns the amount paid for two tickets bought with a buy-one-get-one code. The refund invalidates both tickets and makes the last reward available again.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Tags:** dashboard, refunds, discounts

**Preconditions:**

* Use the assigned test Organization with approval to refund this test order. The employee has **Administer Transactions**, **View Transaction Totals**, **Full Refund** and **Administer Cash Refunds**. A permitted employee can open the Event's **Stats & Info**.
* Have one independent completed test cash order with two active, unscanned $30 tickets of the same individually sold ticket type. The active Buy 1, Get 1 at 100% code allowed online checkout and the Box Office. The order used the only reward under **Total usage limits** of 1.
* The run setup supplies the Dashboard Transaction ID, public Event URL, ticket type and offer IDs, code, two saved ticket values totaling $30, no fees or taxes, expected **Base refund** of $30, and expected available inventory after the refund under the verified returns policy. Only approved test cash is involved. The setup names when a refund must be visible in Transactions, measured from confirmation.
* The run setup confirms **enable_bogo_discounts** is on, no other discount or credits apply, and a separate controlled customer with an empty public cart can select two tickets. Pause before confirming the refund if the original amounts, refund policy or expected inventory cannot be verified.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the second customer, open the supplied Event and select two of the recorded Ticket Type. Select **Checkout**. Under **Cart → Add discount or gift cards → Add discount**, enter the code and select **Apply**. Then remove the two tickets on **Review** and confirm **Remove**. | Same active code and two $30 tickets | Checkout rejects the code, shows $60 before fees and tax, and applies no discount. The control cart is empty after removal. Stop before the adjustment if the code applies. |
| Open Dashboard → **Operations → Box Office → Transactions**. Search **Transaction ID** and open the assigned order. | Original Dashboard Transaction ID | The correct cash sale shows two active tickets and the $30 paid amount. |
| In the actions menu choose **Refund**. Use **Select all** to include both tickets. Choose **Base refund** under **Refund option** and set **Reason** to **Requested by customer** for this test order. Use **Original payment source** if **Refund destination** is shown. Select **Refund** to open the confirmation. | Both tickets and $30 expected | **Confirm refund** includes both tickets and the reviewed total is $30. |
| If the $30 amount matches, select **Agree & Process Refund** once. Reopen the original transaction and check its refund record and ticket statuses within the setup’s completion window. | Original Dashboard Transaction ID and recorded refund reference | One completed $30 cash refund is recorded and both tickets are **Refunded**. If the refund is still pending at the end of the window, record the pending reference and block the later checks. |
| Open the Event's **Stats & Info** and select the ticket name in **Ticket type breakdown**. | Ticket type ID and expected post-refund inventory | **Available inventory** matches the recorded return-policy expectation. |
| In a fresh public cart, select two matching tickets and select **Checkout**. In **Cart → Add discount or gift cards**, enter the original offer code under **Add discount** and select **Apply**. | Same second customer and the same active code | The two tickets receive $30 off, which confirms the reward can be used again. |

**Postconditions:**

* On **Review** in public checkout, select **Remove** for the test tickets and confirm **Remove**. Stop before payment.
* Retain the original order, single refund and inventory evidence. Keep a pending adjustment under its original reference. Do not submit it again while its result is unknown.

### TC-35: Void both Buy/Get tickets and release the reward without a refund

**Title:** Dashboard - Buy X, Get Y - Void both tickets without a refund and release the reward

**Description:** A full Void removes access to both tickets and makes the last reward available again. The transaction history still shows the original payment and no refund.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Tags:** dashboard, transactions, discounts

**Preconditions:**

* Use the assigned test Organization and an approved order that may be voided. The employee has **Administer Transactions**, **View Transaction Totals**, **Void Items** and **Void Paid Items**. A permitted employee can open the Event's **Stats & Info**.
* Use one independent completed test cash order with two active, unscanned $30 tickets of one individually sold ticket type. The active Buy 1, Get 1 at 100% code allows online checkout and Box Office. Its **Total usage limits** is 1 and the original order used that reward.
* The run setup supplies the paid amount and currency, original Dashboard Transaction ID, public Event URL, ticket type and offer IDs, the exact code, and expected available inventory after Void under the verified policy.
* The run setup confirms **enable_bogo_discounts** is on, no other discounts or credits apply, and a separate controlled customer can select two tickets in a fresh public cart. Pause before Void if the original paid order or expected inventory cannot be verified.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the second customer, open the supplied Event and select two of the recorded Ticket Type. Select **Checkout**. Under **Cart → Add discount or gift cards → Add discount**, enter the code and select **Apply**. Then remove the two tickets on **Review** and confirm **Remove**. | Same active code and two $30 tickets | Checkout rejects the code, shows $60 before fees and tax, and applies no discount. The control cart is empty after removal. Stop before the adjustment if the code applies. |
| Open Dashboard → **Operations → Box Office → Transactions**. Search by **Transaction ID** and open the original sale. | Original Dashboard Transaction ID | The original paid amount and both active tickets are shown. |
| In the order's actions menu choose **Void**. In **Void transaction**, select both tickets using **Select all** and select **Void** once. | Both tickets on this order only | The action applies to both selected tickets. |
| Reopen the transaction and check both ticket statuses and the financial history. | Original Dashboard Transaction ID | Both tickets are **Voided**. The original payment and Void remain visible with no refund payment. |
| Open the Event's **Stats & Info** and select the same ticket name in **Ticket type breakdown**. | Ticket type ID and expected post-Void inventory | **Available inventory** matches the recorded return-policy expectation. |
| In a fresh public checkout, select two matching tickets. In **Cart → Add discount or gift cards**, enter the original offer code under **Add discount** and select **Apply**. | Same second customer and the same active code | The two tickets receive $30 off, confirming the reward can be used again. |

**Postconditions:**

* On **Review** in public checkout, select **Remove** for the test tickets and confirm **Remove**. Stop before payment.
* Retain the original payment, Void and inventory evidence.

### TC-36: Exchange Buy/Get tickets using the saved paid value

**Title:** Box Office - Buy X, Get Y - Use the original paid ticket values for an exchange

**Description:** An individually selectable $0 reward returns $0 in a quote. Exchanging both original tickets gives $30 credit toward a $40 replacement. Completing the replacement voids the originals and releases the reward.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebBoxOffice | Desktop |

**Tags:** box-office, exchanges, discounts

**Preconditions:**

* The employee has **Use Box Office**, **Administer Transactions** and **View Transaction Totals** in the assigned test Organization. Use an account-backed test customer and an approved test cash exchange.
* Use one independent completed test cash order with two unscanned tickets from one future test Event. The saved ticket-level evidence identifies one $30 paid ticket and one $0 ticket awarded by an active Buy 1, Get 1 at 100% code with **Box office** accepted. The order spent the only reward under **Total usage limits** of 1. Record the original Dashboard Transaction ID, Event, ticket type, both ticket identifiers, code and saved amounts.
* On the same Event, one separate eligible replacement ticket type costs $40. The run setup confirms that the chosen replacement supports itemized exchange, can replace two original tickets with one, and is outside the Buy/Get offer. It records the expected inventory for the original and replacement ticket types before and after the completed exchange. With the approved no-fee, no-tax test pricing, the expected credit is $30 and the cash balance is $10.
* The run setup confirms the Event permits Exchange before its cutoff, itemized exchanges are enabled for the Venue and deployment, and **enable_bogo_discounts** is on. A second controlled customer and fresh Box Office cart are available to check the original code after completion.
* If the two original saved ticket values, individual selection under **Begin exchange**, approved payment, known-good itemized replacement or expected inventory are missing, mark the exchange **Blocked** before starting it.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open **Operations → Box Office → Transactions**, search by **Transaction ID** and open the approved original order. Open its actions menu and choose **Begin exchange → Continue**. | Account-backed original Transaction ID | Both original tickets are separately selectable. |
| Select only the ticket with the saved $0 paid value. Select **Continue (1)** to review the selection. After reading the credit, select **Close**. | Reward ticket identifier from setup | The quote gives $0 **Exchange credit**. The original tickets stay active. |
| Reopen **Begin exchange**, choose both original tickets and select **Continue (2)**. Check the credit in the summary, then select **Start exchange** once. | Both original ticket identifiers | One pending exchange credit has the expected value of $30. |
| Open the original transaction in a separate Dashboard tab while the replacement is pending. Check both tickets and the original code's **Usage** under **Promote → Discounts → Discount Codes**. | Original Dashboard Transaction ID and exact code | Both original tickets remain active and **Usage** still shows one used reward. |
| In the replacement sale, select only the assigned $40 ticket and select **Continue**. Choose **Cash** and check the balance before selecting **Process Transaction** once. Record the replacement Transaction ID. | Same customer, $30 credit, $10 expected cash | One replacement order completes with $30 exchange credit applied and $10 cash recorded. |
| Reopen both transactions. In the Event's **Stats & Info**, open the two ticket names in **Ticket type breakdown**. | Original and replacement transaction IDs and expected inventory | The originals are **Voided**, the replacement has one active ticket for the same customer, and the linked exchange adjustment and credit occur once. **Available inventory** for each type matches the recorded expectation. |
| In a fresh **Box Office → Sell** cart for the second customer, select two original-type tickets and use **Apply code** with the same code. | Separate customer and original offer code | The two tickets receive $30 off after the replacement completes. Clear the unpaid trial cart before reading the offer usage again. |

**Postconditions:**

* Clear the fresh unpaid cart with the trash icon and **Remove All Items**. Keep the original and replacement transaction IDs and saved exchange amounts.
* If the replacement result is unclear, check those transactions before attempting another payment.

### TC-37: Keep order history when a Buy/Get offer is deactivated

**Title:** Dashboard - Buy X, Get Y - Keep order history after deactivating an offer

**Description:** An employee deactivates an offer used by a completed order. The customer's saved payment, two issued tickets and the reported discount stay the same. The same code gives no discount in a new qualifying cart.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Tags:** dashboard, discounts, orders

**Preconditions:**

* Use an employee with **Manage Events**, **Administer Transactions**, **View Transaction Totals** and **Manage Reports** in the assigned test Organization. Use an offer reserved for this check that may be deactivated and reactivated.
* Use a completed order for two $20 tickets that used the active Buy 1, Get 1 at 100% code. The order's $20 discount and original paid total are recorded. The test setup identifies the exact offer code and ID, Dashboard Transaction ID from Transactions, customer Order ID from My Orders, public Event URL, original receipt, currency, saved charges and two ticket identifiers.
* In **Reports**, use the **Transactions** CSV for the original purchase period with **Transaction ID**, **Discount Code**, **Discount Amount** and **Gross Sales**. Save the matching row before changing the offer. Mark the report comparison **Blocked** if access or the original matching row is missing.
* The run setup confirms **enable_bogo_discounts** is on, the offer is active, has **Online public checkout** selected, and has a reward available before deactivation. A second controlled customer with an empty cart can buy the same ticket type. No other offers or credits apply.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the second customer, open the supplied Event and select two of the same tickets. Select **Checkout** and apply the code through **Cart → Add discount or gift cards → Add discount**. Then remove the test tickets on **Review** and confirm **Remove**. | Same active code, 2 × $20 tickets | **Applied discount** shows $20 off before deactivation. The cart is empty after removal. Stop if this control does not pass. |
| In **Promote → Discounts → Discount Codes**, search by the exact recorded code. Open the matching row's actions and select **Deactivate**. | Owned test offer only | The same **Buy X, Get Y** offer shows **Not active**. |
| As the second customer, open the public Event, add two matching tickets and select **Checkout**. In **Cart → Add discount or gift cards**, apply the original code. | Fresh cart and exact deactivated code | The cart keeps two tickets at a $40 **Subtotal** with no **Applied discount**. |
| Open the original purchase in **Operations → Box Office → Transactions** and in the first customer's **My Orders → View order**. Match the IDs and compare the order with its original receipt. | Recorded Dashboard Transaction ID, customer Order ID, receipt and ticket references | The saved $20 discount, paid total and two issued tickets still match the original order. |
| Download a fresh **Transactions** CSV for the same Venue and purchase period and compare the matching row. | Original transaction ID and saved row | **Discount Code**, **Discount Amount** and **Gross Sales** match the original row. |

**Postconditions:**

* On **Review** in the unpaid public cart, select **Remove** for the test tickets and confirm **Remove**. Stop before payment.
* In **Promote → Discounts → Discount Codes**, select **Activate** for the same owned offer and verify **Active**. Retain the original order history and both report rows.

## October 2026 coverage snapshot

The source observations and planned cases below belong to the earlier review. Use the develop section for current checkout and Dashboard availability.

### Proof targets

| Proof target | Named proof |
| --- | --- |
| Selected tickets alone determine valid reward quantity/benefit | TC-C01/C03/C04/C05/C07/C08; backend evaluator oracle |
| One completed sale has one payment, order and requested ticket set | TC-C02/TC-B01; provider finalization/race tests |
| Configuration and permissions never silently broaden eligibility | Admin guide; model/cache/API contract; future organizer phase |
| Saved values survive adjustments and reconcile with history | TC-O01/O02/O03/O04; exchange/transfer integration |
| Compatible promotions consume only supported capacity/value | TC-C09/C11; coordinator/stacking/backend budgets |

Every row is a **planned disposition**, not executed coverage. The ordinary runtime source is re-read after the user’s fresh pull. No diff or branch comparison was used.

### Entry paths and outcomes

| Entry path | Starting state and authority | Outcomes / disposition |
| --- | --- | --- |
| Public event → checkout | Customer selects tickets; user basket repository | Success TC-C02; edits TC-C01/C03; cancel TC-C10; stale/rejection/retry/timeout controlled integration |
| Widget host → embedded checkout | Host/frame/selection handoff; shared public checkout patterns | Same price/order proof planned; Blocked until approved host/event and host state are supplied |
| Web Box Office → selected customer sale | Venue basket and Box office location; employee must not become customer | Cash success TC-B01; customer change/other payment methods backend/integration; provider cancel varies by actual client |
| Internal Admin | Authorized operator builds separate records; graph excluded until complete/public | Create/reopen/update/disable/re-enable Admin procedure; validation/cache backend |
| Discounts Manage → BOGO wizard | Organizer phase; create/header/empty-state/edit/duplicate carry different draft state | Blocked on revision; charters preserve all requested controls |
| Transactions / My Orders / Reports | Completed historical data | Reconciliation/refund/void/history manual; exchange/transfer/physical admission named setup gates |
| Electron / Mobile Box Office / React Native Public | Potential shared behavior but exact consumer/device workflow not bound | Blocked compatibility audit; not declared unsupported or covered by Web Box Office |

### State-space and coverage ledger

| Declared item / state | Risk | Planned coverage | Evidence / gap |
| --- | --- | --- | --- |
| 1:1, 2:1, 1:3, 3:2 below/at/above boundaries | Wrong discount | Manual-only TC-C01 | Numeric independent table; unexecuted |
| Other positive X:Y, large values, complete/partial Get | Hardcoded ratios/performance | Backend planned | evaluator.py; small-state exhaustive/randomized oracle and grouped quantity tests |
| Same set / mixed ticket types / mixed prices | Wrong pool/reward | Manual-only TC-C05 | Source pools types; PRD phase difference noted |
| Separate Buy/Get sets | Unrequested tickets | Manual-only TC-C08 | One-event source support; no automatic insertion |
| Overlap Buy/Get set, constrained reward-only capacity | Self-qualification | Backend planned | Explicit disjoint-unit oracle; no extra confusing manual duplication |
| Equal-price ties / input-order invariance | Unstable benefit | Backend planned; TC-C05 reverse-order amount check | Stable group/seat IDs; exact seat financial ownership not implied |
| 25% / $7 / value above price | Overdiscount | Manual-only TC-C04 | Merchandise cap; fees/tax separate |
| Multiple disjoint BOGOs | Missing offer | Backend/integration planned | Independent pools and per-discount totals; each active offer discovered |
| Shared qualifier / consumed reward across BOGOs | Reuse | Manual-only TC-C09; backend planned | Coordinator consumes physical capacity; cost then ID order |
| Priority ties and flexible/constrained qualifier reservation | Lost feasible offer | Backend planned | No user-configurable priority field; local coordinator not a global allocation search |
| Compatible manual Apply to each stack / remove | Wrong amount | Manual-only TC-C11 | Global manual/auto gate plus ordinary venue gates |
| Compatible auto/tiered/membership controls | Unapproved stacking | Backend planned | Existing combinations only; item caps/rounding/zero contributions |
| Apply once or basket-wide discount | Invalid stacking | Backend planned | Suppresses BOGO; unsupported combination is Not applicable as a successful combined offer |
| Customer-entered BOGO identifier | Accidental activation | Manual-only TC-C06 | Both manual API code fields rejected |
| Auto-added rewards / cross-order qualification / clawback | Scope expansion | Not applicable to Backend V1 | Explicit exclusions; keep deferred demand in planning |
| Basket cap | Excess use | Manual-only TC-C07 | Rewarded units, not cycles |
| Global / customer / event cap; zero/unlimited boundary | Excess use | Backend/integration planned | Saved purchaser/email identity and group scope; controlled seed/expiry setup |
| Last-use concurrent purchases | Double use | Backend planned | Locked purchase boundary; rejected basket must refresh, not silently charge a different total |
| Active date windows / exact boundaries / timezone | Wrong activation | Backend planned; manual date-bound Blocked | Admin dates read-only; supported writer missing locally |
| All rollout gates / tier / allowlist / checkout locations | Unintended sale | Backend planned; Admin preparation | Exact keys and scopes in Admin guide |
| New basket after promotion disable | Stale benefit | Manual-only TC-O04 | Owned Is public update; global switch testing engineering-only |
| Existing basket GET after switch change | Unintended repricing | Backend planned | GET read-only; full PUT recalculates/cleans; saved confirmed finalization differs |
| Add/remove/quantity/ineligible item edits | Stale savings | Manual-only TC-C03 | Fresh response and reload; no GET recalculation claim |
| Customer / email / seat / discount change | Wrong scope/ownership | Backend/integration planned | Actual customer identity and selected seat sets preserved; fault/data setup needed |
| Packages/components/recurring/issued links/non-ticket items | Unsupported rewards | Backend planned; successful reward Not applicable | Cache/model/application exclusion; unrelated items must retain normal behavior |
| Complimentary/auto-generated/waitlist/payment plan | Unsupported context | Backend planned; successful reward Not applicable | _can_evaluate guards; payment plan anywhere suppresses BOGO |
| Public clean purchase | Money/fulfillment | Manual-only TC-C02 | Approved payment evidence, saved order, delivery, inventory |
| Cash clean sale | Attribution/issuance | Manual-only TC-B01 | Customer + Cash + one transaction + inventory |
| Customer abandons before payment | Leaked use | Manual-only TC-C10 | Exact normal expiry/release deadline required |
| Decline/retry/cancel/timeout/unknown completion | Duplicate charge | Blocked controlled integration | Approved fault setup, provider method and original-reference read required |
| Stale allocations before payment | Wrong charge | Backend planned | Locked revalidation rejects changes; purchase must not proceed on stale price |
| Confirmed/delayed/duplicate callback | Repricing/duplicate order | Backend/provider integration planned | Saved purchase finalization; test payment provider and replay harness required |
| Fees/tax/absorbed/internal fees/credits/rounding | Financial loss | Backend matrix planned; manual component proof Blocked until worksheet | Equivalent current automatic discount policy; not all fees disappear on a reward |
| Shipping and related catalog items | Wrong charge/delivery | Backend/integration planned | Shipping only if genuinely configured/supported; no invented BOGO product eligibility |
| Saved invoice/report/export/usage | Wrong attribution | Manual-only TC-O01 | Existing CSV BOGO type and code provenance; report name/filters supplied per deployment |
| Separate Refund | Excess money return | Manual-only TC-O02 | Saved allocation read and allowed refund type; unknown rounded amount blocks execution |
| Separate Void | Invalidity/cash confusion | Manual-only TC-O03 | Void Paid Items; no cash return; cap usage release |
| Exchange | Excess credit / duplicate replacement | Blocked manual; backend integration planned | Exact supported event/control and independent exchange values required |
| Transfer | Duplicate ownership / history loss | Manual-only charter; Blocked for Qase | Controlled recipient/acceptance policy and actual Transfer offer required |
| Check In / physical device | Invalid admission | Manual-only, Blocked | Supported device, scan permission, ticket barcode/read capability required |
| Historical switch-off / delete / retype | Lost saved values | TC-O04; backend historical export/finalization planned | Deletion/retyping are API/internal scenarios, not routine manual cleanup |
| Diagnostics/metrics/cache query count | Invisible inconsistency | Backend planned | Bounded labels; no private IDs in metric labels; saved group/invoice mismatch diagnostics |
| BOGO CRUD/used-config lock/list permission | Bad partial config | Blocked on organizer API revision | SPW-20743 and proposed contract; local serializer absent |
| Wizard defaults/fields/conditional controls | Bad setup | Blocked on frontend revision | Organizer inventory: quantities/targets/value/limits/dates/locations/review |
| Manage tabs/filter/search/page/actions | Lost legacy workflows | TC-L01 + supplementary manual charter | BOGO actions blocked; old source and newer Jira comment distinguished |
| Keyboard/screen reader/translation/responsive/error | Inoperable setup | Blocked wizard; current legacy manual charter | Need actual new components/rendered states to bind exact cases |
| Migration / review / CI / final freeze | Wrong build confidence | Deferred engineering receipt | No execution or PR checks authorized; final gate not claimed |
| Restore configuration / preserve financial records | Data safety | Manual postconditions / Admin guide | Only owned changes; fresh reopen required; never delete orders as cleanup |

### Automation and evidence plan

Use backend model/cache/evaluator/serializer/purchase/financial tests for validation, combinatorial math, database locking and provider replays. Use existing Playwright checkout composition for the small clean browser set; assert independent amounts, API acceptance and persisted order/tickets rather than only toasts. Native hardware requires actual device proof. Each run must record prepared record names/IDs, role/permissions, gate snapshot, currency/timezone, prices/charges, original order and payment references, expected/actual outcomes, start/action/final screenshots and restoration evidence.

### October readiness

**Local drafting complete; execution not started.** No confirmed runtime defect is reported. Missing local organizer/buyer contracts are revision/phase gaps. Every planned check is unexecuted, deferred, manual-only, blocked or not applicable above; none is claimed passed. Release decision: **Decision blocked by named missing execution evidence** — exact candidate/deployment, completed high-risk purchase/lifecycle proofs and engineering/release gate receipts.

No user action is required to finish the handbook. Future run owners supply the intended V1 phase/build, controlled sales data, independent component worksheet, supported report/adjustment/device setup and provider evidence. The actor guides say exactly which proof depends on each missing input.

## Competitor BOGO examples

Checked December 17, 2026. The comparison follows a buyer trying to get two admissions for the price of one. The event examples come from organizers or their public ticket pages. Offer inventory and checkout redemption were unverified.

| Event | Published offer and buyer action |
| --- | --- |
| **Ohio State Murders**, Harbourfront Centre, Toronto | Use `HOHOBOGO` for two-for-one on eligible January 2027 performances through January 31, excluding January 29. January 22 and 23 have **Buy Tickets** links. Harbourfront says the offer ends at midnight December 18, 2026. [Harbourfront Centre event](https://harbourfrontcentre.com/event/ohio-state-murders/) |
| **The Legend of Korra in Concert**, Morrison Center, Boise, January 19, 2027 | Use `TMN241` online at Ticketmaster by December 31, 2026. The offer covers price levels 2–5 and the venue lists fees per ticket. [Morrison Center offer and ticket link](https://www.morrisoncenter.com/events/holideals) |
| **Twixmas**, Drayton Manor, Staffordshire, December 27–31, 2026 | Book two eligible age-4+ admissions together online in advance. The second is free at equal or lower value. Booking fees may apply. The terms give eligible visit dates. [Drayton Manor offer](https://www.draytonmanor.co.uk/events/twixmas) |
| **Celebration 2027**, Vintage Market Days, Fletcher, North Carolina, March 19–21, 2027 | Humanitix lists a selectable **BOGO** general-admission package. Quantity **1** includes **2** admissions. Its listed price is **$15 plus sales tax and a $2.40 fee**. [Humanitix ticket selector](https://events.humanitix.com/celebration-2027/tickets?dateId=6b01c3fcf09d24c755320ad7) · [Event location](https://events.humanitix.com/celebration-2027) |
| **Junkin’ Market Days**, Sioux Falls, South Dakota, April 16–17, 2027 | The Eventbrite listing shows **Get tickets** and tells buyers to use `BOGO` for two admissions at the price of one. The exact redemption deadline is unverified. [Eventbrite event](https://www.eventbrite.com/e/junkin-market-days-spring-market-april-16-17-2027-sioux-falls-tickets-1999189316061) |

| Platform | How it handles the offer |
| --- | --- |
| **Eventbrite** | **Tickets → Add more tickets → 2 for 1 deal** creates a dedicated ticket type from an existing paid type. The buyer must select two at the displayed half price. The organizer sets the number of pairs available and a maximum per order. The Sioux Falls listing advertises a code, with its organizer setup unverified. [Eventbrite help](https://support.eventbrite.com/hc/en-us/articles/34825485467666-Create-2-for-1-ticket-types) |
| **Humanitix** | The organizer can price a **Packaged Ticket** to include two individual tickets at the price of one. Humanitix also documents automatic ticket discounts with a basket value or ticket quantity trigger and a per-order discount limit. [Packaged tickets](https://help.humanitix.com/en/articles/8893185-offer-group-bundle-and-tables-with-packaged-tickets) · [Automatic discounts](https://help.humanitix.com/en/articles/16919165-how-to-create-automatic-discounts) |
| **TicketLeap** | The organizer can require a set number of tickets in a bundle and apply a code to specified ticket types, such as general admission. The demo documents caps per order and sale start and end times. [TicketLeap organizer demo recap](https://www.ticketleap.com/blog/event-discount-strategy-webinar-recap/) |
| **TicketSpice** | The organizer configures a per-ticket coupon with **Ticket Discount Occurrence** set to every second ticket and a 100% discount. The buyer enters the code at checkout. Organizer controls include redemption dates and usage limits. [TicketSpice global coupons](https://help.ticketspice.com/en/articles/16776313-create-and-manage-global-coupons) |
| **Spektrix** | **X for Y** groups eligible tickets for the same performance and discounts the cheapest tickets in each group. Organizers can limit ticket types or price bands and configure a minimum price for the discounted ticket. [Spektrix offer rules](https://support.spektrix.com/hc/en-us/articles/5224191202589-X-for-Y-Offers) |
| **Ticketmaster** | An offer passcode can unlock eligible seats or a special price before ticket selection. The Nashville Predators campaign describes its two-for-one price as 50% off a pair before fees. [Ticketmaster code entry](https://help.ticketmaster.com/hc/en-us/articles/9702471922449-How-do-I-apply-passcodes-discount-codes-and-promo-codes) · [Predators offer](https://www.ticketmaster.com/explore/nashville-predators-holiday-offer-26) |
| **TixFox** | Its indexed help describes separate Buy and Get ticket selections, automatic or code activation, and a setting that adds the chosen reward ticket when the order qualifies. The direct article fetch was unavailable during this check. [TixFox BOGO help](https://tixfox.co/help/article/how-to-set-up-a-bogo-buy-one-get-one-offer) |
| **AudienceView Unlimited** | Arden Theatre used a 72-hour offer that paired one paid ticket with a free ticket to another show. The vendor describes a historical subscription campaign. [AudienceView Arden case study](https://audienceview.com/case-studies/arden-theatre-company-uses-bogo-promo-to-drive-record-breaking-subscription-on-sale/) |

In the documented Showpass flow, the buyer selects the paid and reward tickets. This makes the closest checkout comparisons whether a reward is added for the buyer, which already-selected ticket receives the discount, and when a code works relative to the event date. The matching Showpass proof is in [SPT-6091](https://app.qase.io/case/SPT-6091), [SPT-6092](https://app.qase.io/case/SPT-6092) and [SPT-6096](https://app.qase.io/case/SPT-6096). Execution is **Not run**.
