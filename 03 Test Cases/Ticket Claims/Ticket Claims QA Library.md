---
title: Ticket Claims QA Library
tags:
  - qa/test-cases
---

# Ticket Claims QA Library

A guest order claim and a Group Sales distribution claim both hand a preexisting record to the intended recipient, through different entry points. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Use a controlled pending claim and a separate matching account. Verify that sign-in returns to the same claim, that the recipient sees the correct issued items, and that the existing purchase is counted once.

## What connecting a guest purchase actually changes

A guest has already paid before they connect the order. The receipt identifies an existing transaction and the tickets already issued from its basket. The connection email lets the person attach that purchase to the account using the purchase email. A ticket transfer has a different starting point: a current holder selects items and invites a recipient. Keep the original buyer, basket and order together when designing a guest-claim check. [Connect a guest or Box Office purchase](https://help.showpass.com/hc/en-us/articles/4409371837207-Ticket-buyer-guide-How-to-connect-guest-checkout-or-box-office-tickets-to-your-Showpass-account)

**Example.** A guest buys two GA tickets using the controlled address for Customer A. Record the transaction reference and both ticket identities before opening the email. Use Customer B, with a different address, as the comparison account.

| Handoff | Integration proof | End-to-end proof |
| --- | --- | --- |
| Guest purchase → signed-in account | For this paid fixture, the claim associates the existing basket, Invoice, purchased groups and issued tickets with A. Compare the same record IDs, quantities and amount before and after. | Open **Connect Purchase** from the guest’s confirmation email, sign in as A and confirm. Reopen **Orders** and find the original transaction with both tickets. In Organizer **Transactions**, the original sale still appears once. |
| Mismatched email → correction | On a separate unclaimed order, try B first. The mismatch must leave ownership available for A to claim. | B sees the email mismatch and cannot find that purchase in Orders. Open the original invitation in A’s session and complete the connection. Verify B’s own unrelated orders still belong to B. |

When the guest bought a Membership or received a voucher credit, carry its ID into the claim too. Finding the receipt in Orders alone can miss an entitlement still assigned to the guest. In `web-app` at `ee602aa231cb`, `UserBasedTicketBasketViewSet.claim` requires authentication. `TicketBasket.claim` and `_claim_once` check the purchase email and update the existing records. The saved case references below are starting points for this journey. These examples were not run.

## Connected features

- [[03 Test Cases/Customer Accounts/Customer Accounts QA Library]]
- [[03 Test Cases/Group Sales and Transfers/Transfer Group Sales]]
- [[03 Test Cases/Orders/customer-email-language-test-cases]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-1309](https://app.qase.io/case/SPT-1309) · Core - Group Sales - Claim distributed items after recipient authentication
- [SPT-2558](https://app.qase.io/case/SPT-2558) · Core - Authentication - Orders - Verify error when claiming guest purchase with different email
- [SPT-2946](https://app.qase.io/case/SPT-2946) · Core - Checkout - Guest checkout - Claim or connect purchased basket to account
- [SPT-4966](https://app.qase.io/case/SPT-4966) · Core - Authentication - Orders - Verify claim links preserve login and claim context
