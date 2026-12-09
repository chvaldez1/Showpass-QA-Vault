---
title: Discovery Embeds and Guestlist
domain_id: SP-DISCOVERY-EMBEDS-GUESTLIST
tags:
  - qa/domain
---

# Discovery Embeds and Guestlist

## QA checks

Prove that the right Event or Membership Group is discoverable from the buyer's starting page and that the detail/selection agrees with the intended rollout and saved visibility. Identify search, a Website listing, direct Event page or embedded widget before comparing results. For guestlist, prove the chosen booking's saved decision and check-in separately. Use the booking reference to connect guest and staff proof. Reopen the record after a decision and check delivery only if the approved plan includes the matching controlled recipient.

## Records and boundaries

- **Verified from source.** Public discovery projects Event and Membership Group roots with options. Ticket Types and Membership Levels are embedded options. Compare rows by entity type and ID. A projected row can lag a change to the live entity. The flagged Website listing may combine live events with discovery metadata. Preview is a permitted Organizer path with different visibility rules. A successful preview cannot establish what a signed-out buyer sees.
- **Verified from source.** An embedded checkout has a host page, SDK/iframe and a purchase flow. The `widgets` app also owns booking-widget configuration. Check the host/iframe handoff and preserve the original channel when investigating pricing, attribution, state recovery or wallet support. [[02 Feature QA/Domain/Checkout and Payments]]
- **Verified from source.** A guestlist `Reservation` has a Venue and configured widget/reason, party size, time and booking state. Persisted review decides Pending, Approved or Rejected and can trigger messaging. Its related `CheckIn` is separate from the issued-ticket scan. The booking quota can depend on the source bucket and staff authorization. [[02 Feature QA/Domain/Actors Channels and Controls]]
- **Unknown.** The applicable flag cohort, projection refresh delay during a given run, and permitted embedded-client combinations depend on target configuration. Capture the request path and time before diagnosing an apparent listing mismatch.

## Source evidence

- web-app | docs/systems/discovery_search_and_ranking.md | Projection Grain and Serving Paths
- web-app | apps/main/queries/discovery_materialized_view.py | Projection query and root selection
- web-app | apps/main/api/public/viewsets/discovery.py | PublicDiscoveryViewSet.get_queryset
- web-app | apps/reservations/tests/booking/test_review_reservation_service.py | ReviewReservationServiceTestCase decision and replay assertions
- web-app | docs/systems/widget_sdk_and_embeds.md | Separate SDK, iframe and booking-widget configuration
- web-app | docs/systems/guestlist_bookings_and_check_ins.md | Records, review and notification boundaries
- showpass-frontend | packages/next-app/gssp-subroutines/discovery/search.ts | Public discovery search entry

[[03 Test Cases/Event Discovery/Event Discovery Test Cases]] · [[03 Test Cases/Widget/Widget QA Library]] · [[03 Test Cases/Reservations/Reservations QA Library]]
