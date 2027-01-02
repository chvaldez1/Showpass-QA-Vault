# Ticket transfers and Group Sales

## A paid ticket moves to a new holder

Customer A buys two ordinary, transferable, one-use GA tickets at $40 each for the same Event. Use an isolated Showpass-settled card sale with no tax, fees, discounts, shipping, protection, prior scan or adjustment. A keeps ticket 1 and sends ticket 2 to Customer B. The business outcome is still two sold admissions and $80 collected. Exactly one of those admissions changes hands.

| Stage | Original order and tickets | Recipient and Organizer evidence |
| --- | --- | --- |
| Sale | Record A’s transaction reference, paid invoice line, Event, Ticket Type and the two issued ticket IDs. Both tickets belong to A. | Record the original $80 payment, expected Organizer proceeds and sellable stock after the sale. Use B’s account to establish that B owns neither ticket. |
| Invitation pending | The selected ticket has a pending transfer. Its original issued record stays traceable on A’s sale. The unselected sibling remains A’s usable ticket. | The pending selected ticket cannot be scanned. An invitation alone gives B no admission. On a separate fixture, cancel while pending and confirm that the claim link cannot complete and A can use the selected ticket again. |
| Claim completed | A’s original invoice remains traceable. The originally selected ticket is marked transferred. A retains ticket 1. | B receives a new transfer order and a **new issued ticket ID** referencing ticket 2. Match its Event and Ticket Type, current holder B, original owner A and source ticket. The transaction adds no sellable inventory. |
| Door and Finance | Staff must refuse the sender’s **original selected ticket**. Check ticket 1 separately for A. | B’s received ticket admits once at the configured door, a duplicate is refused, and ticket 1’s history is unaffected by B’s scan. The Showpass-settled $80 sale contributes once when eligible. The transfer adds $0 in buyer payment, refund and Organizer proceeds in this fixture. |

**Integration checks.** Bind the completed transfer’s receiver, basket and invoice to B. The transfer invoice’s `sale_invoice_id` leads to A’s invoice. Its line’s `sale_invoice_item_id` leads to the original financial line, while B’s `TicketItem.transferred_from_id` leads to the individual source ticket. For this one-item claim the transfer line records `quantity = 0` sold and `transfer_quantity = 1`. Re-read all three issued IDs after the claim job finishes, including A’s untouched sibling. Replaying an already completed claim must produce no second recipient order, ticket, admission or payment. With a fresh pending transfer, an ordinary recipient email mismatch must leave the intended recipient able to complete the claim.

**End-to-end checks.** Starting at the signed-in buyer homepage, open **Orders → Order options → Transfer to a friend** on the original transaction. Send just ticket 2. Open the invitation as B, sign in with the invited address, complete required answers or consent, and accept. Reopen **Orders** in each account and match the two transaction references and retained/received tickets. Staff use **Operations → Check-in** with the correct Event and Ticket Type for the door checks. Finance finds the sale and transfer in **Operations → Transactions**, then uses **Finance → Payouts → View Detail** and the **Settlement Report** for the eligible period to verify the contribution. A transfer row can carry the root sale’s payment-method classification and payout-date metadata. Check signed amounts and sale lineage before attributing revenue. If a payout has yet to be generated, stop the proof at the transaction amounts. [Send a transfer](https://help.showpass.com/hc/en-us/articles/360023831873) · [Accept a transfer](https://help.showpass.com/hc/en-us/articles/360023663894) · [Cancel or return a transfer](https://help.showpass.com/hc/en-us/articles/16818017606551)

**Group Sales variation.** Use the distributor’s existing allocation and record its available quantity. A group sale can have a different recipient email policy under the group-sale switch. For a claimed allocation, the distributor opens **Distribution Portal → History → Return Tickets** and confirms **Return Transfer**. Check the returned state, quantity restored to the distributor’s allocation, and former recipient’s loss of access. Distinguish a return of a claimed distribution from canceling an outstanding invite or refunding the original paid order. [Return a claimed group transfer](https://help.showpass.com/hc/en-us/articles/13009213790103)

**Source and status.** In `web-app` at `ee602aa231cb`, `apps/tickets/services/transfers/transfer_service.py` creates the transfer financial line and recipient copy, marks the old ticket and locks the claim against duplicate completion. `claim_ticket_transfer.py` validates the recipient, `cancel_ticket_transfer.py` handles pending cancellation, and `apps/tickets/services/scan/services/ticket_retrieval.py` rejects a pending transfer at intake. `apps/financials/constants/settlements.py` includes transfer among the types affected by payout dates. This fixture and its payout reconciliation are **Not run**.

## Additional transfer scenarios

**Critical**

```
Given Customer A sends transferable tickets to existing Customer B
When Customer B opens /checkout/transfers/[transaction_id] while logged in and accepts the transfer
Then the selected tickets move to Customer B, Customer B can view/use them in My Orders, and Customer A can no longer use them
```

```
Given Customer A sends transferable tickets to a recipient email with no Showpass account
When the recipient opens /checkout/transfers/[transaction_id], creates an account, and accepts the transfer
Then the selected tickets are assigned to the new account and visible in My Orders
```

```
Given a group sale distributor sends group sale items to a recipient
When the recipient opens the transfer acceptance flow and accepts the distributed items
Then the items move to the recipient, group sale history shows the accepted transfer, and customer group context is preserved
```

**Major**

```
Given Customer A sends tickets to Customer B while Customer B is logged out
When Customer B opens /checkout/transfers/[transaction_id], logs in, and accepts the transfer
Then the transfer context is preserved and the tickets are assigned to Customer B
```

```
Given Customer A sends only some tickets from an order to Customer B
When Customer B accepts the transfer
Then only the selected tickets move to Customer B and the remaining tickets stay with Customer A
```

```
Given Customer A sends a transfer to Customer B
When Customer B opens the transfer after Customer A cancelled it
Then Customer B cannot accept it and the tickets remain with Customer A
```

```
Given Customer A sends a transfer to Customer B
When Customer B opens a transfer that is already accepted, expired, or invalid
Then the transfer cannot be accepted again and no ticket ownership changes
```

**Medium**

```
Given Customer A sends a transfer to Customer B
When a different logged-in customer opens /checkout/transfers/[transaction_id] and attempts to accept it
Then the transfer is not assigned to the wrong account or the system requires the intended recipient flow
```

```
Given Customer A sends tickets that require delivery or attendee details
When Customer B accepts the transfer
Then any required recipient details are collected and saved before the transfer completes
```

```
Given transferred tickets include wallet/barcode-enabled items
When Customer B accepts the transfer
Then Customer B receives valid ticket access and Customer A’s transferred ticket access is no longer valid
```

**Low**

```
Given Customer A sends a transfer to Customer B
When Customer B accepts the transfer
Then confirmation messaging and transfer email state show the transfer as accepted
```

```
Given a group sale transfer recipient accepts distributed items
When the distributor reviews transfer history
Then accepted status, recipient email, item quantities, and accepted timestamp are shown correctly
```