# Stats & Info #8535 · Beta · December 31, 2026

## Overview

**Responsive layout passed. Gross revenue differs between views.** [Vancouver · Liang Haiyuan Stand-up Comedy Special](https://beta.showpass.com/manage/events/vancouver-liang-haiyuan-stand-up-comedy-special/stats-info/) ended with seven issued tickets, three checked in, zero holds and 493 available. P1 was the only ticket type. It had a capacity bar. The version without capacity and package figures were unavailable.

## Setup and review

Visible Beta Browser, 1786-Anime, Event 652356, February 22, 2027 at 8 PM PT. Organizer Tester and Web Box Office Tester. Release Engineer and QA Lead approved the linked Event check, both Masters reviewed sales and hold setup, and QA Lead approved v3 sales and v4 temporary hold. User authorized the sales and one temporary hold. [PR](https://github.com/showpass/showpass-frontend/pull/8535) targets develop. [Beta request](https://showpass.slack.com/archives/C0CGNE4T18U/p1798756301712989) names c89352dc. Deployed build unverified.

## TC-01 · Box Office sales

1. Record Stats & Info and Box Office → Sell. Expected matching starting inventory. Both showed zero issued or sold out of 500, zero holds and zero revenue.
2. In Sell select the Vancouver Event, Select seats → 1 ticket. Use Cash, Include in Stats on, no customer contact, both deliveries None. Expected one issued P1 per transaction at CAD 139.00 plus 23.33 fees and taxes. Both completed at CAD 162.33 each, with a displayed cash rounding amount of 162.35. Both carts cleared.
3. Verify Transactions and refresh Stats & Info. Section 1, row 1 Co 8, seats 16 and 10 were sold in that order. Cash invoices 1067843 and 1067850 contributed CAD 143.50 each. After sale one the payment breakdown showed one cash and two credit-card tickets. After sale two it showed two cash and two credit-card tickets, CAD 287.00 per payment type. Combined sales 659.06 less 85.06 service fees gave 574.00 gross. Less 18.00 organizer fees and 26.48 taxes gave 529.52 net.

## TC-02 · Responsive summary

1. Hold one P1 in Box Office using Create hold with the name QA 8535 Vancouver, blank contact fields and complimentary link off. Hold 2118829 matched Section 1, row 1 Co 3, seat 8. Expected and observed one held, 495 available, four issued and unchanged revenue.
2. Open Stats & Info. Toggle Show details and Hide details, resize across the breakpoint in both states and reopen. Each expected metric appeared once within the summary. The separate payout and ticket tables were outside this count.

| Width | Collapsed | Expanded |
| --- | --- | --- |
| 390 and 767 px | Issued 4/500 and checked in 0/4 | Same headlines. Breakdown included one hold, CAD 574.00 gross and CAD 529.52 net. |
| 768 and 1440 px | Counts and both revenues visible. One hold beside Show details. | Revenue stayed in the headline. The hold moved into the breakdown. |

Total scans 0 and standard tickets 4 appeared only in details. Phone breakdown values and CAD codes lined up. Browser transcript captures show the phone breakdown and 768 px collapsed summary.

## TC-03 · P1 dialog

Open P1 in Ticket types and resize. Expected complete figures. At 390, 767, 768 and 1440 px, respective dialog content widths were 390, 767, 672 and 672 px with equal scroll widths. No measured paragraph overflowed. The 390 px Browser capture showed 4 of 500, 0.8%, one hold, 495 available and both complete revenue values. Captures are in the session transcript only.

## Initial postconditions and results

Released only 2118829 through Holds → Release Hold → Confirm. Fresh Holds showed no holds. P1 returned to 496 available and the hold count disappeared from both summary states. Four issued and the revenue figures persisted. Retained both authorized cash sales and restored the viewport. QA Lead accepted TC-01 through TC-03 for the available P1 configuration. No confirmed defects.

## TC-04 · Mixed sales and adjustments, v5

The user requested more sales, check-ins, a refund and a void. Both Masters, Engineering and QA Lead reviewed setup. Starting from four issued and zero checked in, use Web Box Office → Sell with Include in Stats on and no contact or delivery. Expect each new ticket to increase issued inventory and only marked tickets to increase scans. Expect a refund to reduce revenue and a void to leave it unchanged.

| Section 1 action | Issued | Checked in | Gross CAD | Net CAD |
| --- | ---: | ---: | ---: | ---: |
| Complimentary 1067863, row 1 Co 8 seats 8 and 9, both marked checked in | 6 | 2 | 574.00 | 492.98 |
| Cash 1067864, row 1 seat 9, marked checked in | 7 | 3 | 717.50 | 625.36 |
| Cash 1067865 row 1 Copy seat 10 and 1067872 row 1 Co 2 seat 13, both unscanned | 9 | 3 | 1,004.50 | 890.12 |
| Transactions → Refund 1067865 in full, Showpass fees invoiced, cash −162.33, record 1067873 | 8 | 3 | 842.17 | 738.91 |
| Transactions → Void 1067872, zero return, record 1067874 | 7 | 3 | 842.17 | 738.91 |

Reopened Transactions and Sell. Both adjustments persisted and inventory showed seven sold, zero held and 493 available. The three new checked-in tickets remain. Earlier orders were unchanged.

## TC-05 · Populated summary and P1 dialog

After reload, collapse at 768 px and resize to 767 px. Gross and net moved from the headline into expanded details as expected. At 390 and 1440 px each expanded summary showed the figures once, including three scans, seven standard tickets, CAD 9.00 organizer fees, −162.33 refunds and 39.72 tax. P1 dialog content and scroll widths matched at 390 and 768 px (390 and 672 px respectively). No measured paragraph overflowed. Browser viewport restored.

QA Lead accepted the v5 actions and layout. **Gross calculation inconclusive.** P1 header and row showed CAD 805.63. Summary and P1 breakdown showed 842.17. Cash (3) 555.17 plus credit card (2) 287.00 equals 842.17. Including complimentary (2) −36.54 gives 805.63. Both views showed net 738.91. Whether each gross figure should include the complimentary adjustment remains unverified.
