---
title: Holds QA Library
tags:
  - qa/test-cases
---

# Holds QA Library

An employee's existing hold reserves inventory and may be converted by staff or through a controlled purchase link. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Record hold owner, linked basket, event, quantity, price and expiry. Check that conversion issues one paid order, or that release invalidates the old link and frees the correct stock. Use a separate hold for an expiry or denied employee check.

## How a branded hold turns into individual sales

Box Office staff reserve inventory on a parent hold. A sponsored buyer can use its branded link to buy part of that allocation. The child purchase has its own basket, Invoice and tickets. Staff can inspect the link in **Operations → Box Office → Holds**, expand the branded hold and use **Customize hold link** to review its limits. The article identifies a default maximum of one, so read the saved value before choosing a two-ticket example. [Branded sponsorship portals](https://help.showpass.com/hc/en-us/articles/16057146161175) · [Manage holds](https://help.showpass.com/hc/en-us/articles/24013431475991)

| Stage | Worked example and observable result |
| --- | --- |
| Reserve | Start with six ordinary GA tickets, no other sales or baskets, and a three-ticket branded hold. Set the minimum to one and the maximum to two. Record Event, Ticket Type, hold reference, customer and expiry. Only three tickets remain available to ordinary buyers. Creating the hold produces no paid order. |
| Select and pay | In an independent buyer session, open the sponsor link. Buy two at the saved price. Follow the buyer’s child basket to one sale for two tickets. Reopen the parent hold and verify two sold and one still available to the sponsor. Public stock remains three. An abandoned child checkout must not increase the paid count. |
| Release the remainder | Release the outstanding one through the staff hold action on a disposable fixture. Check the link no longer offers that remaining ticket, public stock is four, and both purchased tickets remain valid. Verify the two issued admissions on the buyer’s order and only two paid units in Transactions. |

**Integration proof.** Compare the parent item groups with the child groups and invoice. Stock moving into a pending child basket can change available quantities before payment. The sold count is calculated from paid child baskets. Exercise an over-limit selection separately and check that failed selection creates neither a sale nor extra inventory. In `web-app` at `ee602aa231cb`, see `apps/tickets/services/dynamic_hold/dynamic_hold.py`, `DynamicHoldValidator._retrieve_basket_on_hold`, `_update_inventories` and `update_items_sold_stats`. In `showpass-frontend` at `19ae62e87b5b`, `BrandedHoldLink.web.tsx:62–112` displays the link, expiry-backed hold details and customization action. **Worked example: Not run.**

## Connected features

- [[03 Test Cases/Box Office/Box Office Test Cases]]
- [[03 Test Cases/Basket/Basket QA Library]]
- [[03 Test Cases/Reports/reports-qase-test-cases#SPT-912: Holds Stats]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-1249](https://app.qase.io/case/SPT-1249) · Core - Holds - Checkout - Verify Regular Hold Creation & Complete Purchase for Regular Hold
- [SPT-1247](https://app.qase.io/case/SPT-1247) · Core - Holds - Verify splitting regular holds and blocking invalid split attempts
- [SPT-4824](https://app.qase.io/case/SPT-4824) · Core - Holds - Verify expired or released hold link cannot be purchased
- [SPT-5284](https://app.qase.io/case/SPT-5284) · Core - Inventory - Complete an allocated Box Office hold sale despite public sellout
