---
title: Offerings and Memberships
domain_id: SP-OFFERINGS-MEMBERSHIPS
tags: [qa/domain]
---

# Offerings and Memberships

## QA checks

- For a Package, name its parent Event and Ticket Type, each child Event or Product, required quantities or choices, and delivery mode. Prove the right components were issued and stock moved. With one barcode, select one intended child for Check In and verify that child's saved History. Check guest answers against each issued item that owns them.
- For a Product, pick two variants with distinct SKUs and stock. Assert the sold variant's stock, price and fulfillment. For a required add-on, distinguish a per-ticket link in the current cart, a flagged paid-order purchase and a Product included in a Package. Verify the linked ticket and that a second ticket's availability and entitlement stay intact.
- For Membership renewal, verify Group, Level, Member, season and benefit. A paid renewal can advance expiry before its benefits roll over. Check current access and the next season after the scheduled work. Use an independent fixture for an immediate renewal comparison.
- For an Event-only Product add-on, compare included and excluded Event checkouts with standalone Venue and staff visibility.
- For season-pass issuance, match each game ticket and allocation to its benefit batch and original or renewal Invoice Item. A playoff hold has its own purchase path.

## Packages

**Verified from source.** `TicketPackage` owns the Venue and parent `TicketType`. A Preset Package fixes components and quantities. A Custom Package defines options and required choice counts. `use_parent_barcode`, individual child transfers, `all_items_redeemable`, receipt hiding and revenue allocation are separate fields. `all_items_redeemable` cannot be changed once the parent price is locked. The product-facing walkthrough starts from **Promote → Packages** and names each parent and child fixture. [[00 Start Here/Showpass QA Handbook/Playbooks/03 Packages and Parent-Child Items]]

| Interaction | Condition and proof |
| --- | --- |
| Package × capacity | The current capacity calculator follows component demand, remaining Ticket Type inventory and applicable Event capacity. Finite Event capacity and package counting rules can differ by inventory version. Use a fixture where one child is the bottleneck. Compare sell-through at the last complete Package and verify no partial issue. Custom option groups can become unavailable when no option can meet the required quantity. |
| Package × guest information | A purchased child's Event hide rule depends on the purchased parent group's saved `info_required` and the child Event's hide setting. A redeemable Preset parent can keep its own per-ticket collection. Individual transfers have a separate path. A full single-barcode Package transfer can preserve inherited collection when the source purchases prove the children used the parent barcode. Establish the exact order and transfer mode before predicting fields or counts. |
| Package × adjustments and admission | A Customer's invoice can hide child lines. For an exchange or refund, find the underlying admission and Product records through approved evidence and reconcile both orders and amounts. For a single barcode, the scan lookup can reject a selection that resolves to multiple children. Verify intended child History, one count change, and an untouched sibling. |

**Existing coverage.** The Playwright Preset Package fixture for SPT-5299 registers Web Public and Widget scenarios with one or three post-purchase question forms depending on child collection. Those assertions cover fixture-specific form counts. Match the actual fixture before reusing either number. The vault keeps broader planned Package journeys and an independently priced adjustment example. [[03 Test Cases/Packages/Packages QA Library]] · [[03 Test Cases/Exchanges/Discounted Package Exchange Scenario]]

## Products, variants and add-ons

**Verified from source.** `Product` is the catalog entry. A sellable variant is a `ProductAttribute` with its own SKU, inventory, purchase limit, price basis and discount eligibility. Variant inventory compares quantity included in its item groups against the variant limit. Check the purchased variant and separately verify what the buyer can pick up or what staff can fulfill. Product pickup and a cash refund are distinct actions. [[00 Start Here/Showpass QA Handbook/Playbooks/10 Products Variants and Stock]] · [[03 Test Cases/Products/inventory-qase-test-cases]]

- A separately priced required add-on in a cart must link to one eligible quantity-one non-Package Ticket `ItemGroup` in the same cart. This association is saved through `product_for_ticket_item_group`. The Product must belong to the Event's Venue, be active, and be enabled for that Ticket Type through the Event's `EventProduct` permissions. A Product included in a Package uses the Package parent relationship.
- The paid-order required add-on path is conditional on `enable_paid_order_required_addons`. The My Orders add-on client populates a new cart with `ticket_upsell_source_transaction_id` from the existing completed sale. A required Product references the owned issued ticket through `product_for_ticket_item`. The backend excludes package, transferred, resale-in-progress, payment-pending and payment-plan-copy tickets. Validation rechecks ownership and sale lineage and locks the original ticket at payment. Confirm the paid-order entry point, switch and ownership before planning a live run.

## Membership purchase, access and renewal

**Verified from source.** `MembershipGroup` is the offering, `MembershipLevel` carries sellable tier, inventory and purchase limit, and `Member` is the issued record with owner, group, level and status. Benefit definitions can belong to a Group or Level. Evaluate the promised benefit independently. An access benefit can redeem an allowance, an Issue Ticket benefit creates event admission entitlements, and a discount affects a qualifying purchase. Admission also depends on the active Member, target Venue, relevant filters and remaining access. [[00 Start Here/Showpass QA Handbook/Playbooks/05 Memberships and Ticket Benefits]]

**Verified from source.** **Account → Memberships → membership detail** mounts its renewal modal when renewals are enabled. The backend locks a renewable `Member`, advances and saves expiry, then runs the applicable renewal executor. Instant renewal applies benefits and related seat or Level changes through the executor. For an active seasonal renewal with the mid-season switch enabled, deferred renewal creates an incomplete rollover linked to the purchased renewal item, due two hours after the recorded current season ends. The rollover task rechecks Member status before applying the new benefits. Use approved scheduling evidence or an observation window agreed for the target. Payment, new expiry, season rollover and usable benefits require separate observations.

**Observed and open.** A July beta Membership benefits run observed regular seat and GA assignment persistence and partial full-table behavior. Sold-seat restrictions and restricted-employee access lacked suitable records/accounts. Use the run to choose fixtures and negative controls. Current rollout, payment and rollover timing, client differences and sold-seat behavior require exact environment evidence. [[03 Test Cases/Memberships/membership-benefit-seating-permissions-beta-release-run-2026-07-26]] · [[03 Test Cases/Memberships/SPD-2461-manage-membership-renewal-entry-points-qase-case]]

## Product channels and checkout add-ons

**Documented.** Selling a Product on the public Organization page, selling it in staff Box Office, and offering it during Event or Membership checkout use separate settings. For an Event-only add-on scoped to one Event, compare that checkout with an excluded Event and both standalone sales channels. Record which Product variant is offered. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/44546793048983-Organizer-guide-Product-availability-and-checkout-add-ons)

## What a season-pass purchase gives the Member

A season pass can sell access to several games in one purchase. The Organizer configures a seasonal Membership Group, a sellable Level and an issue-tickets benefit. The purchase creates the Member. A batch for that benefit issues the individual game tickets. A hold batch can instead offer seats for a future purchase. These paths give the person different things to use at the door. [Season passes with assigned seats](https://help.showpass.com/hc/en-us/articles/39132894840215) · [[01 Repositories/Showpass QA Source Map#Coda product documentation|Coda: Revenue realization]]

| Starting state | What to follow | What the test must distinguish |
| --- | --- | --- |
| New Member with two scheduled games | Keep the purchased membership line, Member, Level and season. For each issued ticket, record the benefit batch, Event, Ticket Type and seat when assigned. | In the buyer account, reopen the membership and the two game tickets. At Game A, admit the Game A ticket once. Game B’s ticket must remain unused and admit its holder at Game B. |
| The same Member renews at a new price | Preserve both the original sale line and the newest renewal line. For the next season’s batch, trace the financial adjustment back to the newest renewal Invoice Item. | A test that checks only Member identity and ticket count can pass while Finance assigns a new season’s revenue to the old sale. Verify Event, season, funding line and allocated amount together. |
| The Organizer offers playoff seats by hold | Identify the hold batch and held seats separately from the regular-season batch. | The hold gives the Member an opportunity to buy. Verify the hold batch alone creates no game revenue allocation. A completed playoff purchase needs its own order and admission proof. |

**Integration evidence.** At `web-app` revision `ee602aa231cb`, `MemberBatchGenerator._handle_revenue_realization` skips holds, non-realizing Members and batches without allocation records. `MembershipRevenueRealizationService._get_member_purchase_invoice_item` selects the newest renewal line when one exists. The realization service rechecks the funding line after locking it and rejects duplicate realization for the same Event and Ticket Type. A retry should leave the original allocation intact. Compare the report with the amounts in [[02 Feature QA/Domain/Reporting and Connected Services#Reconciling a season pass across two games|the two-game example]].

## Source evidence

Revisions and checkout locations are recorded in the [[01 Repositories/Showpass QA Source Map]].

- web-app | apps/tickets/models/packages_management/ticket_package.py | `TicketPackage.save`, `clean_require_guest_info_for_all_items`, `CustomTicketPackageOption`
- web-app | apps/tickets/api/public/viewsets/packages.py | `PublicTicketPackageViewSet` loads parent, component quantities, and choice counts
- web-app | apps/tickets/services/inventory/package_capacity_calculator.py | `PackageCapacityCalculator.effective_capacity`, `_bottleneck_from_demand`, `_has_unsatisfied_custom_option_group`
- web-app | apps/tickets/services/packages/package_child_guest_info_collection.py | `should_hide_package_child_guest_info_collection`, `should_hide_single_barcode_package_child_guest_info_on_transfer`
- web-app | apps/inventory/models/attributes.py | `ProductAttribute`, `is_inventory_exceeded`
- web-app | apps/tickets/services/purchase/product_ticket_links.py | `eligible_paid_order_tickets`, `validate_paid_order_product_links`, `validate_product_ticket_links`
- web-app | apps/tickets/api/user_based/ticket_upsells.py | `validate_ticket_upsell_targets` checks paid-order Product associations at payment
- web-app | apps/memberships/models/groups.py | `MembershipGroup`
- web-app | apps/memberships/models/levels.py | `MembershipLevel`
- web-app | apps/memberships/models/members.py | `Member`, `renew` selects instant or deferred based on the saved season and rollout
- web-app | apps/memberships/models/benefits.py | `MembershipBenefit`, `MembershipBenefitAccess`, `MembershipBenefitIssueTicket`
- web-app | apps/memberships/services/access/membership_access_scan.py | `MembershipAccessScanService.attempt`, `_attempt_scan_in`
- web-app | apps/memberships/services/renewals/member_renewal_service.py | `MemberRenewalService.renew`, `InstantMemberRenewalExecutor`, `DeferredMemberRenewalExecutor`
- web-app | apps/memberships/tasks/renewals.py | `execute_instant_renewal_for_member_rollover` checks cancellation and renewable status at execution
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/packages/ui/pages/TicketPackageFormPage.web.tsx | Package editor
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/products/ui/pages/ProductInventoryPage.web.tsx | Product inventory entry
- showpass-frontend | packages/core/src/shared/modules/products/hooks/useProductAddonTicketAssociation.ts | Product add-on and target Ticket selection
- showpass-frontend | packages/core/src/app-contexts/user/features/account/features/my-orders/hooks/useMyOrdersTicketUpsells.ts | My Orders add-on basket with original transaction context
- showpass-frontend | packages/core/src/app-contexts/user/features/account/features/memberships/ui/pages/MembershipDetailPage.web.tsx | `MembershipRenewalModal` entry gate
- showpass-playwright | tests/core/packages/custom-questions/preset-package-custom-questions.config.ts | SPT-5299 expects one or three post-purchase forms on distinct fixtures
- showpass-playwright | tests/core/packages/custom-questions/preset-package-custom-questions.test.ts | Registers Web Public and Widget cases. Current execution unverified.
- showpass-playwright | pages/public/checkout/steps/CustomQuestionsStep.ts | `answerPostPurchaseQuestionsOnConfirmation` uses `toHaveCount` on the configured form panels

**Documented** in official Showpass Help, accessed 2026-12-09. [Custom ticket Packages](https://help.showpass.com/hc/en-us/articles/360039351054-Organizer-guide-How-to-create-and-sell-custom-ticket-packages) · [Products in Dashboard](https://help.showpass.com/hc/en-us/articles/44546792978583-Organizer-guide-Products-new-Dashboard) · [Memberships and season passes](https://help.showpass.com/hc/en-us/articles/39131538553111-Organizer-guide-Overview-of-memberships-and-season-passes)

Follow [[02 Feature QA/Domain/Orders and Ticket Lifecycle]] for fulfillment and ownership after payment. Use [[02 Feature QA/Domain/Actors Channels and Controls]] for Organization and staff access.
