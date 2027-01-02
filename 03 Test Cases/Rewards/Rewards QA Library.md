# Rewards QA Library

Use the Organizer's existing program, earning rules and reward offers to predict what a named Customer will earn or redeem. Carry the original referral, basket and order into the points history check. Treat a paid order and a points redemption as different records and verify the points ledger against the action that changed it. [[03 Test Cases/Test Cases by Feature|Test library]]

| Journey | Proof target | Saved Qase |
| --- | --- | --- |
| Rule → referral → paid order | The named program awards the right points once and the attributed user owns them. Discount and credit amounts follow the saved rule. | [SPT-5271](https://app.qase.io/case/SPT-5271) · [SPT-5273](https://app.qase.io/case/SPT-5273) |
| Waitlist purchase → points history | The completed attributed order earns points for the intended referrer. Use the existing waitlist request and its resulting order. | [SPT-5281](https://app.qase.io/case/SPT-5281) · [[03 Test Cases/Waitlists/Waitlists QA Library|Waitlists]] |
| Points → ticket or Product | The intended offer spends the correct points, affects only its stock and issues the exact item. Follow the resulting ticket into Check In when that is in scope. | [SPT-6006](https://app.qase.io/case/SPT-6006) · [SPT-6011](https://app.qase.io/case/SPT-6011) · [[03 Test Cases/Check In/check-in-qase-test-cases|Check In]] |
| Adjustment → point reversal | Match the original attributed order and selected adjustment to the points activity. | [SPT-5279](https://app.qase.io/case/SPT-5279) · [[03 Test Cases/Refunds and Protection/SPW-19666-customer-self-refunds-test-cases|Refund cases]] |

Backend ledger and redemption code lives under `apps/venues/models/rewards` and `apps/venues/services/rewards`. Frontend configuration starts under Dashboard `features/rewards`. These links identify saved definitions and source.

## From a referral sale to a refund in points history

The Organizer’s program defines who earns points and at what rate. A member’s referral link attributes an eligible paid basket to that member. The order belongs to the buyer, while the reward grant links the sale to the referrer’s program membership. A buyer can also earn their own purchase award when a separate rule permits it. [Rewards and referral FAQ](https://help.showpass.com/hc/en-us/articles/45515698722583-Rewards-Referral-Program-FAQ)

**Example.** Use an active, unexpired referral program with a proportional award of one point per dollar, zero fixed points, and no other earning rules. Member A refers Buyer B. B buys two eligible $20 admission tickets, with a $5 discount on each, in one order. Record the tracking link reference, B’s invoice and A’s opening balance. Assume no previous points, redemptions or expiry in this example.

| Stage | Integration proof | Buyer and member proof |
| --- | --- | --- |
| Referral purchase | The award records B’s original invoice and adds 30 points to A’s balance. Processing the same paid purchase again must leave one grant. | B reopens the two-ticket order. A opens the program in account **Rewards** and checks **Balance** and **Rewards history**. A sees the 30-point earn and B receives no referral award for A’s link. |
| One ticket refunded | Match the completed refund line to its original $15 discounted subtotal. The award retained on the remaining subtotal is 15 points. The reversal belongs to A’s original grant. | After the refund is processed, A reopens the same program. Starting from zero, A now has 15 points. B keeps the unaffected ticket. A separate cash-refund amount can include fees or taxes determined by the refund type. |
| Self-referral or redemption | A purchasing through A’s own link cannot generate a referral grant. The purchase-distribution service skips a points-redemption basket. Exercise these on separate fixtures. | Confirm the appropriate purchase or redemption in the member’s account and compare history for that action. Existing points, a separate member purchase award or a successful checkout can otherwise mask a missing or extra referral grant. |

**Local evidence, not run.** At `web-app` `ee602aa231cb`, `apps/venues/services/rewards/distribution/purchase.py` (`distribute_rewards`, `_distribute_referral_rewards`) requires a paid, invoiced basket and resolves the membership by referral link and Venue. `distribution/incentives/points.py` uses the discounted item subtotal. `refunds/points.py` reconciles retained points and existing reversals. At `showpass-frontend` `19ae62e87b5b`, `AccountRewardProgramDetailPage.web.tsx` displays the program’s balance and history.
