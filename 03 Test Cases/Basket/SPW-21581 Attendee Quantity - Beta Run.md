---
title: SPW-21581 Attendee Quantity - Beta Run
tags:
  - qa/test-cases
  - browser-testing
---

# SPW-21581 Attendee Quantity - Beta Run

## Overview

The Public Tester owns the signed-out cart checks. The Customer Tester owns the December 5 signed-in buyer checks. The Organizer Tester owns the saved ticket setup, and the Box Office Tester owns the staff basket and sale checks. The first Beta run took place on December 4, 2026. The Box Office Auto Check-In run resumed December 5 and completed the three-ticket sandbox sale on the original MMA Event. The local frontend at `5b0c223d06` includes SPW-21581 (`3a832dbe7a`). The deployed frontend revision is unknown.

On December 5, the exact non-seated reduction kept guests 2 and 3 in order after a fresh reload. Both ordinary add paths, timer extension and row removal passed. The new seated Event's automatic discount stayed capped at two VIP tickets at quantities three and five. The seated cart retained the exact seats. Increasing from three to five copied one attendee's details over the other two saved attendees and filled both new forms with the same details. This reproduced with the QA automatic rule active and with it inactive. In Box Office, the ordinary on and forced tickets scanned automatically on sandbox invoice **976667**. The ordinary off ticket stayed issued. The in-app browser exposed UI and console output. Raw basket payloads and request timing remain open. Screenshots were captured inline in the browser activity, and the exact observations are recorded beside the steps below.

## Confirmed bugs

| Bug | Where | Business impact |
| --- | --- | --- |
| [BUG-01](#bug-01-adding-seats-copies-one-attendee-into-every-ticket) | Signed-in buyer checkout, assigned VIP seats | Adding more seats in the same cart overwrites earlier attendees and copies one person's name and answers onto the additional tickets. |

## Test index

- [TC-01 Keep answered attendees when reducing quantity](#tc-01-keep-answered-attendees-when-reducing-quantity)
- [TC-02 Increase quantity from the cart and event page](#tc-02-increase-quantity-from-the-cart-and-event-page)
- [TC-03 Extend expiry and remove the row](#tc-03-extend-expiry-and-remove-the-row)
- [TC-04 Preserve saved state across successive updates early failures and clear](#tc-04-preserve-saved-state-across-successive-updates-early-failures-and-clear)
- [TC-05 Apply ITEM-LIMIT-2 to an oversized basket](#tc-05-apply-item-limit-2-to-an-oversized-basket)
- [TC-06 Change quantity for an ordinary ticket](#tc-06-change-quantity-for-an-ordinary-ticket)
- [TC-07 Change a reserved seat selection](#tc-07-change-a-reserved-seat-selection)
- [TC-08 Change a package or linked-product selection](#tc-08-change-a-package-or-linked-product-selection)
- [TC-09 Apply Auto Check-In to new Box Office attendees](#tc-09-apply-auto-check-in-to-new-box-office-attendees)
- [TC-10 Verify checked-in state after one Box Office test sale](#tc-10-verify-checked-in-state-after-one-box-office-test-sale)
- [TC-11 Add seats to a basket with saved attendee answers](#tc-11-add-seats-to-a-basket-with-saved-attendee-answers)

## Reviewed plan and prerequisites

The Backend Master and Frontend Master independently reviewed the basket save and staff admission flow. The Release Engineer handed off their findings to the QA Lead, who approved Plan 1. The QA Lead then approved Plan 2 to check whether partial entries stayed in-session, use a separate all-five-answered baseline for a saved reduction, and exercise the public checkout's **More time** control if it appeared. The partial-answer reduction and payload assertions stayed open after that plan. After staff sign-in, the QA Lead approved Plan 3 for a disposable attendee quantity check and payment review when the live Venue did not allow Auto Checkin.

- Use the matching Codex in-app browser session. Public work starts at [Northern Cage MMA Fight Night - QA](https://beta.showpass.com/northern-cage-mma-fight-night-qa/) with a signed-out, empty cart. The November 22 report identified Event **650950**, Organization **1859-qa-cad**, and a Draft with two general-admission tiers. Verify current buyer visibility, sale window, per-ticket guest information, available inventory, and current minimum before adding tickets. A fixture that still shows Draft or lacks the required setup blocks its dependent action.
- For a minimum, a seat, or a package or linked product, use a matching existing QA fixture where permitted. Check the target, availability, sale mode, selection requirements and baseline before changing a basket. Use an ordinary general-admission ticket on the supplied Event if available. The prior [Connected Rows Beta run](../Assigned%20Seating/SPD-2764%20Connected%20Rows%20-%20Beta%20Run.md) records the **QA SPD-2764 Seating Control** fixture, Event **651207**, with seller visibility. Verify buyer access before selecting seats.
- Start staff work in the authorized Beta Dashboard under **Operations → Box Office → Sell**. Confirm the Organization and Box Office Sales access, Venue Auto Check-In availability, and the selected ticket type's per-ticket guest information and force check-in state. Confirm the saved settings through permitted evidence. Exercise the sale only when both ordinary and force-check-in ticket types, per-item selection, sandbox payment, sale inventory, exact total, and access to read the issued tickets are available.
- Use synthetic attendee names and answers. Keep test baskets isolated. Preserve unrelated browser sessions and existing carts. Reopen the cart after each critical change to check saved state. Clear only the test baskets and verify their empty state, selected seat release and reservation evidence where available. Preserve the authorized sandbox order as evidence without sending delivery or initiating a post-sale action.
- Capture the cart and saved order states as they appear. Capture only the necessary fields from supported browser request or response tools. Deliberately fail or delay only a disposable cart update and only with supported controls. If the cart disables clearing while a request is pending, record that behavior and leave the late-response assertion open. When independent observation is unavailable, record the corresponding ID, timing, reservation, or admission assertion as blocked and continue the visible checks within the same approved plan.
- Stop affected work if the live session has a different actor or Organization, a test fixture or permission is missing, an existing cart would be overwritten, or a payment or cleanup outcome cannot be reconciled. Stop public checkout before payment. Finish staff checkout after one approved sandbox order is saved and the expected admission state is read back, or at the first unsatisfied prerequisite.

### Plan 5 to finish the remaining buyer checks

The QA Lead approved this plan after independent Backend Master and Frontend Master review. The Organizer Tester verified the saved fixture and the Customer Tester used the signed-in buyer session.

1. The Organizer Tester starts on the user-created [new Beta Event overview](https://beta.showpass.com/manage/events/northern-cage-mma-fight-night-multi-guest/overview/). Verify ID, Organization, sale window, event visibility, seated and non-seated ticket types, per-ticket questions, and the event's saved discount. Reuse a compatible active automatic discount capped at two eligible units. If none exists, create and activate the authorized, clearly named QA automatic discount scoped to one eligible ticket type on this test Event. Use **Apply to each item**, **Item limit per customer** of two, eligible quantity range that includes the oversized basket, online applicability, and a sale window limited to the test. Use 100% off per item when its fees reconcile from the available evidence, otherwise use 10%. Reopen the saved rule to verify these fields. Keep existing discounts and sale settings as found. If the only supported rule has a different cap or a conflicting promotion, record it and continue independent checks.
2. On the buyer-facing listing use the approved current empty cart and the actual session actor (Guest Tester if signed out, Customer Tester if signed in). Test the exact partial-answer 5 → 2 reduction through **Questions → Review** on eligible non-seated attendee tickets. First confirm names and answers in entries 2, 3 and 5 survive a round trip with entries 1 and 4 blank; then reduce and read back the two surviving names and answers, including a fresh cart read if supported. Use the previously verified MMA attendee Event for this check if the new Event supplies seats or discount only. Verify a discount-free baseline separately when the fixture allows. No buyer payment.
3. On the user-created Event, add eligible tickets without entering any code. Verify that the automatic discount affects exactly two units when three or more are selected. Reduce and increase quantity while the rule applies, then reconcile the item prices, discount, fees, tax and totals. Verify exact reservations from a permitted current availability or seat view if it can distinguish this basket's units. Select and adjust two named seats through the supported seat picker or cart, verify the remaining exact seat, and confirm release after cleanup from the map when available. Check a separate linked-product basket only if an eligible fixture is present on either agreed Event. Limit work to empty, disposable baskets.
4. Collect request/response group IDs or controlled failure/timing evidence only if the existing in-app session exposes the supported capability. Keep any unavailable wire or reservation assertion separate from the observed UI result. Reconcile uncertain writes before retries. Remove only the test cart selections, reopen to verify empty, and record any scoped discount created and whether it was left active or disabled through its supported Organizer control after the run.

## TC-01 Keep answered attendees when reducing quantity

**What this tests.** Reducing quantity preserves the earliest answered entries with their original responses and IDs.

**Start here.** Open the supplied MMA Event in Beta as a guest. Confirm a ticket type is on sale, has at least five available units and collects information once per ticket.

1. Open **Buy Tickets**, add five of that type and open **Questions** in checkout. Use a per-ticket form that allows the target entries to be saved with the other entries blank. Enter distinct synthetic names and distinct answers in entries 2, 3 and 5. Leave entries 1 and 4 blank. Capture the saved group IDs by position before editing quantity.
2. In the cart reduce that ticket row to two. Reopen the attendee form. Compare both values and their order with entries 2 and 3. Compare those original IDs with both retained group IDs in the quantity update's basket PUT and response.

**Expected.** The second and third original attendees remain, in that order, with both names and answers intact. The cart displays two tickets and the two persisted group IDs are unchanged.

**December 4 — Partial Questions submission blocked.** The live listing is now **Northern Cage MMA Fight Night - Multi Guest**. **Buy Tickets → Early Bird General Admission → Checkout 5 → Continue as guest → Add-ons → Review → Questions** showed five guest entries. I entered **QA Birch / Option 2**, **QA Cedar / Option 3** and **QA Elm / Option 5** in slots 2, 3 and 5. **Continue** stayed disabled. One **Back → Continue** round trip kept those values and left 1 and 4 blank in the same checkout session. This first run moved to a fully answered baseline before trying the quantity reduction.

After the main cart was cleared, I also verified **Early Bird VIP** and **Child**, one of each in a clean cart. Each showed **First Name**, **Pick 1** and the optional date question. **Continue** stayed disabled with either guest's name blank. I removed both preflight tickets and confirmed the cart was empty after reload.

**Actual — Supplemental all-answered check passed.** I added **QA Alder / Option 1** and **QA Dogwood / Option 4**, continued to the payment step, then reloaded and reopened **Questions**. All five answers returned. I selected **Back** to review the cart, changed the quantity to two and reopened **Questions**. The only entries were **QA Alder / Option 1** then **QA Birch / Option 2**. The total was **$117.02 CAD**. The basket PUT group IDs require independent request evidence.

**December 5 follow-up — Exact visible and saved-answer scenario passed.** In the approved signed-in customer session on the original non-seated Event **650950**, I added five **Early Bird General Admission** tickets. In **Questions**, I entered **QA Birch / Option 2**, **QA Cedar / Option 3** and **QA Elm / Option 5** in entries 2, 3 and 5. **Back → Continue** reopened **Questions** with the same values and entries 1 and 4 blank. I used **Back** to return to **Review**, changed the row quantity to two, and reopened **Questions**. Birch and Cedar were the only entries, in that order, with both original answers. I reloaded and reopened checkout without submitting the Questions form. Quantity two and both names and answers returned. The in-app browser could not capture the outgoing PUT or independently verify the group IDs.

## TC-02 Increase quantity from the cart and event page

**What this tests.** Adding tickets from either entry point preserves existing guest information and adds blank entries. The ticket type appears once in the cart.

**Start here.** Use the basket with two saved attendees from TC-01. Use a separate saved ticket with a confirmed minimum greater than one for the minimum boundary if needed.

1. Increase the cart row from two to four. Reopen the attendee form and compare the saved entries with the baseline.
2. Return to the Event and use **Buy Tickets** to add two more of the same type. Confirm the row increases from four to six and reopen the attendee form. If the ticket maximum prevents six, repeat this second path from a fresh two-ticket baseline with two saved attendees.
3. Add a ticket type at its saved minimum. Use the cart decrease control once and verify the row is removed from the refreshed cart.

**Expected.** On each increase one cart row shows the complete quantity and exactly two new entries are blank. Existing attendees keep their IDs and values. Decreasing from the minimum removes the row.

**Actual — Both visible add paths passed.** In checkout Review, I changed Early Bird General Admission from two to four. **Questions** kept QA Alder / Option 1 and QA Birch / Option 2 and showed blank entries for guests 3 and 4. The total was **$234.04 CAD**. On the event page, **Buy Tickets** started at four. I increased it to six and reopened checkout. Review showed exactly one row at quantity six and subtotal **$180.00 CAD**. **Questions** still showed the same first two names and answers, with slots 3–6 blank. The total was **$351.06 CAD**. IDs were unverified. The visible minimum-of-one removal passed on the ordinary ticket in [TC-06](#tc-06-change-quantity-for-an-ordinary-ticket). No fixture with a saved minimum above one was verified.

**December 5 follow-up — Attendee minimum of one passed.** On that original per-ticket Early Bird General Admission row, I decreased two tickets to one and verified the quantity input's minimum was one. I decreased again. The row disappeared, and checkout still showed **Oops! Your cart is empty!** after reload. A higher minimum was outside the verified fixture.

## TC-03 Extend expiry and remove the row

**What this tests.** A timer extension preserves attendees. Removing a whole row clears every unit in that row.

**Start here.** Open public checkout **Questions** with three saved attendee answers. Note the quantity, each saved answer and the starting countdown. If the Venue allows public basket extension, **More time** appears in the final two minutes. The staff equivalent is **More time** above the cart in Web Box Office **Sell**.

1. In public checkout **Questions**, leave the cart untouched until the timer is under two minutes. Choose **More time** if it appears and check the new expiry, quantity and saved attendees. If there is no button, record the countdown and continue to removal before expiry. If repeating in Web Box Office, use **More time** in **Sell** with the approved attendee basket.
2. In the public cart, open the ticket row's menu if applicable and choose **Remove** or **Delete**, whichever label the view displays. Reopen the cart and check that the test row and its full quantity are gone.

**Expected.** The expiry moves forward. Quantity, attendee IDs and answers stay the same through the extension. After removal the test row has zero selected or reserved units and the refreshed cart is empty when this was its only row.

**Actual — Timer, answers and row removal passed.** At **2:00** on public checkout **Questions**, the **More time** button appeared. I selected it and observed **9:59** remaining. The cart still showed **3 items** at **$58.51 CAD** and the three attendees kept **QA Alder / Option 1**, **QA Birch / Option 2** and **QA Cedar / Option 3** in order. The browser could not independently compare the persisted group IDs. From **Review**, I selected **Remove** on the three-ticket row, then **Remove** in **Remove items from cart?**. Checkout showed **Oops! Your cart is empty!** on completion and again after reload. The server reservation counter was not available for direct verification.

## TC-04 Preserve saved state across successive updates early failures and clear

**What this tests.** The next quantity change uses the latest accepted attendees and an unsuccessful or outdated response leaves saved state consistent.

**Start here.** Use an isolated test cart with a saved answered attendee and supported browser request observation and control for the timing and failure steps.

1. Change quantity repeatedly and capture each update and response. Save a distinct answer on a newly added attendee where needed to distinguish it in the next request. Compare returned IDs with the retained attendees in the next request.
2. Use the supported browser control to fail one targeted quantity update. Reopen the saved cart and compare IDs, answers and quantity with the last accepted state.
3. Delay a quantity response, clear the basket through its visible controls while the response is pending, then allow it to finish. Once that response completes, reopen the cart and check whether anything returned.

**Expected.** Each completed response supplies the IDs for the next applicable request. The failed write preserves the last accepted basket. The late response leaves the cleared cart empty.

**Actual — Visible sequence passed.** The cart and Questions followed completed changes of 5 → 2 → 4 → 6 → 4 → 3. After a separate package attempt from a stale basket tab was rejected with **“Multiple updates were attempted on your basket at the same time. Please refresh or try again.”**, I refreshed, completed authorized fixture checks, and reopened the MMA attendee form. QA Alder / Option 1, QA Birch / Option 2 and QA Cedar / Option 3 were still there. This observed recovery used a stale package submission. A failed quantity write, each response ID appearing in the next PUT, and a clear during an in-flight write remain unverified in Beta.

## TC-05 Apply ITEM-LIMIT-2 to an oversized basket

**What this tests.** A capped discount leaves pricing, fees and reservations consistent as attendee quantity changes.

**Start here.** Verify `ITEM-LIMIT-2` applies to the selected ticket type and establish whether the saved rule is automatic or entered as a code. Record the cap, rate, fee rules and currency before comparing totals.

1. Add at least three eligible attendee tickets without entering a promo code. Confirm whether `ITEM-LIMIT-2` applied automatically. If it requires entry, apply the supplied code for the code-based check and keep the automatic variation open.
2. Repeat a reduction and both add paths. Compare discounted units with the cap and reconcile unit prices, fees, totals and reserved quantities against the accepted quantity at each observed size.

**Expected.** Exactly two tickets receive the discount when three or more otherwise qualify. The cart charges and reserves for the full selected quantity, including full-price units above the cap. The cart preserves surviving attendee data through the changes.

**Actual — Manual code, cap, and visible pricing passed.** At four tickets, checkout showed **$234.04 CAD** and no automatic discount. In Payment I selected **Add discount or gift cards**, entered `ITEM-LIMIT-2`, and selected **Apply**. The rule displayed **100% off per item**. I reduced from four to three with the code active. **Applied discount** showed **−$60.00** both before and after, and QA Alder / Option 1, QA Birch / Option 2 and QA Cedar / Option 3 kept their answers. After increasing from three to five in the cart, those three answers remained and two entries were blank. From the event picker I increased five to seven. **View Cart** showed one row at seven with `$210.00` reduced to `$150.00` and `Code: ITEM-LIMIT-2`.

| Quantity | Gross ticket subtotal | Item discount | Ticket fee | Service fees | GST + HST + VAT | Buyer total |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | $90.00 | −$60.00 | $12.10 | $8.69 | $7.72 | $58.51 |
| 4 | $120.00 | −$60.00 | $24.20 | $17.38 | $15.44 | $117.02 |
| 5 | $150.00 | −$60.00 | — | — | — | $175.53 |
| 7 | $210.00 | −$60.00 | — | — | — | $292.55 |

At three and four tickets, displayed fees and taxes scaled with the one and two full-price units. At five and seven, the displayed totals matched three and five times the one-unit total. All amounts are CAD. The visible selected quantity was seven. This first run verified the manual code. The automatic variation was tested on December 5.

**December 5 follow-up — Automatic application, cap, and visible prices passed on Event 651368.** The Organizer Tester found manual code `MMA` and an empty **Auto Discounts** tab. I created **QA SPW-21581 — Auto VIP two-ticket cap** (discount **284558**) through the Auto Discount form. After saving, I selected **Activate** and verified the saved rule after reload. It applied 100% off **Individual items**, minimum item-type quantity one, no maximum eligibility quantity, **Item limit per customer** two, only **Early Bird VIP**, and **Online public checkout** only. It was set to end December 5 at **12:30 p.m. MT**. `MMA` stayed unchanged. [Saved discount](https://beta.showpass.com/manage/events/northern-cage-mma-fight-night-multi-guest/discounts/edit/?id=284558&type=auto)

1. With the code field untouched, I selected three exact VIP seats on the new Event. Checkout showed three seats at $45 each, subtotal $135, automatic discount **−$90**, and total **$65.59 CAD**.
2. I added two more VIP seats from the event seat picker. Review showed the full quantity of five, subtotal $225, the same **−$90**, and total **$196.77 CAD**. **View all 5 seats** showed the exact five selected seats. The two free units and three paid units matched the three-full-price-ticket baseline. The new seats' attendee entries copied one of the saved attendees instead of staying blank. [TC-11 and reproduction](#tc-11-add-seats-to-a-basket-with-saved-attendee-answers)
3. I attempted a seat-level reduction with the automatic rule active. The cart opened **Additional Actions Required** and kept the five selected seats. The Event's **Prevent isolated seats** setting was enabled. I removed the entire row and verified the empty cart after reload. The cart showed the exact seat set. The server reservation counter was unavailable.

| VIP quantity | Subtotal | Discount | Ticket fee | Service fees | GST + HST + VAT | Total CAD |
| --- | --- | --- | --- | --- | --- | --- |
| 3 without auto | $135.00 | $0.00 | $10.05 | $28.62 | $23.10 | $196.77 |
| 3 with auto | $135.00 | −$90.00 | $3.35 | $9.54 | $7.70 | $65.59 |
| 5 with auto | $225.00 | −$90.00 | $10.05 | $28.62 | $23.10 | $196.77 |

I deactivated discount **284558** after the automatic checks and verified **Not active** after reload. A later three-seat checkout on the same paid tier returned to **$196.77 CAD** with no discount entry.

## TC-06 Change quantity for an ordinary ticket

**What this tests.** A ticket that collects no per-ticket information still supports ordinary quantity changes.

**Start here.** Use an on-sale ordinary ticket on the supplied Event or a permitted existing Beta QA fixture.

1. Add two ordinary tickets, reduce to one, then add one again from the event page. Compare the selected quantity, cart rows and totals after each update. Remove the row and recheck the cart.

**Expected.** The ticket follows its normal quantity rules, shows the accepted quantity as one row and disappears after removal.

**Actual — Passed.** On same-Organization fixture **Northern Cage MMA Fight Night - Per Order**, I selected two **Early Bird General Admission** tickets, reduced the separate row to one in the cart, and increased back to two from **Buy Tickets**. The two-ticket subtotal was **$60 CAD**. During mixed checkout **Questions** showed only the three Multi Guest ticket cards and one set of order questions, with no extra guest card for either ordinary ticket. The ordinary cart quantity input reported a minimum of one. At one ticket I selected **Decrement item quantity** for that row. It disappeared while the three Multi Guest tickets remained.

## TC-07 Change a reserved seat selection

**What this tests.** Reserving and adjusting named seats keeps the remaining selected seat intact.

**Start here.** Use a permitted Beta assigned-seating fixture with at least two valid available seats and identify them before selecting.

1. Open the seating picker, select two seats and continue to the cart. Edit seats through the supported control and remove one when the fixture's adjacency rules allow it. Reopen the cart, then clear the test reservation and verify release through the seat selection surface if available.

**Expected.** The cart retains the exact remaining seat without substituting another one. The removed seat is released according to the fixture's seating rules.

**Actual — Seat selection and cart cleanup passed.** On **QA SPD-2764 Seating Control**, **Buy Tickets** opened the seat picker. I chose the offered Section **Main** pair **A5 and B6**, selected **Continue | 2**, returned to the seat view and reopened **View cart | 5**. The **QA Reserved Seat** row listed both named seats at quantity two. Selecting the seat-level trash control next to B6 left exactly **A5** at quantity one. I removed A5 and verified **Checkout 3** with only the MMA tickets. A fresh map offered **B6** again when set to **1 ticket**. It showed all eight assigned seats in green, which the legend labels **Available**. A5 was not named in the refreshed best-available results.

**December 5 follow-up — Exact seat selection and release checked on the user-created Event.** On **Northern Cage MMA Fight Night - Multi Guest (Seated)**, Event **651368**, I selected VIP row **1 C 11**, seats **13, 14 and 15**, from **Buy Tickets**. After **Continue | 3**, Review listed all three exact seats. The individual removal controls for seat 15 and then seat 13 opened **Additional Actions Required** and kept all three selected. The Organizer's **Seating → Purchase settings** showed **Prevent isolated seats** checked. I removed the whole row from **Cart**. The cart reopened empty, and the refreshed seating picker later offered seats 13 and 14 and separately seat 15 again in selectable groups on the same row. With the auto discount active, adding seats 8 and 9 to row **1 C 18**, seats **3, 4, and 5**, produced a five-seat cart showing all five exact seats under **View all 5 seats**. The guest answers on that expansion failed separately. [TC-11](#tc-11-add-seats-to-a-basket-with-saved-attendee-answers)

## TC-08 Change a package or linked-product selection

**What this tests.** Changing an eligible quantity preserves the package selections or the link between the ticket and its product.

**Start here.** Use a permitted QA Event with an existing package or linked product. Record the parent ticket or package, required child item and selection rules.

1. Select the package components or linked product through the normal picker. Perform a supported quantity or selection change in the cart. Reopen the cart, compare the child and parent quantities, then remove the test selection and check for leftovers.

**Expected.** The supported change preserves the required selections and parent/child association. Removal leaves no orphaned test item or reservation.

**Actual — Visible package selection and cleanup passed.** On **Package - Waterbomb Music Series (TORONTO)** in **1859-qa-cad**, the refreshed assigned-seating picker offered **SIDESTAGE → Row 1 CO 7 → Seats 1 and 2**. I selected **Continue | 2**, went back to the map, and opened **View cart | 5**. The **Sidestage-3-Day-Package** parent displayed quantity two and **Package detail** contained six included items across three dates. I removed seat 2. The parent showed quantity one and **Package detail** showed three items, one per date, each retaining seat 1. Removing seat 1 cleared the package and all included items from the cart. Only the three original MMA tickets remained. A standalone linked-product basket and backend orphan-record check were not run.

## TC-09 Apply Auto Check-In to new Box Office attendees

**What this tests.** Web Box Office applies the cart default to new groups while preserving existing per-item selections.

**Start here.** In the verified Beta Organization, use **Operations → Box Office → Sell** and an authorized Venue Employee account. Open the on-sale per-attendee ticket type with an empty staff cart.

1. In **Settings**, enable **Auto Checkin**, then return to **Sell**. Add a per-attendee ticket, save a synthetic name and answer in **Additional Info**, and record its ID and check-in choice. Add more from the cart and then from the ticket list. Inspect each outgoing request and accepted group.
2. Repeat in a fresh cart with **Auto Checkin** off. In separate runs or distinct ticket-type rows, use **Mark as checked in** to set a saved row's choice opposite the cart default, then add from both entry points. Compare the existing attendees and new groups after each update. Restore the original staff preference after the checks.

**Expected.** New units in the request carry no persisted ID or answers, and each unit receives its own ID after acceptance. A fresh row takes the cart default. Additions to an existing row retain the row's saved check-in choice, including an explicit choice opposite the default. The original attendee keeps its saved ID, answers and choice.

**December 4 — Venue configuration blocked the check.** After sign-in, the active Organization was **1859-qa-cad** and **Operations → Box Office → Sell** showed the Live Event **Northern Cage MMA Fight Night - Multi Guest**, ID **650950**. On **Box Office → Settings → Auto Checkin**, the switch was unchecked and disabled. The page said the feature must be enabled. The row-level **Mark as checked in** control was unavailable. [Setting behavior](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/box-office/auto-checking/components/AutoCheckin/AutoCheckin.web.tsx:13>)

**Actual — Supplemental staff quantity check passed.** Starting with an empty Sell cart, I added one **Early Bird General Admission** ticket, selected **Continue**, and entered **QA Maple / Option 2** in **Additional Info**. I returned to **Sell**, reopened **Continue**, and verified both values. I then used **Cart → +** to reach two and the ticket-list **+** to reach three, opening **Additional Info** after each change. One cart row showed the full quantity, Guest 1 kept **QA Maple / Option 2**, and each new guest had a blank first name and unselected answer. The three-ticket total was **$175.53 CAD**. Basket payload IDs and `auto_checkin` values remain unverified. The full desktop Cart required a temporary viewport override, which was reset after cleanup.

**December 5 — All four visible Auto Check-In checks passed.** After the user confirmed the Venue setting was enabled, I reloaded **Box Office → Settings → Auto Checkin** for **1859-qa-cad** and verified the editable switch was on. Under the previously approved plan, I started with an empty cart for each variation. I added one **Early Bird General Admission**, set the explicit row choice where applicable, and entered the synthetic attendee name and **Option 2** in **Additional Info**. For every variation I reopened the form first after **Cart → +** took the quantity to two, then after the ticket-list **+** took it to three. Each change kept one cart row, preserved the original name and **Option 2**, and added one blank form. The row-level choice was as follows.

| Default | Explicit row choice | After Cart + | After ticket list + | Original attendee |
| --- | --- | --- | --- | --- |
| On | Default used | On | On | QA Checkin On |
| On | Off | Off | Off | QA Explicit Off |
| Off | Default used | Off | Off | QA Checkin Off |
| Off | On | On | On | QA Explicit On |

The visible row choice and form behavior were verified for both add paths. Outgoing `auto_checkin` values for individual new groups and group IDs remain unverified in Beta. The QA Lead independently reviewed the evidence and confirmed that these observations support a UI pass.

## TC-10 Verify checked-in state after one Box Office test sale

**What this tests.** Ordinary tickets follow their group selection and a force-check-in ticket checks in with the cart default off.

**Start here.** In a fresh Web Box Office cart on the same Beta Venue, verify an approved sandbox tender, known expected total, and permission to read the saved order and ticket admission status. Identify an ordinary ticket type and a confirmed **Force Auto Check-In** ticket type.

1. With the cart default off, prepare two ordinary ticket-type rows so they can have distinct choices. Set **Mark as checked in** on one, leave the second off, and include a force-check-in ticket in a third row. Check the final quantity and total. Submit one sandbox purchase.
2. Open **Operations → Box Office → Transactions** and reopen the order by its confirmed reference. Match the issued tickets by their synthetic attendee details and inspect the saved admission state in the supported ticket or check-in view.

**Expected.** The order and its three tickets are saved once. The ordinary selections produce one checked-in and one unchecked ticket. The force-check-in ticket is checked in. If submission is uncertain, reconcile the original attempt before any retry.

**December 4 — Not run.** Staff **Continue** opened payment review and the active Stripe card form used test-mode keys. The Venue's disabled Auto Checkin prevented the admission comparison at that point. [Ticket editor gate](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/ticket-types/basic-info/form-fields.ts:326>) · [Issued-ticket check-in gate](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/services/fulfillment/issued_ticket_post_purchase_finalization.py:24>)

**December 5 — Blocked by the missing force-check-in ticket type.** With the default off, I added one each of the three on-sale MMA types, **Early Bird General Admission**, **Early Bird VIP**, and **Child**. All three showed an editable, unchecked **Mark as checked in** switch. The three other MMA types, **General Admission**, **VIP**, and **Child (Comped)**, were Hidden and their saved **Force auto check-in on purchase** switches were off. A focused `auto check` search in Sell returned **No inventory found**. I cleared the cart. No payment details were entered and no purchase was submitted. The QA Lead kept the approved one-order comparison waiting for an eligible forced ticket. An ordinary-only order needs a scope decision because it uses the one planned sale and leaves the forced case open.

### Plan 4 to finish on the same MMA Event

1. The Organizer Tester verifies **1859-qa-cad**, the existing Live Event **650950**, Manage Events access, active sale window, and the named ticket types in **Tickets**. Reuse a suitable saved force-check-in tier if one is now available. Otherwise use **Add ticket type** to create one electronic **QA Force Check-In** row with price **$10.00 CAD**, inventory **1**, **Sellers only** visibility, and inherited sale dates. Save and confirm the row exists. Open its **Edit ticket type → Basic info → Purchase limits**, set **Box Office purchase limit** to one and enable **Force auto check-in on purchase**. Select **Continue** in the editor and **Save** on the Tickets page. Reopen the saved type to confirm its fields and verify Box Office availability. Stop before the sale if either save is uncertain or readback differs. Keep existing ticket configuration and shared settings as found.
2. The Box Office Tester starts with an empty cart, records the existing **Auto Checkin** preference and sets it off. Add one **Early Bird General Admission** with **Mark as checked in** on, one **Early Bird VIP** with it off, and one **QA Force Check-In** (or an eligible existing forced type) with **Forced checked in**. Use synthetic buyer and guest details, leave marketing consent off, and select **None** for ticket and receipt delivery. Verify the final price and fees against the three rows and the active Stripe test-mode form. Submit one sandbox purchase after verifying access to Transactions and the Event's Check-in view.
3. Reopen the single order by its confirmed reference and match the three issued tickets by name and type. Confirm one ordinary ticket checked in, the second ordinary ticket unchecked, and the forced ticket checked in. Record the result and order reference. If the result is uncertain, check the original attempt before any retry. Retain the sold test tier and sandbox order for review, then restore the original staff preference and verify the test cart is empty. Stop affected work if an exact saved setting, safe payment, or admission readback cannot be verified.

**December 5 — Plan 4 approved and passed.** The Backend Master and Frontend Master reviewed the same-event setup and purchase. The QA Lead approved the exact plan and independently reviewed the [vault rule for scoped QA fixture setup](../../AGENTS.md#projects-and-changes).

1. **Organizer setup.** On **1859-qa-cad → Northern Cage MMA Fight Night - Multi Guest → Tickets**, I reopened all six existing types and confirmed every **Force auto check-in on purchase** switch was off. **Add ticket type** created the new **QA Force Check-In** row as **Sellers only**, with **$10 CAD** and inventory **1**. Following the first Save and reload, the existing saved row became editable as ticket type **1631845**. I set the Box Office limit to one and force check-in on, selected **Continue**, and saved the Tickets page. After reload both settings were present alongside **Sellers only**, price **$10 CAD**, inventory **1**, and the event's Dec 5 **10:00 p.m. MT** default end of sale. Web Box Office showed **1 available** for the new type. [Event Tickets](https://beta.showpass.com/manage/events/northern-cage-mma-fight-night-qa/ticket-types/)
2. **Staff checkout.** I started with **Auto Checkin** off. The GA row showed **Mark as checked in** on, VIP showed it off, and the new tier showed **Forced checked in**. The three prices were **$30 + $45 + $10 = $85.00 CAD**. Box Office displayed **$74.85 CAD** in fees and taxes, for **$159.85 CAD** total. The active Stripe card fields showed test mode. Ticket and receipt delivery were both **None**. I submitted once, saw **Purchase completed**, then searched **Transactions** for the synthetic buyer and found one matching sale, invoice **976667**. [Box Office Transactions](https://beta.showpass.com/manage/box-office/transactions/)
3. **Admission readback.** In **Operations → Entry → Check-in → Scan setup**, I selected the three ticket types on the MMA Event and searched for the synthetic buyer. I opened **Expand items → Item History** on each exact match. I did not use any admission action during readback. [Check-in](https://beta.showpass.com/manage/entry/check-in/)

| Issued ticket | Synthetic attendee | Saved status | Item History |
| --- | --- | --- | --- |
| Early Bird General Admission | QA Alder, Option 1 | Scanned | Scanned and **Originally checked in through the box office** |
| Early Bird VIP | QA Birch, Option 2 | Issued | **No history found** |
| QA Force Check-In | QA Cedar, Option 3 | Scanned | Scanned and **Originally checked in through the box office** |

The Organizer Tickets page reopened with sold counts of **10** for Early Bird General Admission, **3** for Early Bird VIP and **1** for QA Force Check-In, each one higher than before the order. Box Office showed **0 on hold** and no remaining QA Force Check-In inventory.

## TC-11 Add seats to a basket with saved attendee answers

**What this tests.** Adding two reserved seats keeps each existing attendee's saved answers and leaves the two new attendee forms blank.

**Start here.** In the Beta in-app browser, start with an empty cart and the signed-in buyer for [Northern Cage MMA Fight Night - Multi Guest (Seated)](https://beta.showpass.com/northern-cage-mma-fight-night-multi-guest/), Event **651368**, Organization **1859-qa-cad**. Use **Early Bird VIP**, which collects guest information once per ticket and asks for **First Name** and **Pick 1**.

1. Select **Buy Tickets**, choose **3 tickets**, and pick VIP row **1 C 15**, seats **6, 7 and 8**, when available. Select **Continue | 3**. Continue past Add-ons and Review, then enter **QA Hazel / Option 1**, **QA Iris / Option 2**, and **QA Juniper / Option 3** under **Questions**. Select **Continue** to save the forms. Reload checkout and reopen **Questions** without paying.

   **Expected.** Review shows three VIP seats and the reopened Questions step displays all three original name and answer pairs.

   **Actual — Passed.** All three original pairs reopened in order after reload. Automatic discount **284558** was active in this reproduction.

2. Return to the event's seating page in the same session. Confirm **View cart | 3** is present. Select two more VIP seats. In this run I chose row **1 C 17**, seats **13 and 14**. Select **Continue | 2**, continue past Add-ons, confirm quantity five in **Review**, then reopen **Questions**. Reload checkout once more and reopen **Questions**.

   **Expected.** The original three pairs remain distinct and the two new entries are blank. Review preserves all five selected seats.

   **Actual — Failed.** Every guest entry displayed **QA Hazel / Option 1**. The other two saved pairs were gone from the form, and both new entries had copied values. After reload all five still displayed **QA Hazel / Option 1**. An earlier run with different seats also reproduced the overwrite, copying **QA Birch / Option 2** across all five entries. Browser screenshots were captured inline at the after state.

3. Clear the cart. Repeat with a fresh basket after deactivating QA discount **284558**. Again save distinct attendees and verify their answers after reload before adding two more VIP seats. After the quantity change, reload and reopen **Questions**. In **Review**, use **View all 5 seats** and match the selected seats.

   **Expected.** With the QA discount inactive, the same attendee retention rule applies.

   **Actual — Failed again.** The original seats were row **1 C 15**, seats **3, 4 and 5**, and the added seats were row **1 C 11**, seats **9 and 10**. All five exact seats still appeared in Review. The five guest forms all showed **QA Juniper / Option 3** after the change and again after reload. The effect reproduced both with and without the automatic discount. I cleared the test basket and verified it was empty after reload.

### BUG-01 Adding seats copies one attendee into every ticket

**Draft only.** Jira publication was outside this run.

**Title** `fix (checkout) | Adding VIP seats overwrites saved guest answers`

**GIVEN** A signed-in customer has three **Early Bird VIP** assigned seats in the Beta cart for **Northern Cage MMA Fight Night - Multi Guest (Seated)**, Event **651368**. The event collects guest information per ticket. All three guests have distinct saved **First Name** and **Pick 1** answers that are present after a checkout reload.

**WHEN** The customer returns to the same event's seat picker, adds two more **Early Bird VIP** seats, then opens **Questions** from checkout **Review**.

**THEN** Every guest form shows one attendee's name and **Pick 1** answer, including the two new seats. The copies remain after a reload. The three saved guest answers should stay with their tickets, and the two added guest forms should be blank.

Customers can lose earlier attendee details and submit the wrong information for multiple tickets. Reproduced with the test automatic discount active and with it inactive. No buyer payment was submitted. The browser did not expose the basket PUT, so the first layer that rewrites the values is unverified. Local source routes seat selection through the basket update path, and the ordinary attendee-preservation helper excludes assigned-seating groups. Those facts identify a trace to follow, with no deployed root cause established. [Seating update caller](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/shared/modules/seating/contexts/useSeatingState.tsx:1174>) · [Attendee preservation scope](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/shared/modules/basket/utils/attendee-item-groups.ts:51>)

## Local frontend tests

Seven existing Jest suites ran at `5b0c223d06` with **326 passed** and **12 skipped**. The attendee helper and basket hook assertions included the 5-to-2 blank-first scenario, with the outgoing mocked persistence call retaining IDs `[2, 3]`, no-quantity extension, successful response chaining, failed quantity writes, and clearing during a delayed response. The venue hook assertions exercised default on and off plus explicit choices in both add paths. Cart and seating suites exercised minimum quantity two jumping to zero, package child rows, and seat selection and reservation. These are local client tests. The Beta basket payload and timing checks remain open. The issued-ticket readback for TC-10 is complete.

## Postconditions and cleanup

Removed the disposable public and staff carts created for the quantity, seating, package, and sale preflight checks. The completed purchase cleared its staff cart. I restored the original **Auto Checkin** preference to **On** and verified it after reload. Ticket and receipt delivery preferences were restored to **Print** without submitting another order. I removed the temporary cart used for that restoration and verified **Your cart is empty** and disabled **Continue**. The viewport was reset. The sold **Sellers only** QA ticket type **1631845** and sandbox order **976667** remain in Beta for review. No existing ticket type, Event setting, discount, or Organization configuration was edited.

For Plan 5, both Event carts were emptied and verified after reload. The new QA discount **284558** was deactivated and its inactive status verified after reload. The Event's existing manual code and seat settings were preserved. No buyer order was placed.

## Results

**No-Go for seated attendee preservation when adding seats.** The QA Lead independently signed off on BUG-01 and this recommendation. The tested discount pricing, non-seated attendee reduction and Box Office admission passed. Outgoing basket IDs, controlled request failure and late-response behavior, and the server reservation count remain open.

| Check | Status | What happened |
| --- | --- | --- |
| [TC-01 Reduction](#tc-01-keep-answered-attendees-when-reducing-quantity) | Passed for saved answers | Exact 5 → 2 kept original guests 2 and 3 and both answers after reload. PUT IDs unverified. |
| [TC-02 Both add paths and minimum](#tc-02-increase-quantity-from-the-cart-and-event-page) | Passed for ordinary ticket types | Two new blanks from each path, one row and original answers. Minimum one removed both the non-attendee and per-attendee rows in separate checks. IDs and a live higher minimum are unverified. |
| [TC-03 Expiry and removal](#tc-03-extend-expiry-and-remove-the-row) | Passed, visible scope | More time appeared at 2:00, reset to 9:59, and kept three answers. The row was removed and the cart was empty after reload. Group IDs unverified. |
| [TC-04 Successive updates, failure and clear](#tc-04-preserve-saved-state-across-successive-updates-early-failures-and-clear) | Blocked | Visible sequence and stale package recovery observed. The quantity failure and late-response assertions passed locally. Beta network proof is missing. |
| [TC-05 Automatic discount](#tc-05-apply-item-limit-2-to-an-oversized-basket) | Passed for price and cap | Manual code capped at $60 on original Event. Automatic VIP discount capped at $90 for both three and five seats, with matching fees and totals. Seat controls prevented a partial decrease on this fixture. Server reservation counter unverified. |
| [TC-06 Ordinary ticket](#tc-06-change-quantity-for-an-ordinary-ticket) | Passed | Quantity 2 → 1 → 2 and removal at the minimum. No guest cards for this tier. |
| [TC-07 Reserved seats](#tc-07-change-a-reserved-seat-selection) | Passed for seat selection | Prior fixture retained A5 after removal. New Event kept exact seat identities, enforced isolated-seat protection, removed the whole row, and reoffered released seats. |
| [TC-08 Package or linked product](#tc-08-change-a-package-or-linked-product-selection) | Passed, package variation | Two packages and six included items reduced to one and three with seat 1 retained. All package items cleared after removal. Standalone linked product was not run. |
| [TC-09 Box Office defaults and explicit choices](#tc-09-apply-auto-check-in-to-new-box-office-attendees) | Passed, visible scope | Default on/off and both explicit choices held through both add paths. Existing answers remained and new entries were blank. Wire IDs and individual payload values unverified. |
| [TC-10 Box Office purchase](#tc-10-verify-checked-in-state-after-one-box-office-test-sale) | Passed | Sandbox invoice **976667**. Ordinary on and forced tickets scanned automatically. Ordinary off stayed issued with no history. |
| [TC-11 Seated attendee retention](#tc-11-add-seats-to-a-basket-with-saved-attendee-answers) | Failed | Adding two seats copied one original attendee's details over the other two saved attendees and into both new forms. Reproduced with the QA automatic discount active and inactive. [BUG-01](#bug-01-adding-seats-copies-one-attendee-into-every-ticket) |
