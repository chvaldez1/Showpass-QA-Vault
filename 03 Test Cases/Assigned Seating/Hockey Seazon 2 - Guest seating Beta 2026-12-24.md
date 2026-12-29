# Hockey Seazon 2 · Guest seat selection · December 24, 2026

## Overview

**One guest order succeeded. Three issues reproduced.** I bought eight tickets for **$509.95 CAD** with a Stripe test Visa and matched every issued seat to Review. A guest could not build a group at the $25 rate. On short screens, the side panel or cart could hide the selected seats. Both carts reached the direct card form at **43 viewport sizes**. I submitted one purchase.

**Order ID as displayed** — `61-5c08-4df2-9709-807af6683090`. Order retained on Beta. No wallet payment, second purchase or refund. The guest checkout was empty after cleanup.

See [findings](#confirmed-bugs) and [results](#results).

## Confirmed bugs

| Local draft | Guest impact |
| --- | --- |
| [BUG-01](#bug-01) | The guest cannot build the required four seats at the group price. |
| [BUG-02](#bug-02) | A guest cannot see the selected seat details or removal controls in the landscape side panel. |
| [BUG-03](#bug-03) | In the short phone cart, express checkout leaves no height for the seat list. |

## Test index

[TC-01 Minimum](#tc-01) · [TC-02 Gaps](#tc-02) · [TC-03 Tables](#tc-03) · [TC-04 Layout](#tc-04) · [TC-05 Payment](#tc-05) · [TC-06 Release](#tc-06) · [TC-07 Add and remove](#tc-07) · [TC-08 Purchase and issuance](#tc-08)

## Setup and prerequisites

- **Deep QA** · Visible Codex Browser on [Beta Hockey Seazon 2](https://beta.showpass.com/hockey-seazon-2/) · 1859-qa-cad · signed-out guest. The first listing offered December 30 and 31, 2026 and January 1, 2027. The target was [Wednesday, December 30 at 7 PM PT](https://beta.showpass.com/hockey-seazon-2-26-12-22-21-7719/seating/), Giants Stadium map. Times in this report are UTC.
- The user confirmed **No isolated seats** enabled, **End Zone Group of Four** minimum 4, and a code for **Comp - Password**. The legend listed these alongside End Zone, Centre Ice, Warm-Up Access, VIP and BOX. The initial map showed $0.00, no selected seats and disabled Checkout. Log In and Create Account appeared in the header.
- **Guest Plan 3** — Both source reviewers supported the guest checks. The Release Engineer reviewed the expanded plan and the QA Lead approved it before execution. Stay in the guest session, compare visible seat identities, amounts and controls, stop before submitting payment and remove only test holds. Check the Payment controls across every measured size. No Organizer or Admin access.
- **Guest Plan 4** — The user then authorized completing the Beta purchase via a Stripe test card, declined wallets and approved proceeding without optional protection. Both source reviewers supported the change. The Release Engineer conditioned the purchase on the eight matching seats, total and verified test mode. The QA Lead approved this revision before submission.
- Resized browser with pointer input. The browser rendered screenshots inline in the run conversation but supplied no local image paths. Times, counts and geometry below identify each observation. Beta build and backend enforcement switches unknown.

<a id="tc-01"></a>

## TC-01 · Building a minimum-four selection

1. At 1440 × 900, open **Buy Tickets**, choose December 30, open the legend and inspect the orange/green End Zone seats at the right of the rink. **Expected** — Verify the rule before selecting. **Actual** — The legend required 4 and the seat dialog displayed $25.00 base plus $10.41 fees per ticket. The ordinary price was $29.00 plus $10.91 fees.
2. Choose **End Zone Group of Four → Select** on RS K, row RSK, seat 1 and then try neighboring seats 3, 4, 5, 6 and 7 individually. Wait for the result of each choice. **Expected** — Hold the choices locally below four, prevent partial checkout and allow a fourth selection. **Actual** — Each attempt returned to zero selected, $0.00 and disabled Checkout with “End Zone Group of Four requires a minimum of 4 per purchase” (18:56–18:57). The first attempt at 5 was interrupted while the preceding action settled. Repeating 5, 6 and 7 after each warning gave the same result.
3. Choose seat 2 and give required seat 1 the same group price. **Expected** — No checkout with just two. **Actual** — Continue returned the same error and retained neither seat (18:57:52). Choosing Group of Four for seat 4 while regular seat 3 was held also returned the error, preserving regular seat 3 at $45.33.
4. Use the same places at the regular price. **Expected** — The regular price allows individual selections. **Actual** — RSK 3–6 totaled $181.32 and 3–7 totaled $226.65 at 18:59:41–43. Four and five **group-priced** seats never accumulated. Their acceptance remains blocked. The five attempts happened separately.

5. On a fresh 390 × 844 phone layout, choose section K row 1 seat 1, then seat 2 (19:21:42–51). On a fresh 768 × 1024 tablet, repeat on section K row 12 seats 7–11 (19:22:21–40). **Expected** — Count the earlier selections until the minimum is reached. **Actual** — The phone showed the minimum error, then asked me to include seat 1 again when I picked seat 2. The tablet showed the same error at each step with a $0.00 total and Checkout disabled.

<a id="bug-01"></a>

### BUG-01 · Group price

**Draft only — no Jira issue has been created.**

**Title** — fix (assigned seating) | Guests cannot build an End Zone Group of Four selection

**GIVEN** I opened Hockey Seazon 2 on Beta as a guest for December 30, 7 PM PT. End Zone and End Zone Group of Four were available on the same seats. The group minimum was four.

**WHEN** I went to **Buy Tickets → December 30**, zoomed in on the right end of the rink and chose **End Zone Group of Four** on consecutive seats. I used section K, row 12, seats 7–11 on tablet and RS K, row RSK, seats 3–7 on desktop. Use available places in K row 12 for a retest because the regular-price test order now owns three RSK seats.

**THEN** I got the minimum-four error after each choice and my selection returned to zero. I could select all five at the regular price. I should be able to build a group of at least four before checkout.

<a id="tc-02"></a>

## TC-02 · Isolated seats

1. Select RSK 2 with 1 free at the row end. **Expected and actual** — The prompt required 1, blocked Continue until I assigned a price and left the cart empty on Cancel.
2. Hold regular RSK 3 and select 5. **Expected and actual** — The prompt required 4. Cancel preserved just 3 at $45.33. I tried again, chose regular End Zone for 4, and Continue produced seats 3, 4, 5 for $135.99 at 18:58:57.
3. Remove 4 plus 3, then select 3 with 5 still held. **Expected and actual** — The reverse order still required 4. Accepting it restored the original three seats and $135.99. I used the regular type to isolate the gap check from the minimum error.

4. After the paid order, select one of the two free seats between sold RSK 4 and 7. **Expected and actual** — 5 required 6 and 6 required 5. A mixed group-price correction failed without leaving a paid seat behind. Two regular seats totaled $90.66. Removing either required the other, Cancel kept both and Continue released both (19:17:06–47).

<a id="tc-03"></a>

## TC-03 · Tables and the VIP limit

1. At 1440 × 900 select **ES TBL6 seat 3** with regular RSK 3, 4, 7 already selected. **Expected and actual** — The prompt named seats 1, 2 and 4. Cancel kept 3 tickets at $135.99. Continue added all four once, for 7 tickets at $509.95. Removing by map or sidebar named only the other seats of TBL6. Cancel kept 7. Confirming removed just the table and restored $135.99 (19:06:33–56). I later re-added all four for the paid order.
2. With an empty cart at 768 × 1024, choose TBL5 seat 1 and accept the full table. Try TBL7 seat 4, then TBL4 seat 1. **Expected** — Respect each table’s own rules and preserve existing selections on a failed addition. **Actual** — TBL5 gave 4 tickets at $373.96. TBL7 allowed one individual seat, bringing the total to $467.45. TBL4 required its whole group and correctly rejected a ninth VIP ticket with “VIP limited to 8 per purchase”. All five original tickets remained. Removing TBL7 seat 4 and accepting TBL4 again gave TBL4 and TBL5 seats 1–4, 8 tickets at $747.92 (19:23:00–44).
3. At 390 × 844 use **View cart → View all 8 seats**, then remove TBL5 seat 2. **Expected and actual** — Cancel preserved eight. Continue removed exactly TBL5 seats 1–4 and retained TBL4 seats 1–4 for $373.96. I reopened on tablet and confirmed the same four in Review. A single-seat removal there offered whole-event removal or a link back to seating. Close preserved all four. The [tablet checkout](#tc-05) reached the card form.

<a id="tc-04"></a>

## TC-04 · Seat map and cart at 43 sizes

1. Hold regular seats RSK 3, 4 and 7, then resize. **Expected** — Keep the selection, display the correct count and provide reachable details, removal controls and Checkout. **Actual** — All 43 layouts kept the count at three and had no page-width overflow. The $135.99 total and the same seat identities appeared in the desktop panel or in the phone cart data. I confirmed them in Review after changing sizes. Readable seat controls failed at the short heights below. The map itself retained a nonzero canvas size, which does not prove every seat was visible or easy to select.
2. At 844 × 390 scroll the page, collapse the cost breakdown and reload with the same hold (19:00–19:02). **Expected** — Scroll through the seats to review or remove one. **Actual** — The list under “3 items selected” had zero height. Scrolling reached Checkout. **Show less** did not reveal the seat rows. A fresh load reproduced it. At 768 × 1024 the seat list was 472 px tall.
3. At 667 × 375 choose **View cart**, then let express checkout load. **Expected** — Scroll the cart to see and change the seats. **Actual** — The 105 px visible list shrank to zero when the payment choices loaded. Scrolling did not reveal the tickets. At 568 × 320 the list also reached zero, and at 767 × 390 only 8 px remained. A fresh opening at 667 × 375 reproduced the collapse (19:01–19:02). The 390 × 844 comparison had 462 px.

### Size coverage

All measurements are CSS pixels. The same 43 pairs were exercised on the three-seat map, the eight-ticket card form and the table-only card form. “List” below describes the visible space for selected tickets.

| Viewports | Observed map or cart result |
| --- | --- |
| 320×568, 360×640, 360×800, 375×667, 390×844, 412×915, 414×896, 430×932, 575×800, 576×800, 767×1024 | Phone layout with View cart. The cart showed the three seats and $135.99. |
| 568×320, 667×375, 767×390 | Cart list at 0, 0 and 8 px respectively after express checkout loaded. |
| 768×390, 812×375, 844×390, 896×414, 932×430 | Desktop-style side panel. Seat list at 0 px with fees expanded. |
| 768×444, 768×445, 768×552, 768×553 | Expanded list heights 0, 0, 0, 1 px. With fees collapsed the list changed from 0 to 1 px at heights 444 and 445. |
| 768×1024, 800×600, 820×1180, 1023×768, 1024×600, 1024×768, 1024×1366 | Count and total retained. Only 48 px for the expanded list at both 600 px heights. |
| 1199×900, 1200×900, 1280×720, 1280×800, 1366×768, 1440×900, 1536×864, 1600×900, 1720×1050, 1880×1050, 1920×1080, 2560×1440, 3440×1440 | Count, seat labels and total retained. No horizontal page overflow. |

<a id="bug-02"></a>

### BUG-02 · Selected seat panel

**Draft only — no Jira issue has been created.**

**Title** — fix (assigned seating) | Selected seats and remove controls disappear on short landscape screens

**GIVEN** I opened Hockey Seazon 2 on Beta as a guest, chose December 30 and held three regular End Zone seats.

**WHEN** I resized to 844 × 390, scrolled down and clicked **Show less**. I also reloaded at that size with the reservation active.

**THEN** I saw the count, total and Checkout, but the seat list had zero height. I could not see or remove a ticket from the side panel. I should be able to scroll through the selected seats and use their removal controls in landscape.

<a id="bug-03"></a>

### BUG-03 · Phone cart

**Draft only — no Jira issue has been created.**

**Title** — fix (cart) | Express checkout hides the cart items on short phone screens

**GIVEN** I had three regular End Zone seats for December 30 in my guest cart on Beta Hockey Seazon 2.

**WHEN** I opened **View cart** at 667 × 375, let the express checkout options appear and tried scrolling the ticket list.

**THEN** The ticket list shrank from 105 px to zero. I could still see the total and Checkout but could no longer review or remove any seats there. I should be able to scroll through the cart items after payment options load.

<a id="tc-05"></a>

## TC-05 · Guest checkout and payment layouts

1. Choose regular Checkout and **Continue as guest**, enter synthetic contact details, confirm the address and skip optional products. Check Review and skip the optional team question. **Expected and actual** — Review listed RSK 3, 4, 7 at $135.99. The payment page required a refund choice. The summary and both choices fit at all 43 sizes (19:03–19:05). I went back to Review without making a purchase on this first pass. The user later approved proceeding to a test purchase.
2. Reopen with the mixed cart at 390 × 844. Review all eight using **View all 4 seats**. Decline protection, leave both subscriptions unchecked and select **Credit card**. **Expected and actual** — The form offered the card number, expiry and CVC inputs. I measured all 43 sizes from 19:13:18–23. All three Stripe test fields, Credit card and Complete transaction fit horizontally. The $509.95 CAD total held in 43/43. Quantity eight appeared on the 29 wider views. The 14 phone layouts used the compact summary, so I checked the individual seats in Review. [Order verification](#tc-08) followed at 1440 × 900.
3. Start fresh at 820 × 1180 with only TBL4. **Expected and actual** — All four VIP seats appeared in Review and the direct card form showed $373.96. I switched through the same 43 viewports at 19:25:55. Three Stripe test fields fit with no page overflow and $373.96 persisted in 43/43. I entered no payment details on this pass. I returned to Review and released the hold.

These were two live card forms resized 43 ways each. No wallet button was used. A full card entry and submission ran once. Visibility checks do not establish keyboard, touch or screen-reader usability in every layout.

<a id="tc-06"></a>

## TC-06 · Cart release and sold seats

1. After the completed purchase, open checkout again and revisit the same occurrence. **Expected and actual** — “Your cart is empty” at 19:16:25. RSK 3, 4 and 7, P/10/7 and all four seats around TBL6 were grey. Clicking each opened no picker and Checkout stayed disabled. Adjacent seats still offered prices.
2. Remove the subsequent temporary pairs and mixed test items. **Expected and actual** — Fresh checkout showed empty at 19:17:47, 19:18:30 and 19:20:41. The one-item Warm-Up state switched to the phone layout during verification, so I verified it in **View cart** before removal.
3. For the last table-only pass, choose **Review → Remove**. **Expected and actual** — The prompt named four VIP tickets. Close kept all four. Confirming Remove emptied the cart and reload showed it was still empty at 19:26:24. Reopening the map showed $0.00 with no selection. TBL4 and TBL5 each offered seats 1–4, TBL7 offered seat 4 and TBL6 stayed grey. TBL4 prompted for the whole group again and I cancelled. RSK 5–6, P/10/8–9, F/5/9 and BOX were offered again by 19:27:07.

<a id="tc-07"></a>

## TC-07 · Add, remove and re-add

| Action and expected result | Actual guest result on December 30 |
| --- | --- |
| Remove the middle of RSK 3–5. Either adjacent choice should prevent an isolated seat. | The sidebar and map offered 3 or 5 with 4. Cancel retained three. Removing 4 and 3 left 5 at $45.33. Re-adding 3 prompted for 4 and restored $135.99. |
| Expand **View all 5 seats** in the phone cart, remove 5 and choose the non-default neighbor 6. | RSK 3, 4 and 7 remained. The total fell from $226.65 to $135.99. |
| In Review try to remove 7 without disturbing 3 and 4. | Review offered whole-event removal or a return to the map. The link restored all three. Removing 7 on the map left $90.66. Adding it back restored $135.99. The first re-add click left the picker open. I checked the cart before completing that selection. |
| Select P/10/7 and inspect **Comp - Password**. Unlock with the supplied test code. A free ticket should increase only the count. | Submit was disabled while blank. After unlock I could select Comp instead of Centre Ice. The three paid tickets stayed at $135.99 with four tickets in the cart. The same guest session also offered the unlocked choice on P/10/9. |
| After purchase, request paid P/10/9 beside sold P/10/7. Include P/10/8 at the unlocked price, then remove paid 9. | The pair totaled $65.59. Only the free ticket remained at $0 with Checkout available. I removed it without ordering. |
| Use the green FD area’s BOX controls. Increment twice, decrement twice and cancel. Add two again and combine with Warm-Up Access F/5/9. | BOX alone cost $143.90 for two. With Warm-Up the total was $225.97. Reducing BOX to one showed $154.02, then zero left only F/5/9 at $82.07. I removed it from the phone cart. |
| Compare an initially empty BOX picker with a return to zero. | At initial zero Continue was disabled. After +1 then −1, Continue stayed enabled and showed a modification notice when used. The cart remained empty. This is a feedback inconsistency with no demonstrated purchase impact. |

<a id="tc-08"></a>

## TC-08 · One completed guest purchase

1. Match all three ticket categories to the expanded Review (19:12:04). Decline $50.99 protection and both marketing subscriptions. Choose direct credit card and verify the active number, expiry and CVC frames use Stripe test mode. **Expected and actual** — The three fields were test-mode fields. No wallet, saved card or optional item was used. I used the authorized synthetic Visa and Showpass Calgary QA billing details.
2. Reconcile **$355.00** base + **$95.29** fees ($24.65 ticket + $70.64 service) + **$59.66** tax ($26.57 HST + $18.97 GST + $14.12 VAT) = **$509.95 CAD**. **Expected and actual** — Credit card was expanded, the protection decline was selected and the total matched. I clicked **Complete transaction** once at 19:14:36. I waited through processing and saw **Order confirmed** and **Total paid $509.95 CAD** at 19:14:54.
3. Open **View order** while still signed out. Use the next-ticket control for each category. **Expected and actual** — By 19:16:09, eight electronic tickets matched all eight distinct places in Review.

| Category | Section | Row | Seats issued | Base |
| --- | --- | --- | --- | --- |
| End Zone | RS K | RSK | 3, 4, 7 | 3 × $29 |
| Comp - Password | P | 10 | 7 | 1 × $0 |
| VIP | ES | TBL6 | 1, 2, 3, 4 | 4 × $67 |

## Postconditions and cleanup

I retained one paid Beta test order and left **View order** open in Browser. The original tab is back on the event listing. I reset the temporary viewport and closed the temporary map tab. No temporary reservations remain in the guest cart. No Jira issue was published. No private guest link, ticket code, access code or card details are stored here.

## References and limits

- The guest run covered the current December 30 map and all seven displayed ticket types. It sampled combinations, order reversals, screen ranges and boundaries. It did not exhaust every seat subset, device or dimension. No Best Available chooser appeared on the tested route. Other dates, the embedded widget, physical-device gestures, email delivery, scans, refunds and duplicate-charge checks against backend records were outside this run.
- The earlier [[03 Test Cases/Assigned Seating/C3 Hockey Seazon - Beta 2026-12-19|Hockey Seazon 1 check]] identified short landscape as a risk. The two new layout drafts concern the public seat panel and phone cart on Hockey Seazon 2. No claim of a shared cause.
- Backend `web-app` at `f21e41635d` · `apps/tickets/api/serializers/general.py` lines 2975–2995 and 4213–4239 cover minimums and full-table sets. The latter check is switch-dependent. The live evidence establishes UI behavior only.
- Frontend `showpass-frontend` at `6fd4ca1327` · `packages/core/src/shared/hooks/seating/useAssignedSeatingHelpers/useAssignedSeatingHelpers.tsx` lines 468–511 and 797–895 describe pending minimum selections and gap checks. `packages/next-app/components/organisms/seating/PublicAssignedSeating.tsx` selects the larger layout from 768 px. The live minimum issue's cause remains unconfirmed.

**Scope decision** — The tested guest flow failed the group-price and short-screen checks. The QA Lead approved the observed results. The deployed build remains unverified. I made no release decision.

## Results

| Check and step | Status | Bug | What happened |
| --- | --- | --- | --- |
| [TC-01 · 1–5](#tc-01) | Failed | [BUG-01](#bug-01) | Could not build four. Exact four and five at the group rate remain blocked. |
| [TC-02 · 1–4](#tc-02) | Passed | — | Edges, gaps and sold boundaries required correction or blocked an invalid group. |
| [TC-03 · 1–3](#tc-03) | Passed | — | Required tables stayed intact. Eight VIP accepted, nine rejected. |
| [TC-04 · 1–3](#tc-04) | Failed | [BUG-02](#bug-02), [BUG-03](#bug-03) | Short screens hid the list in two different places. |
| [TC-05 · 1–3](#tc-05) | Passed | — | Direct card fields fit horizontally at 43 sizes and both totals stayed correct. |
| [TC-06 · 1–3](#tc-06) | Passed | — | Sold seats stayed unavailable and temporary holds were cleared. |
| [TC-07 · Add and remove](#tc-07) | Passed with observation | — | Counts and totals matched. Returning BOX to zero could show a redundant success notice. |
| [TC-08 · 1–3](#tc-08) | Passed | — | One confirmed Stripe test order and eight verified tickets. |
