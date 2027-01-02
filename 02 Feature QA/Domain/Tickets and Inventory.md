---
title: Tickets and Inventory
domain_id: SP-TICKETS-INVENTORY
tags: [qa/domain]
aliases: [Ticket types and issued tickets, General Admission, Assigned seating, Inventory pools]
---

# Tickets and Inventory

## QA checks

An Event occurrence owns its Ticket Types. A Ticket Type describes an offering. The cart reserves quantities and, on a selected seating path, exact seat permissions or GA location quantities. Issuance creates individual Ticket Items. Track the exact Event/date, Ticket Type, section/row/seat or GA area, and quantities through Review, the reopened order, and fresh availability. Verify the actual binding limit at the boundary. Event cap, type inventory, per-order limit, pool protection, reserved quantity and unsold seats can differ. Compare a buyer-visible count with the quantity the server accepts. For an assigned map, exercise one valid selection and one unavailable or stale selection, in the permitted fixture. Prove that failed changes preserve unaffected cart lines. Verify whether release and readmission are promised before asserting that a refund or exchange frees a seat.
- For tier auto-release, compare both Ticket Types immediately above and at the remaining-stock threshold.
- Count free GA places or complete Package sets before purchase.

## Records and lifecycle

| Record | Relationship and state |
| --- | --- |
| Event | An individual performance or occurrence can have its own Event-level inventory, schedule, visibility and seating map. Recurring configuration and the occurrence a buyer selected have different identities. |
| Ticket Type | The offering belongs to an Event. Price, sales and purchase limits, visibility, seating permissions and guest-info collection affect what can be selected. An active public listing can still contain an unavailable or staff-only Ticket Type. |
| Ticket Item Group → Ticket Item | The group represents an order selection, including quantity and references to seat/location usage where applicable. The issuance service receives those references and generates individual Ticket Items with admission and ownership state. |
| EventSeatUsage / EventLocationUsage | A seat claim ties an Event or membership benefit to an exact physical seat. The model enforces unique Event/seat and benefit/seat combinations. A map's GA area uses a location permission and quantity accounting. A plain unseated GA ticket can be sold without this map-based location path. |
| Inventory pool | Source defines shared capacity, protected quantity and a per-member maximum within one concrete Event. The member must belong to the same Organization and Event. The sum of protected quantities cannot exceed the pool capacity. The Organizer UI is under Event Ticket Types. Manage Events is required by the venue endpoint. |

**Verified from source.** A Ticket Type's remaining count on a mapped Event is capped by the sum of free assigned seats and available location capacity. Event-wide inventory can reduce the ticket type's effective inventory as sibling types sell. Only supported configurations can use cached remaining counts. Availability shown in the picker is a snapshot. The basket accepts and records the actual reservation, and purchase checks that selected seat permissions still exist.

**Conditional paths.** Compare general inventory and, when configured, mapped GA or assigned seating. Best Available proposes a selection. Confirm the actual accepted seats before calling it a reservation. Test a shared pool by holding or selling one member type and checking the quantity offered for another type, including protection or the member ceiling. Source tests show pending resale and dynamic-hold cases require separate accounting. Exact customer-visible availability under each rollout setting and sales channel still needs a selected environment and fixture.

**Observed previously.** A Beta connected-rows run proved a stale add was rejected and preserved its draft selection, while a stale grouped removal emptied the cart twice. This was evidence for that Beta fixture and the two paths tested. Recheck both before treating a fix in one path as coverage of the other. [[03 Test Cases/Assigned Seating/SPD-2764 Connected Rows - Beta Run#TC-08 Recheck a changed map after web confirmation]]

For the next operation, follow [[02 Feature QA/Domain/Questions and Purchaser Information]] and [[02 Feature QA/Domain/Checkout and Payments]]. For hold, release and waitlist checks, use [[03 Test Cases/Waitlists/Waitlists QA Library]] and the [[00 Start Here/Showpass QA Handbook/Playbooks/04 Assigned Seats and Inventory|seating and inventory walkthrough]].

## Ticket tiers can overlap

**Documented.** An Organizer can release the next Ticket Type when a preceding tier reaches a remaining-stock threshold. Two tiers can therefore be on sale together. For a threshold of ten, compare the buyer listing at eleven remaining and again at ten. Record which tiers can actually be added and the price of each. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/6832675171607-Organizer-guide-Ticket-auto-release-guide)

## When two inventory limits apply to the same purchase

**Corroborated.** Coda’s *Priority levels and path dependencies* describes inventory at the Event, Ticket Type, seating map and Package child. The answer depends on what the buyer selects. A mapped GA purchase consumes quantity in a particular area. A reserved-seat purchase claims individual seats. A preset Package consumes the quantities of its required components. Keep the Organization, occurrence, item and seat or area permission together when comparing remaining stock. [[01 Repositories/Showpass QA Source Map#Coda product documentation|Product documentation review]]

| Isolated starting configuration | What availability means for this selection | Integration and end-to-end proof |
| --- | --- | --- |
| A GA Ticket Type has ten units left and is assigned to one mapped area with three unoccupied places. No other seats or areas are assigned to it. The Event cap and per-order limit allow at least four. | Three tickets can be reserved in that area. The ten-unit limit still belongs to the Ticket Type. | At the basket boundary, request four and verify rejection without a new area reservation. Request three and verify an area usage of three for this occurrence. At the public Event, select those three places and complete the authorized purchase. Match all three issued tickets to that date and area. Reopen availability from a clean session and compare the same area on an untouched date. |
| A preset Package requires two tickets of child type A and one ticket of child type B. A has five remaining, B has ten, and the parent and Events have room for at least three Packages. | Two complete Packages fit. Selling two uses four units of A and two of B. One unit of A remains available for an eligible standalone sale, but it cannot fill another Package. | Assert the Package calculator returns two, then compare parent and child availability after purchasing two. The buyer’s order must contain the expected child tickets for A and B on their own Events. A fresh basket must reject a third Package without creating a partial child selection. |

These quantities are example fixtures. Keep purchase limits, unrelated holds, protected pool stock and other sales out of these examples, or include them when calculating the expected result. Coda also describes a child’s per-purchase maximum as a separate constraint. A successful inventory calculation alone leaves enforcement of that order limit unverified.

Local source at `web-app` `ee602aa231cb`: `TicketType.get_remaining_count` in `apps/tickets/models/event_management/event_ticket_types.py` combines remaining type inventory with free assigned seats and GA location capacity. `PackageCapacityCalculator.effective_capacity` in `apps/tickets/services/inventory/package_capacity_calculator.py` accounts for required child quantity and parent capacity. The examples describe checks to run.

## Source evidence

- web-app | apps/tickets/models/event_management/event_ticket_types.py | TicketType.get_effective_inventory, get_remaining_count and can_use_cached_remaining_count
- web-app | apps/tickets/models/seating_management/seating_usage.py | EventSeatUsage and EventLocationUsage
- web-app | apps/tickets/models/inventory_management/ticket_inventory_pool.py | TicketInventoryPool.clean, calculate_usage and TicketInventoryPoolMember.clean
- web-app | apps/tickets/api/venue_based/viewsets/ticket_inventory_pools.py | VenueBasedTicketInventoryPoolViewSet requires Manage Events
- web-app | apps/tickets/api/public/viewsets/seating.py | PublicTTSeatPermissionViewSet.best_available and PublicTTLocationPermissionViewSet
- web-app | apps/tickets/api/serializers/general.py | BaseTicketBasketSerializer.clean_seat_permissions and purchase clean_seating_usages
- web-app | apps/tickets/models/order_management/order_items.py | TicketItemGroup.generate_ticket_items
- web-app | apps/tickets/tests/services/inventory/test_ticket_inventory_pool_lifecycle.py | Source assertions for resale, void, expiry and dynamic holds, execution unverified
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/events/ticket-types/list/EventTicketTypesPageSections.web.tsx | EventInventoryPools entry from the Ticket Types page
- showpass-frontend | packages/core/src/app-contexts/public/features/event-detail/components/EventTicketSelectionList/EventTicketSelectionList.web.tsx | Public event ticket selection and quantity
- Documented, accessed 2026-12-09. [Showpass organizer guide to seating maps and assigned seating](https://help.showpass.com/hc/en-us/articles/44548476314775-Organizer-guide-Seating-maps-and-assigned-seating)
- Pinned revisions and freshness workflow. [[01 Repositories/Showpass QA Source Map]]
