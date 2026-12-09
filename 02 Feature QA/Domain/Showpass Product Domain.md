---
title: Showpass Product Domain
aliases:
  - Showpass product model
tags:
  - qa/domain-index
---

# Showpass Product Domain

Start with the record that already exists and the actor who controls it. An Organizer configures an Event, Ticket Type or other offering. A buyer selects inventory into a basket, can change selections before payment, and may receive an order with issued items. A later Customer or Venue Employee action can change ownership, access, availability or money. Carry the exact original record and the new record or changed state through the handoff.

Use the keyword table to open the smallest relevant set of notes. The City adapter reads the same table and supplies each matching **QA checks** excerpt. Read the full note when the check relies on a specific configuration, interaction or exception. An unmatched subject starts at the source map and feature inventory. A match is a research lead.

## Retrieval

| Domain note | Search terms |
| --- | --- |
| [[02 Feature QA/Domain/Tickets and Inventory]] | event, ticket, ticket type, assigned seat, seating, seats, GA, general admission, capacity, stock, inventory, waitlist, sold out |
| [[02 Feature QA/Domain/Questions and Purchaser Information]] | question, order form, guest info, attendee information, per-ticket, purchaser info, required answer, responses |
| [[02 Feature QA/Domain/Pricing and Promotions]] | price, pricing, discount, promo, promotion, fee, tax, BOGO, eligibility, credit code |
| [[02 Feature QA/Domain/Checkout and Payments]] | basket, cart, checkout, buy, purchase, charge, payment, processor, terminal, invoice, widget checkout |
| [[02 Feature QA/Domain/Offerings and Memberships]] | offering, package, bundle, product, add-on, membership, member benefit, season pass, renewal, variant |
| [[02 Feature QA/Domain/Orders and Ticket Lifecycle]] | my orders, issued ticket, refund, void, exchange, transfer, fulfillment, delivery, check-in, admission, scan, wallet pass |
| [[02 Feature QA/Domain/Actors Channels and Controls]] | organizer, organization, venue employee, staff, permission, role, flag, signed-out, guest checkout, box office, point of sale, kiosk |
| [[02 Feature QA/Domain/Discovery Embeds and Guestlist]] | discovery, search, listing, website, embed, widget, guestlist, reservation |
| [[02 Feature QA/Domain/Reporting and Connected Services]] | report, export, earnings, payout, settlement, email, integration, analytics, webhook, reporting |

## Choose valuable combinations

| Interaction | Evidence status and proof |
| --- | --- |
| A seated line and a GA line, with distinct required questions and a discount | **Conditional.** Establish the assigned Ticket Type, sale ranges, question scope and discount eligibility for each item. Source test assertions cover a seated partial discount split and a separate per-guest partial discount split. Full mixed checkout needs its own proof of eligible line amounts, seat/answer association and, when purchase is authorized, issued items. [[02 Feature QA/Domain/Pricing and Promotions]] · [[02 Feature QA/Domain/Questions and Purchaser Information]] |
| Package and separately selected items | **Conditional.** Identify which record sets the price, which child supplies a question or redeemable ticket, and which SKU or Ticket Type consumes inventory. Follow the original invoice item relationship through any adjustment. Preserve unrelated items as a control. [[02 Feature QA/Domain/Offerings and Memberships]] |
| Refund, void, exchange, transfer and entry | **Restricted by action, actor and state.** Choose separate original orders for competing terminal outcomes. Prove the intended money, ownership and admission effects on the exact items. A new exchange basket or pending transfer alone leaves completion open. [[02 Feature QA/Domain/Orders and Ticket Lifecycle]] |
| Discovery, checkout and the next report or notification | **Separate read paths.** Match the Event, payment or adjustment identity across both surfaces. Ask which projection, notification trigger and report period apply before specifying timing, totals or recipient. [[02 Feature QA/Domain/Discovery Embeds and Guestlist]] · [[02 Feature QA/Domain/Reporting and Connected Services]] |

## Evidence and maintenance

The [[01 Repositories/Showpass QA Source Map]] pins the revisions for source references. Each note has a stable `domain_id`, a short **QA checks** section, and **Source evidence** rows with repository, relative path, and symbol or locator. Within each note, state **Documented**, **Verified from source**, **Corroborated**, **Observed**, **Unknown**, or **Conflicting** for the relevant claim. Cite live scope and date for observations or link the original report. A saved case or assertion is coverage evidence. Its run needs its own result. Use the [[00 Start Here/World-Class Software Quality Standard#Source and Evidence Authority|standard]] when the requirement, implementation and observation disagree.

Use the [[01 Repositories/Frontend - showpass-frontend#Product feature coverage inventory|dated client inventory]] for the wider product and [[03 Test Cases/Test Cases by Feature|case library]] for exact coverage leads. Research progressively from these entry points for Rewards, SSO, streaming, designer tools, marketing, campaign exports, and partner integrations. The source map identifies the owning reference families. [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance#Refresh the domain records|Refresh the affected records]] when a source or finding changes.
