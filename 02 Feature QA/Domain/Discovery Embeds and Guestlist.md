---
title: Discovery Embeds and Guestlist
domain_id: SP-DISCOVERY-EMBEDS-GUESTLIST
tags:
  - qa/domain
---

# Discovery Embeds and Guestlist

## QA checks

Prove that the right Event or Membership Group is discoverable from the buyer's starting page and that the detail/selection agrees with the intended rollout and saved visibility. Identify search, a Website listing, direct Event page or embedded widget before comparing results. For guestlist, prove the chosen booking's saved decision and check-in separately. Use the booking reference to connect guest and staff proof. Reopen the record after a decision and check delivery only if the approved plan includes the matching controlled recipient.
- For an attraction calendar, follow two dates to the linked occurrences and compare their time and Ticket Types.

- For attraction merchandise, compare the host’s Product card with add-on eligibility in fresh baskets for an included date and an excluded date. Match the variant on the paid order.

## Records and boundaries

- **Verified from source.** Public discovery projects Event and Membership Group roots with options. Ticket Types and Membership Levels are embedded options. Compare rows by entity type and ID. A projected row can lag a change to the live entity. The flagged Website listing may combine live events with discovery metadata. Preview is a permitted Organizer path with different visibility rules. A successful preview cannot establish what a signed-out buyer sees.
- **Verified from source.** An embedded checkout has a host page, SDK/iframe and a purchase flow. The `widgets` app also owns booking-widget configuration. Check the host/iframe handoff and preserve the original channel when investigating pricing, attribution, state recovery or wallet support. [[02 Feature QA/Domain/Checkout and Payments]]
- **Verified from source.** A guestlist `Reservation` has a Venue and configured widget/reason, party size, time and booking state. Persisted review decides Pending, Approved or Rejected and can trigger messaging. Its related `CheckIn` is separate from the issued-ticket scan. The booking quota can depend on the source bucket and staff authorization. [[02 Feature QA/Domain/Actors Channels and Controls]]
- **Unknown.** The applicable flag cohort, projection refresh delay during a given run, and permitted embedded-client combinations depend on target configuration. Capture the request path and time before diagnosing an apparent listing mismatch.

## Attraction calendar and dated inventory

**Documented.** A standalone host Event can show dates from a recurring series alongside a separate Event. Configure inventory on the linked Events. Follow two different dates from the published calendar to ticket selection and match each date, time and Ticket Type to the intended occurrence. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/45709316991383-Organizer-guide-Create-your-first-attraction-page)

## Attraction merchandise from display to order

**Documented and source-traced.** Three different selections can expose the same Product. The attraction host stores the Product IDs chosen for its merchandise section. An ordinary Event detail page determines which Products apply across the Event scope it presents. At checkout the selected Event and Ticket Type determine the eligible add-ons. A Product card on the attraction page therefore proves only that the host surfaced that Product. [[01 Repositories/Showpass QA Source Map#Coda product documentation|Coda configuration guide]] · [Attraction page sections](https://help.showpass.com/hc/en-us/articles/31728238959767-Organizer-guide-What-you-can-add-to-an-attraction-page) · [Product availability](https://help.showpass.com/hc/en-us/articles/44546793048983-Organizer-guide-Product-availability-and-checkout-add-ons)

**Example.** An attraction host lists Saturday and Sunday admission and displays a Parking Product with a Standard Lot variant. The Organizer sets up admission on the two dated Events. In the host’s **Settings → Edit attraction**, the Organizer adds Parking to a Product section. In **Build → Products → All products → Edit → Availability**, the Organizer enables Parking for Saturday Event checkout only. Both Events have available admission tickets and the Parking variant has stock.

| Buyer starts at | Records to match | Expected evidence |
| --- | --- | --- |
| Attraction host, Parking section | Host Event, configured Product ID and Standard Lot variant | Open the Parking card. Verify the variant belongs to that Product. Leave without adding it before checking the dated flows. |
| Host calendar → Saturday → ticket selection | Saturday occurrence and Ticket Type, checkout add-on Product, selected variant | Start with an empty basket. Add Saturday admission, then one Standard Lot add-on. Review must show both items and the correct date. For a completed sale, match the purchased Product variant and ticket to the same order. |
| Host calendar → Sunday → ticket selection | Sunday occurrence and Ticket Type, same Product scoped to Saturday | In a separate empty basket, add Sunday admission. Parking must be absent from that checkout while Sunday admission remains purchasable. The host can continue to display its Parking card. |

**Integration boundary.** Verify the source records separately. The public attraction component loads configured Product IDs. The checkout query evaluates Event-product permissions and the Ticket Types in the basket. For a Product requiring a linked ticket, the query also requires an explicit eligible Ticket Type link. Use a second Ticket Type on Saturday to isolate the difference when testing that configuration. Keep the selected variant ID on the purchased line so two identically named variants cannot pass by accident.

Source at `web-app` `ee602aa231cb`: `apps/tickets/models/event_management/event.py` (`attraction_event_config`) and `apps/inventory/managers/products.py` (`get_products_for_event_page`, `get_products_for_event_checkout`). Source at `showpass-frontend` `19ae62e87b5b`: `AttractionCardSlider.web.tsx` filters by the section’s IDs and `ProductModal.web.tsx` retains both the Product and variant ID under `packages/core/src/app-contexts/public/features/detail-pages/components/` in `attractions/` and `products/` respectively.

## Source evidence

- web-app | docs/systems/discovery_search_and_ranking.md | Projection Grain and Serving Paths
- web-app | apps/main/queries/discovery_materialized_view.py | Projection query and root selection
- web-app | apps/main/api/public/viewsets/discovery.py | PublicDiscoveryViewSet.get_queryset
- web-app | apps/reservations/tests/booking/test_review_reservation_service.py | ReviewReservationServiceTestCase decision and replay assertions
- web-app | docs/systems/widget_sdk_and_embeds.md | Separate SDK, iframe and booking-widget configuration
- web-app | docs/systems/guestlist_bookings_and_check_ins.md | Records, review and notification boundaries
- showpass-frontend | packages/next-app/gssp-subroutines/discovery/search.ts | Public discovery search entry

[[03 Test Cases/Event Discovery/Event Discovery Test Cases]] · [[03 Test Cases/Widget/Widget QA Library]] · [[03 Test Cases/Reservations/Reservations QA Library]]
