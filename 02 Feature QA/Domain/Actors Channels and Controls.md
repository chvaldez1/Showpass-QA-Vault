---
title: Actors, Channels and Controls
domain_id: SP-ACTORS-CHANNELS-CONTROLS
tags: [qa/domain]
---

# Actors, Channels and Controls

## QA checks

- State the starting client, signed-in role, active Organization, exact assigned resource and intended action. Verify employment permission, Venue module, feature flag or switch, and record setting separately. Record any value supplied by a teammate as user-confirmed.
- Compare equivalent authorized and restricted test accounts against an owned record. Prove allowed work with a fresh read and show the denied action leaves the record unchanged. For a venue-bound workflow, verify the existing target is outside the other test Venue's view. Use source/designated tests for authorization questions outside the assigned UI scope.
- In Box Office, confirm the Employee can see and sell the exact Ticket Type and use the approved payment method. In Check In, confirm allowed event types or Membership task and saved History. In public checkout, identify guest, signed-in buyer, Member, ticket recipient and any supported embedded surface. Open the correct actor's final record.
- For a transfer limit, compare inheritance with an Event override. For phone POS seating, record the app, device and flags before choosing an expected result.

## Actors and their records

| Actor or client | Starting context | Record or proof |
| --- | --- | --- |
| Guest Tester, signed-out public or embedded checkout | Event listing, approved widget, or assigned Preview link | Evaluate offer visibility and the supported guest path. Treat an Organizer-issued Preview as its own read-only journey. |
| Customer Tester, signed-in public site or Account | Buy Tickets, **My Orders**, **Memberships** or a transfer invitation | Buyer, attendee, Member and transfer recipient can be different people. Match the session to the order or entitlement before checking answers, delivery, renewal or ownership. |
| Organizer Tester, Dashboard | Select Organization, then open the owning flow. Current Team routes expose **Employees** and **Permissions**. | Reopen the saved Event, Ticket Type, Package, Product, Membership, policy or role under that Organization. Record only the authorized settings and the downstream fixture for the next tester. |
| Box Office Tester, Venue Employee | **Operations → Box Office → Sell**, Transactions or the supported intake screen | Check the sale, adjustment or saved Check In/Pickup History in the active Venue. Reconfirm Employee, customer association, payment method and selected item. Reuse a web result for Electron or handheld coverage only with device-specific evidence or a qualified shared-client conclusion. |

## Access checks that change outcomes

**Verified from source.** `VenueEmployment` links a user to a `Venue`. Roles supply effective permissions and can make an employment unrestricted. The active access-PIN authorization can supply another employment's permissions where the operation uses effective permissions. The frontend checks the selected Venue's employment, modules and available feature settings for menu visibility. Venue-based APIs resolve employment with the route/session Venue and apply per-action authorization and resource scope. Capture the selected Venue and achieved permissions at the point of the check. Use a restricted fixture for a permission denial.

| Boundary | Concrete condition to establish |
| --- | --- |
| Package, Product and Membership configuration | Backend writes in the cited APIs require Manage Events for Packages, `manage_marketplace` for Products and `manage_memberships` for Membership Groups. Use the feature's owning Dashboard screen to prove write/readback. The Memberships module is a separate frontend prerequisite. |
| Box Office selling | **Use Box Office** controls its navigation entry. Card and Other payment access are evaluated separately in the checkout client. Event visibility to sellers and the Employee's `UserTTIPermission` for a specific inventory can affect which offers staff can sell. Check sale eligibility with the actual seller context. |
| Transactions and refunds | The invoice API allows basic list access through Administer Transactions or Use Box Office. The default mutation permission includes Administer Transactions. When `enable_refund_type_permissions` is active, the permitted refund types depend on the individual refund permission as well as invoice eligibility. Compare a user who can find the order with a user permitted to submit the exact refund type. |
| Check In | The new navigation considers Events plus Scan Tickets or Manage Check In Presets, and Memberships plus Scan Memberships as separate entry branches. The ticket History API requires Scan Tickets and checks item Venue. Void through this History path also checks Manage Events. Prove the intended branch's action and preservation of the denied control record. |
| Rollout vs record settings | Order Form and post-purchase question flags are resolved for the transfer Venue. A separate rollout switch controls paid-order required add-ons. Saved states such as Event visibility, Product eligibility, Package barcode mode, and Order Form toggles still need their own values and applicable client. Verify exact flag key, scope, effective value and evidence before using the changed branch. |

**Observed and unknown.** The October Check In beta smoke confirmed real saved admission and pickup for one authenticated session, whose effective permissions were incompletely enumerated. Restricted-role denial, device equivalence, and the feature settings of other Venues remain open. Use the permissions playbook for a controlled baseline, a narrower authorized role, and an independent denied scenario where that outcome matters. [[03 Test Cases/Check In/check-in-beta-new-page-smoke-2026-10-22]] · [[00 Start Here/Showpass QA Handbook/Playbooks/12 Permissions Ownership and Authentication]]

## Transfer settings and phone Box Office seating

**Corroborated.** The two transfer-limit guides agree that Events can inherit the Organization limit. One directs staff to Support for an override. The pinned Event editor exposes **Transfer limit setting** and **Event transfer limit**, and backend `get_transfer_limit` uses an explicit Event limit before the Venue fallback. For an eligible ticket, compare the transfer count under an inherited limit with one under a saved override. Confirm access in the target Dashboard. [Event editor guide](https://help.showpass.com/hc/en-us/articles/44244702478615-Organizer-guide-Setting-ticket-transfer-limits) · [Organization guide](https://help.showpass.com/hc/en-us/articles/44076428706711-Organizer-guide-Setting-ticket-transfer-limits)

**Conflicting.** The POS comparison lists assigned seating on smartphones, while the phone-specific guide excludes it. The pinned mobile `useBestAvailableEnabled` checks both `enable_best_assigned_seating` and `enable_best_available_pos`. That hook alone cannot establish whether staff can open a seat map or complete a sale on a particular phone. Record app version, device and enabled settings before choosing a phone seating case. [POS comparison](https://help.showpass.com/hc/en-us/articles/40674046140183-Organizer-guide-Choosing-Your-POS-Method) · [Mobile POS guide](https://help.showpass.com/hc/en-us/articles/40753349486487-Organizer-guide-Mobile-POS)

Pinned source: `web-app` → `apps/core/models/abstract/fulfillment.py`, `showpass-frontend` → `useEventAdvancedFormFields.ts` and `packages/mobile/src/hooks/dashboard/pos/seating/useBestAvailableEnabled/index.ts`. See [[01 Repositories/Showpass QA Source Map]] for revisions.

## Source evidence

Revisions and checkout locations are recorded in the [[01 Repositories/Showpass QA Source Map]].

- web-app | apps/venues/models/staff_management/venue_employment.py | `VenueEmployment`, `clean_permissions`, `clean_no_restrictions`, `get_permissions`
- web-app | apps/core/api/viewsets/audiences.py | `BaseVenueSessionViewSetMixin.get_session_venue`, `BaseVenueModelViewSetMixin.filter_queryset_by_venue`
- web-app | apps/tickets/services/event_sellers/employee_permission.py | `UpsertEmployeeSellerPermissionService.upsert`, `UserTTIPermission`
- web-app | apps/tickets/api/venue_based/viewsets/packages.py | `VenueBasedTicketPackageViewSet.MANAGE_PERMISSIONS`
- web-app | apps/inventory/api/venue_based/viewsets/products.py | `VenueBasedProductViewSet.MANAGE_PERMISSIONS`
- web-app | apps/memberships/api/venue_based/viewsets/groups.py | Group management permissions
- web-app | apps/financials/api/venue_based/viewsets/invoices.py | `VenueBasedInvoiceViewSet.employment_permissions`, `_get_actor_allowed_refund_type_ids`
- web-app | apps/financials/services/refunds/refund_type_permissions.py | `REFUND_TYPE_PERMISSION_MAP`, `validate_refund_type_permission`
- web-app | apps/tickets/api/venue_based/viewsets/ticket_items.py | `VenueBasedTicketHistoryViewSet.employment_permissions`
- web-app | apps/tickets/api/venue_based/serializers/ticket_items.py | `VenueBasedTicketHistorySerializer.validate`
- web-app | apps/tickets/api/user_based/viewsets/transfers.py | `_custom_question_collection_enabled`
- web-app | apps/tickets/services/purchase/product_ticket_links.py | `eligible_paid_order_tickets` switch and eligibility
- showpass-frontend | packages/core/src/shared/hooks/useHasPermissions.ts | Active employment, modules and permission checks
- showpass-frontend | packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/organization-routes.ts | Team, Employees and Permissions entries
- showpass-frontend | packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/operations-routes.ts | Box Office, Transactions and Check In menu gates
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/box-office/sell/hooks/useFetchInventoryItems.ts | Seller-published Events and employee scope in inventory queries
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/box-office/checkout/hooks/checkout/useCheckout.ts | Card and Other method checks

**Documented** in official Showpass Help, accessed 2026-12-09. [Manage Organization Employees and default roles](https://help.showpass.com/hc/en-us/articles/360023832513-Organizer-guide-Adding-and-managing-your-organizations-employees-using-default-system-roles)

Follow [[02 Feature QA/Domain/Offerings and Memberships]] for configuration-specific checks, and [[02 Feature QA/Domain/Orders and Ticket Lifecycle]] for operational and customer evidence.
