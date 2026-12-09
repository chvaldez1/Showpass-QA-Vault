---
title: Tickets and Inventory
domain_id: SP-TICKETS-INVENTORY
tags: [qa/domain]
aliases: [Ticket types and issued tickets, General Admission, Assigned seating, Inventory pools]
---

# Tickets and Inventory

## QA checks

An Event occurrence owns its Ticket Types. A Ticket Type describes an offering. The cart reserves quantities and, on a selected seating path, exact seat permissions or GA location quantities. Issuance creates individual Ticket Items. Track the exact Event/date, Ticket Type, section/row/seat or GA area, and quantities through Review, the reopened order, and fresh availability. Verify the actual binding limit at the boundary. Event cap, type inventory, per-order limit, pool protection, reserved quantity and unsold seats can differ. Compare a buyer-visible count with the quantity the server accepts. For an assigned map, exercise one valid selection and one unavailable or stale selection, in the permitted fixture. Prove that failed changes preserve unaffected cart lines. Verify whether release and readmission are promised before asserting that a refund or exchange frees a seat.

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
