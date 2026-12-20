---
title: Panel & Pixel Comic Con - Beta Draft
date: 2026-12-18
tags:
  - qa/events
  - qa/checkout
  - qa/browser-testing
---

# Panel & Pixel Comic Con [QA]

The Organizer Builder created **Showpass Beta Event 651803** as a Draft in **Organization For System Gateway Payment Intent**. The signed-in customer later tested the live listing, **Panel & Pixel Comic Con**, in the requested second sidebar tab. Switching delivery and reducing the Duo Pass quantity produced the expected totals and ticket counts. The existing General Admission ticket kept its saved answer and the added ticket showed the updated form with a blank answer. Inventory release was **Inconclusive** because the available counters did not track the active public basket. The original question was restored and the test basket was cleared. [Live Beta listing](https://beta.showpass.com/panel-pixel-comic-con-qa/) · [Event editor](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/basic-info/)

The shipping rerun **passed on Web Checkout and Web Box Office**. Both charged CAD $10 for two Duo Passes and $5 for one while Standard Shipping stayed selected. Will Call removed the shipping charge. Both carts were empty after cleanup. [Rerun results](#results)

## Setup and scope

The signed-in Organizer used the visible Codex in-app browser on December 18, 2026. The selected Organization was read from the provided Beta Dashboard. The deployed build and checkout rollout values were unverified. The independent QA Lead approved Plan v1 for the Draft and General Admission, then Plan v2 for the event-owned package, delivery settings, question and Preview. Those setup plans ended before buyer selection or payment.

The later browser run used the second existing sidebar tab for the same event as a signed-in customer. A separate visible tab provided the Organizer and read-only Box Office controls. The Backend and Frontend Masters reviewed Plan C1. A backend finding guided the C2 revision, and the independent QA Lead approved both exact plans. C2 used **Help text** to preserve the question's internal ID. The live test ended before payment. The browser transcript records the ticket counts, totals, form values and cleanup without attendee contact details.

The initial Preview displayed **FAN EXPO Cleveland 2027** refund text. The frontend uses the Organization default when the Event has no refund policy of its own. The event policy saved in [TC-04](#tc-04-complete-the-overview-advisories) now appears in Preview. The Preview uses the default Showpass artwork. [Refund policy rendering](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/public/features/detail-pages/adapters/eventAdapter.ts:182>)

## Test index

- [TC-01 Save the Draft and open Preview](#tc-01-save-the-draft-and-open-preview)
- [TC-02 Save tickets and link the preset package](#tc-02-save-tickets-and-link-the-preset-package)
- [TC-03 Save the required checkout question](#tc-03-save-the-required-checkout-question)
- [TC-04 Complete the Overview advisories](#tc-04-complete-the-overview-advisories)
- [TC-05 Switch delivery and reduce the Duo Pass quantity](#tc-05-switch-delivery-and-reduce-the-duo-pass-quantity)
- [TC-06 Check whether the reduction releases reservations](#tc-06-check-whether-the-reduction-releases-reservations)
- [TC-07 Keep the saved answer and apply the updated form to the new ticket](#tc-07-keep-the-saved-answer-and-apply-the-updated-form-to-the-new-ticket)
- [TC-08 Keep Standard shipping selected during the Web quantity reduction](#tc-08-keep-standard-shipping-selected-during-the-web-quantity-reduction)
- [TC-09 Keep Standard Shipping selected during the Box Office quantity reduction](#tc-09-keep-standard-shipping-selected-during-the-box-office-quantity-reduction)

## TC-01 Save the Draft and open Preview

1. From the Beta Dashboard under **Organization For System Gateway Payment Intent**, open **Build → Create event → One event**. Enter **Panel & Pixel Comic Con [QA]**, select the saved **Big Four Roadhouse** location, and set January 23, 2027, **10 a.m.–5 p.m.** in `America/Edmonton`. Choose **Hobbies & Special Interests** and use the comic-con description and tags. Select **Create event**, reopen **Basic info**, then select **Preview**.

   **Expected.** A single Draft opens, and both the editor and its Preview show the same title, location and Mountain Time schedule.

   **Actual — Passed after correction.** Create event opened Draft **651803**. The timezone initially reopened as Eastern. Selecting `America/Edmonton` from the timezone options and saving **Basic info** corrected it. The editor reopened with the saved Calgary location and **10 a.m.–5 p.m. Mountain Time**, which also appeared in Preview. The Preview screenshot is in the browser run transcript. [Basic info](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/panel-pixel-comic-con-qa/)

## TC-02 Save tickets and link the preset package

1. In Draft **651803**, open **Manage → Tickets**. Add **General Admission** and **Artist Alley Duo Pass** with the values below. Open each ticket’s **Delivery & transfers**, enable **Standard shipping** and **Will call/pick up**, set the amounts, select **Continue**, and save **Tickets**. Reopen the ticket editors to check the saved options.

   | Ticket type | ID | Base CAD | Inventory | Standard shipping | Will call/pick up |
   | --- | ---: | ---: | ---: | ---: | ---: |
   | General Admission | 1632581 | $12.00 | 40 | $0.00 | $0.00 |
   | Artist Alley Duo Pass | 1632582 | $24.00 | 20 | $5.00 per item | $0.00 |

   **Expected.** Two Public ticket types reopen with saved capacities, prices and shipping options. Electronic ticket remains available. The Draft stays unpublished.

   **Actual — Passed.** Both ticket types and their delivery selections reopened. Standard shipping was $0 for General Admission and $5 **Per item** for the Duo Pass. The ticket rows showed zero sold. [Tickets](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/ticket-types/)

2. Open **Promote → Packages → Create package → Preset**. Select **Artist Alley Duo Pass** under **Package basics**. Under **Included tickets**, select the same Draft event, **General Admission**, and **Qty** `2`. Keep **Only collect attendee info for individual tickets** enabled and both barcode and redemption switches clear. Select **Save package** and reopen it from **Packages**.

   **Expected.** The package is scoped to this event and the preview of its contents shows two General Admission tickets per Duo Pass.

   **Actual — Passed.** Preset package **6608** reopened under Draft 651803 with the correct parent, **2 tickets per package**, and attendee collection for individual tickets only. [Preset package](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/packages/6608/)

## TC-03 Save the required checkout question

1. Open **Manage → Order form**. Enable **Collect guest information per ticket** and leave **Collect information after payment** and **Hide guest information when purchased as part of a package** off. Select **Add field → Short text**. Enter `Which Artist Alley table are you visiting first?`, enable **Required**, and select only **General Admission** under **Ticket type applicability**. Select **Save**, reload the page, and reopen the question.

   **Expected.** General Admission is the only applicable ticket type and the required answer is collected before payment for each ticket.

   **Actual — Passed for saved setup.** The exact text, **Required**, one selected ticket type, per-ticket collection, and unchecked post-payment and child-hide controls reopened. Buyer-facing behavior remains unrun. [Order form](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/order-form/)

## TC-04 Complete the Overview advisories

The independent QA Lead approved Plan W1 for the December 18 follow-up on Draft **651803**. The plan covered two event-only copy edits and the read-only card price review.

1. From **Overview**, open **Show prices**. In **Legal & important info**, save the **Refund policy** `This is a Showpass Beta QA event. Use test payments only. The Showpass QA team handles test refunds for this event.` In **Order form → Confirmation**, save the **Post-purchase message** `Thanks for testing Panel & Pixel Comic Con [QA]. Check your confirmation for the ticket quantity and delivery method you selected. This is a test event. Physical tickets will not be shipped and there is no in-person pickup.` Reopen both fields and return to **Overview**.

   **Expected.** Both saved messages reopen, and Overview marks them complete while the Event stays Draft. The existing General Admission question keeps its pre-payment collection and ticket scope.

   **Actual — Passed.** Both fields reopened, Overview showed both checks complete, and Preview displayed the new event refund policy. The required question remained scoped to General Admission before payment. The image and description and public distribution checks already satisfied the Overview criteria. [Overview](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/overview/) · [Draft Preview](https://beta.showpass.com/preview/panel-pixel-comic-con-qa/)

   **Card price preview.** General Admission displayed CAD $15.79, with $0.79 customer tax listed separately. Artist Alley Duo Pass displayed CAD $30.52, with $1.53 customer tax listed separately. The price prompt remains visible as a read-only review panel. Delivery of the post-purchase message remains **Not run**.

## TC-05 Switch delivery and reduce the Duo Pass quantity

**Start here.** Open the [live Beta listing](https://beta.showpass.com/panel-pixel-comic-con-qa/) for Event **651803** as a signed-in customer in the second sidebar tab, with an empty cart.

1. Select **BUY TICKETS**. Add two **Artist Alley Duo Pass** packages and choose **Checkout 2**. Continue through **Add-ons** without selecting anything. In **Review**, select **Standard shipping** and open **View package**.

   **Expected.** Four General Admission tickets are included. The ticket subtotal is CAD $48.00 and shipping is CAD $10.00.

   **Actual — Passed.** Review showed two passes, four General Admission child tickets, the expected subtotal and shipping fee, and a CAD $75.20 total.

2. Select **Will Call** and keep two passes. After the new total settles, decrement the Duo Pass quantity to one.

   **Expected.** Will Call removes the shipping fee while all four children remain. Reducing to one leaves two General Admission children and a CAD $24.00 subtotal.

   **Actual — Passed.** Will Call left four children and a CAD $64.08 total. After reduction, Will Call remained selected, two children remained, and the total was CAD $32.04. The checkout summary reconciled in each state.

   | Checkout state | Child tickets | Base CAD | Host fee | Service fees | Shipping | PST | Total CAD |
   | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
   | Two passes, Standard shipping | 4 | $48.00 | $2.00 | $11.62 | $10.00 | $3.58 | $75.20 |
   | Two passes, Will Call | 4 | $48.00 | $2.00 | $11.04 | $0.00 | $3.04 | $64.08 |
   | One pass, Will Call | 2 | $24.00 | $1.00 | $5.52 | $0.00 | $1.52 | $32.04 |

   Checkout displayed shipping instructions for **FAN EXPO Cleveland** in Review. Source review traced the message to the basket's Organization-wide **Checkout shipping message** setting. The saved Organization field was not opened. The Review shows one selected delivery method and included ticket counts. Per-child delivery records were not independently visible. [Checkout message source](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/hooks/useReviewDelivery.ts:153>) · [Package shipping inheritance](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/services/packages/reconcile_item_groups.py:249>)

3. Select **Remove**, confirm the dialog names only one Duo Pass, and select **Remove** inside the dialog.

   **Expected and observed.** Checkout displayed **Your cart is empty** before the independent General Admission test began.

## TC-06 Check whether the reduction releases reservations

1. In the same Beta Organizer session, open **Operations → Sell**. Search `Panel & Pixel Comic Con` and read **Available** and **On hold** for both ticket types before adding packages, while two are in checkout, and after reducing to one. On the event's **Tickets** page, check whether an existing **Shared inventory** pool exposes active cart reservations.

   **Expected.** A cart-aware count would show availability rise by one Duo Pass and two General Admission tickets after the reduction.

   **Actual — Inconclusive.** Box Office showed 20 Duo Passes and 40 General Admission tickets available in all three states, with zero on hold. That counter does not distinguish these active carts. The Event had no shared inventory pool. Removing cart items proved basket cleanup, while inventory release remains unverified. [Box Office hold calculation](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/queries/inventory/condensed_event_access_inventory.py:451>) · [Event tickets](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/ticket-types/)

## TC-07 Keep the saved answer and apply the updated form to the new ticket

1. From the same live listing, open **BUY TICKETS**, add one standalone **General Admission** ticket, select **Checkout 1**, continue through **Add-ons**, and select **Email** in **Review**. In **Questions**, answer `Which Artist Alley table are you visiting first?` with `A12`. Select **Continue** to save the answer and reopen **Questions** before entering payment details.

   **Expected and observed.** Guest 1's required field reopened with `A12`. The question started with blank **Help text**.

2. Keep the buyer basket open. In the separate Organizer tab, open **Manage → Order form**, choose the existing question, set **Help text** to `QA test: enter an Artist Alley table code.`, select **Save**, and reopen the field to verify it. In the original buyer tab, go back to **Review** and increase **General Admission** from one to two. Reselect **Email** if checkout requires it, then continue to **Questions**.

   **Expected.** The existing ticket keeps `A12` and its original form. The added ticket shows the new help text with a blank answer.

   **Actual — Passed.** Guest 1 retained `A12` and showed no help text. Guest 2's answer was blank and the new help text appeared only below Guest 2's question. The fields shared the same question ID and belonged to different ticket entries. [Question identity rule](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/event_management/event.py:1482>) · [Checkout snapshot rule](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/services/order_questions/checkout_question_snapshots.py:61>)

3. In the Organizer tab, restore **Help text** to blank, select **Save**, and reopen the field. In the buyer tab, return to **Review** and remove the two test General Admission tickets.

   **Expected and observed.** The required GA-only question reopened with its original blank help text. Checkout still showed **Your cart is empty** after reload. The second sidebar tab was returned to the live listing. Payment and order placement were outside this run.

## TC-08 Keep Standard shipping selected during the Web quantity reduction

The December 18 rerun used approved Plan R1 after both Masters reviewed public and staff checkout. Each cart was verified empty before adding the test package. The fixture and checkout were in the visible Beta browser. Each channel stopped before payment, and the browser transcript holds the settled cart and fee readbacks.

1. As a signed-in customer, open [Panel & Pixel Comic Con](https://beta.showpass.com/panel-pixel-comic-con-qa/) in the second sidebar tab. Select **BUY TICKETS**, add two **Artist Alley Duo Passes**, and select **Checkout 2**. Continue through **Add-ons**, select **Standard shipping** on **Review**, and open **View package**. Select the decrement control on the Duo Pass. Once the cart settles, verify the **Standard shipping** radio selection and the updated fee. Switch to **Will Call** with one pass remaining.

   **Expected.** The cart starts with four included General Admission tickets and CAD $10 shipping. One pass retains Standard shipping, includes two General Admission tickets, and charges CAD $5 shipping. Will Call removes the shipping charge and preserves both included tickets.

   **Actual — Passed.** The package changed from four children to two. Standard shipping stayed selected and the shipping fee went from CAD $10.00 to $5.00. Will Call left two children and no shipping fee. Totals reconciled with the ticket subtotal, fees and PST shown below.

2. On **Review**, select **Remove** and confirm the dialog names one **Artist Alley Duo Pass**. Select **Remove** inside the dialog.

   **Expected and observed.** Checkout showed **Your cart is empty**. The second sidebar tab was returned to its original package editor.

## TC-09 Keep Standard Shipping selected during the Box Office quantity reduction

1. In the same Beta Organization as a Venue Employee, open **Operations → Sell** and search for **Panel & Pixel Comic Con**. In the **Artist Alley Duo Pass** row, add two passes. Check the **4x items** indicator and select **Continue**. In staff **Checkout**, select **Standard Shipping** and open **View breakdown** next to the cart total. Close the breakdown and decrement the Duo Pass to one in the cart sidebar. Check the new **2x items** indicator and **View breakdown**. Close the breakdown, select **Will Call**, and reopen **View breakdown**.

   **Expected.** The package has four included tickets at CAD $10 shipping, then two at CAD $5 with Standard Shipping retained. At one pass, Will Call keeps two included tickets and removes shipping.

   **Actual — Passed.** Staff Checkout retained Standard Shipping after the quantity reduction. The child count changed from four to two and the itemized **Shipping & Handling Fees** charge changed from CAD $10.00 to $5.00. With Will Call, the shipping line disappeared and the cart total reconciled without a shipping charge. [Web Box Office Sell](https://beta.showpass.com/manage/box-office/sell/)

   | State on both surfaces | Included GA | Base CAD | Host fee | Service fees | Shipping | PST | Cart total CAD |
   | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
   | Two passes, Standard shipping | 4 | $48.00 | $2.00 | $11.62 | $10.00 | $3.58 | $75.20 |
   | One pass, Standard shipping | 2 | $24.00 | $1.00 | $5.81 | $5.00 | $1.79 | $37.60 |
   | One pass, Will Call | 2 | $24.00 | $1.00 | $5.52 | $0.00 | $1.52 | $32.04 |

2. Remove the one **Artist Alley Duo Pass** from the staff cart and confirm **Remove Item**.

   **Expected and observed.** Box Office returned to **Sell** and displayed **Your cart is empty**. Inventory release remains inconclusive from TC-06. The rerun verified cart composition and pricing before payment.

## Continuation handoff

As of December 18, 2026, [Beta Event 651803](https://beta.showpass.com/panel-pixel-comic-con-qa/) is buyable through **BUY TICKETS**. The original question and empty cart have been verified after the test. Shipping, package quantity, totals and the question change were exercised before payment. If a future assignment needs inventory-release proof, start from an independently authorized cart-aware reservation view or an isolated capacity fixture where the public purchase limit can distinguish the held quantities. Check the baseline before adding the first item. [Package 6608](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/packages/6608/) · [Order form](https://beta.showpass.com/manage/events/panel-pixel-comic-con-qa/order-form/)

## Results

| Check | Result | Proof |
| --- | --- | --- |
| [TC-01 Draft and Preview](#tc-01-save-the-draft-and-open-preview) | Passed | Draft 651803 and Preview show the saved title, Calgary location and corrected schedule. |
| [TC-02 Ticket types and preset](#tc-02-save-tickets-and-link-the-preset-package) | Passed | Both ticket editors reopened with the expected delivery settings. Preset 6608 reopened with exactly two General Admission tickets per Duo Pass. |
| [TC-03 Required checkout question](#tc-03-save-the-required-checkout-question) | Passed | Exact title, pre-payment collection and General Admission-only applicability survived reload. |
| [TC-04 Overview advisories](#tc-04-complete-the-overview-advisories) | Passed | Refund policy and post-purchase message reopened. Overview showed both complete and displayed online card prices. |
| [TC-05 Shipping, quantity and totals](#tc-05-switch-delivery-and-reduce-the-duo-pass-quantity) | Passed | Four children became two. Checkout totals reconciled at CAD $75.20, $64.08 and $32.04. |
| [TC-06 Reservation release](#tc-06-check-whether-the-reduction-releases-reservations) | Inconclusive | Box Office counts showed no active-cart delta and the Event had no cart-aware inventory pool. |
| [TC-07 Existing answer and updated form](#tc-07-keep-the-saved-answer-and-apply-the-updated-form-to-the-new-ticket) | Passed | Guest 1 kept `A12`; Guest 2 got the updated help text and a blank response. Original help text and empty basket verified. |
| [TC-08 Web Standard shipping quantity reduction](#tc-08-keep-standard-shipping-selected-during-the-web-quantity-reduction) | Passed | Four children became two. Shipping was CAD $10.00, $5.00, then $0.00 with Will Call. |
| [TC-09 Box Office Standard Shipping quantity reduction](#tc-09-keep-standard-shipping-selected-during-the-box-office-quantity-reduction) | Passed | Four children became two. The staff breakdown showed CAD $10.00, $5.00, then $0.00 with Will Call. |
