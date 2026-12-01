---
title: Beta Organizer Dashboard parity audit
date: 2026-11-27
tags:
  - qa/browser-testing
  - dashboard
  - migration
---

# Beta Organizer Dashboard parity audit

## Overview

No critical bugs were confirmed in this read-only navigation audit. The legacy **Incidents** screen opens for `1859-qa-cad` (Venue ID `1859`), and **Incidents** is already enabled. The standalone Dashboard has no visible Incidents entry or search result in the tested Beta build. The Incidents migration is tracked in **Code Review**. [SPW-21244](https://showpass.atlassian.net/browse/SPW-21244)

The standalone Box Office **Bulk scan** page displays an under-development message. Jira records the classic workflow’s migration as **Won’t Do**. The missing standalone workflow is an expected omission for this migration. [SPW-19393](https://showpass.atlassian.net/browse/SPW-19393)

Both home pages show the same seven quick links, **Advanced analytics** panel and analytics unavailable message. Product categories, Widgets, Custom Fees, Payouts and the Organization profile link have visible paths in `/manage/`. [Results](#results)

The deeper Events pass found three additional Beta differences. The Organizer calendar is absent from **All events**. **Workday** and **cash and credit seller commissions** can be configured from the classic ticket editor, and the matching standalone ticket editor has no equivalent controls in the paths inspected. [Events and Ticket Types release follow-up](#events-and-ticket-types-release-follow-up) · [Issue write-ups and screenshots](#issues)

## Setup and scope

- **Goal:** Find legacy Organizer pages, controls and business functions that cannot be reached or used from the standalone Dashboard. Identify any Venue configuration that could restore those migration paths.
- **Run:** November 27, 2026, around 1:32–1:36 p.m. Calgary time, in the Codex in-app browser on Beta. Screenshots use a 1280 × 720 viewport before cropping. Beta’s deployed revision was unavailable.
- **Session:** The same signed-in employee and Organization, `1859-qa-cad` (Venue ID `1859`), on both surfaces. Effective access is shown by the visited screens. The exact employee role label was unverified.
- **Owner and review:** Organizer Tester. The Release Engineer reviewed plan revision 1 as a bounded, read-only check. The independent QA Lead approved that exact revision before the browser run and reviewed the completed findings.
- **Plan:** Compare actual landing and session, inventory visible navigation, then open representative moved functions and investigate source-identified differences. Use the standalone Bulk scan address only as diagnosis. Stop affected checks for a different Organization or role, missing fixture, Admin access or data change.
- **Coverage:** Organizer home, visible menu and search, matching routes in source, and selected page controls. Other roles, Venues, feature-flag states, record-level controls, and saved workflows remain untested. Access to a page is evidence for navigation only.
- **Follow-up:** Jira disposition and scope were reconciled after the browser run. The Beta observations and run date are preserved.

## Test index

- [TC-01 Landing pages](#tc-01-landing-pages)
- [TC-02 Organizer navigation](#tc-02-organizer-navigation)
- [TC-03 Incidents](#tc-03-incidents)
- [TC-04 Box Office Bulk scan](#tc-04-box-office-bulk-scan)
- [TC-05 Product categories](#tc-05-product-categories)
- [TC-06 Widgets](#tc-06-widgets)
- [TC-07 Custom Fees and Payouts](#tc-07-custom-fees-and-payouts)
- [TC-08 Organization public profile](#tc-08-organization-public-profile)
- [TC-09 Venue enablement](#tc-09-venue-enablement)
- [TC-10 Event list, calendar and creation](#tc-10-event-list-calendar-and-creation)
- [TC-11 Event detail pages and nested controls](#tc-11-event-detail-pages-and-nested-controls)
- [TC-12 Ticket lists and ticket editors](#tc-12-ticket-lists-and-ticket-editors)
- [TC-13 Published seating and recurring occurrences](#tc-13-published-seating-and-recurring-occurrences)
- [TC-14 Templates and Internal fees](#tc-14-templates-and-internal-fees)

## TC-01 Landing pages

**What this tests:** Whether the legacy URL still opens the legacy shell for this Organization and whether its home components are available in the standalone Dashboard.

**Start here:** Open [legacy Dashboard](https://beta.showpass.com/dashboard/) and [standalone Dashboard](https://beta.showpass.com/manage/) in the same signed-in Beta browser session. Use `1859-qa-cad` in both tabs.

1. Open the legacy Dashboard. Read the outer address and the content under the header.

   **Expected:** The landing page shows the Organizer’s quick links and analytics.

   **Actual — Passed:** `/dashboard/` stayed in the address bar, displayed the legacy header and the December 1 switch banner, and embedded `/manage/?isLegacy=true`. The embedded home showed **Box office**, **Manage events**, **My stats**, **Transactions**, **Book guestlists**, **Manage guestlists**, **Capacity counters**, and the **Advanced analytics** panel.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/01-legacy-landing.jpg" alt="Legacy Beta Dashboard and its embedded home" width="600">

2. Compare with the standalone Dashboard. Open the Organization chooser to read the current Organization, then dismiss it without selecting another one.

   **Expected:** The home for the same Organization offers the same quick links and analytics components.

   **Actual — Passed:** All seven quick links and **Advanced analytics** appeared in both, and both showed “Your analytics dashboard is not yet available.” The standalone home links target `/manage/` pages. The legacy iframe links target legacy URLs. Analytics data and the switch action were untested.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/02-manage-landing.jpg" alt="Standalone Beta Dashboard with the seven quick links" width="600">

## TC-02 Organizer navigation

**What this tests:** Whether legacy sidebar jobs have a visible path or a clearly identified gap for the tested Organization.

**Start here:** Use the two landing pages from TC-01 with the same selected Organization.

1. Open the hamburger on `/dashboard/`. Read the shortcuts, **Manage**, **Settings** and **Support** entries.

   **Expected:** The drawer shows the Organization name and the legacy functions available to the employee.

   **Actual — Passed:** The drawer showed `1859-qa-cad`. The table below records its entries alongside their standalone counterparts. **Queues** was absent from the legacy drawer for this session.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/03-legacy-menu.jpg" alt="Legacy Beta navigation drawer for 1859-qa-cad" width="600">

2. On `/manage/`, open **Build**, **Promote**, **Operations**, **Customers**, **Finance**, **Organization**, and **Account**. Read each menu’s available links and the top-level **Reports** and **Websites** links. Open the employee profile menu to check where support moved.

   **Expected:** Legacy functions in scope have a visible standalone entry or a discoverable handoff.

   **Actual — Failed for Incidents:** The standalone menus showed the entries listed below. For the gap and the difference between a visible link and an opened destination, see the individual checks.

   <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-build-menu.jpg">Build</a> · <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-promote-menu.jpg">Promote</a> · <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-customers-menu.jpg">Customers</a> · <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-finance-menu.jpg">Finance</a> · <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-organization-menu.jpg">Organization</a> · <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-account-menu.jpg">Account</a> · <a href="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/20-manage-profile-menu.jpg">Employee profile menu</a>

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-operations-menu.jpg" alt="Standalone Operations menu showing Box Office, Entry, Waitlists, Workflows and Comp upload" width="600">

| Legacy visible path | Standalone visible path | Verification |
| --- | --- | --- |
| Daily Dash, My Stats | **Dashboard** and **Account → My stats** | Home opened. My stats link observed. |
| Sell Tix, Check In, Transactions, Guestlists, Capacity Counters, Workflows | **Operations → Box Office**, **Entry** or **Workflows** | Links observed. Legacy Sell Tix opened the new Sell interface in an iframe. |
| Create Event, Manage Events, Memberships, Marketplace, Venue Layout | **Build → Events**, **Memberships**, **Products → All products**, **Seating maps → All maps** | Links observed. Products and **Manage categories** opened. |
| Discounts, Ticket Credits, Ticket Packages, Tracking Links, Group Sales, Abandoned Carts | **Promote → Promotions**, **Distribution** or **Recovery** | Links observed. |
| Network Management | **Customers → Manage customers** | Link observed alongside Segments, SMS and Email campaign links. |
| Reports, Websites | **Reports**, **Websites** | Top-level links observed. |
| Showire, Plan & pricing, Internal Fees | **Finance → Showire**, **Plan & Pricing**, **Internal fees** | Links observed. Internal fees is grouped under Admin in Finance. It was left unopened. |
| Organization Info, Employees, Integrations, Widgets, Webhooks | **Organization → Settings**, **Team**, **Branding** or **Integrations** | Organization settings and Widgets opened. Other links observed. |
| Public Profile | **Organization → Settings → Organization settings → General**, under **Organization profile** | Same public URL observed. |
| Organizer Support | Employee profile menu → **Support** | Menu item observed. Its exact destination was untested. |
| Manage → Incidents | No matching Organizer menu item or result from **Search dashboard…** | Confirmed gap. See TC-03. |

## TC-03 Incidents

**What this tests:** Whether an employee who can open Incidents on the legacy Dashboard can find the same function on the standalone Dashboard.

**Start here:** In Beta, use a `1859-qa-cad` employee who sees **Incidents** in the legacy **Manage** menu. The Venue’s **Incidents** module is enabled.

1. Open `/dashboard/`, select the hamburger and choose **Manage → Incidents**.

   **Expected:** The **Incidents** screen opens for this employee.

   **Actual — Passed:** The **Incidents** screen opened at `/dashboard/incidents/` with **New Incident**, **Incident Stats**, a date filter, and **No Incidents Found**. No incident record was needed or opened.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/05-legacy-incidents.jpg" alt="Legacy Incidents with New Incident and Incident Stats" width="600">

2. Open `/manage/` in the same session. Inspect **Operations**, then open **Search dashboard…** and enter `Incidents`.

   **Expected:** If Incidents is carried forward, an employee who can use it in legacy has a visible entry or handoff in the standalone Dashboard.

   **Actual — Failed:** There was no Incidents entry in the Organizer menus. Search showed **No matching pages**. Backend source has no standalone destination for the Incidents list, creation form or stats. On a new-default Venue, that routing can send exact legacy root requests back to Dashboard. The tested Venue still opened the old route and no default was changed.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/06-manage-search-incidents.jpg" alt="Standalone Dashboard search for Incidents shows No matching pages" width="600">

See [BUG-01](#bug-01-incidents-tracking) for the issue write-up and Jira tracking.

## TC-04 Box Office Bulk scan

**What this tests:** Whether the standalone Box Office offers the classic dedicated Bulk Scan workflow. The classic form assigned scanned card barcodes to newly issued tickets. The **Bulk scan** action on a ticket group in new **Check-in** operates on existing tickets.

**Start here:** Use the Beta `1859-qa-cad` session from TC-01.

1. From the legacy hamburger, select **Sell Tix**. From `/manage/`, open **Operations → Box Office** and search `Bulk scan` in **Search dashboard…**.

   **Expected:** If the classic workflow is supported in this rollout, the new workflow can be found from its owning area or through a visible handoff.

   **Actual — No standalone entry:** The new **Box Office** menu offered **Sell**, **Transactions**, **Holds**, and **Settings**. Search showed **No matching pages**. Legacy Sell Tix on this Venue embedded `/manage/box-office/sell/?isLegacy=true` and did not show the classic Bulk Scan button. The classic route and template were checked in source. The classic sales and scanning form was left unopened because it can initialize the browser’s shared basket.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/06-manage-search-bulk-scan.jpg" alt="Standalone Dashboard search for Bulk scan shows No matching pages" width="600">

2. Open [the standalone Bulk scan address](https://beta.showpass.com/manage/box-office/bulk-scan/) directly to diagnose the missing menu entry.

   **Expected:** If the workflow is implemented, the page shows controls for the same Box Office job.

   **Actual — Placeholder only:** The route displayed **Bulk scan** and “This page is still under development.” The route config explicitly hides this menu item. Scanning, comp issue, and the separate Check-in action were untested.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/19-manage-bulk-scan-direct.jpg" alt="Standalone Bulk scan page says This page is still under development" width="600">

**Follow-up disposition:** The migration task was closed as **Won’t Do**. Its comment records no usage found in the Datadog check performed for the ticket and that Customer Support was unfamiliar with the feature. The original parity check showed an absent workflow. The Jira decision makes that absence expected for the migration. [SPW-19393](https://showpass.atlassian.net/browse/SPW-19393)

## TC-05 Product categories

**What this tests:** Whether the old Marketplace category-management controls still have a visible entry.

**Start here:** Use the legacy and standalone landings for `1859-qa-cad`.

1. Select the legacy hamburger → **Manage → Marketplace**. Read the actions above the product list.

   **Expected and actual — Passed:** The Marketplace showed **New Product**, **New Category** and **Edit Categories**.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/10-legacy-marketplace.jpg" alt="Legacy Marketplace product and category actions" width="600">

2. Select **Build → Products → All products → Manage categories** on `/manage/`.

   **Expected and actual — Passed:** The Products page offered **Create product** and **Manage categories**. The modal showed **Create category**, a name field, and **Edit category** and **Reorder category** controls. The modal was dismissed without changes.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/16-manage-categories.jpg" alt="The Manage categories modal with create, edit, and reorder controls" width="600">

## TC-06 Widgets

**What this tests:** Whether the old event-list and guestlist widget entry points also appear in the standalone Dashboard.

**Start here:** Use the legacy and standalone landings for `1859-qa-cad`.

1. Open the legacy hamburger → **Settings → Widgets**.

   **Expected and actual — Passed:** The old Widgets page showed **Book Guestlist** and **Events List**.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/17-legacy-widgets.jpg" alt="Legacy Widgets shows Book Guestlist and Events List" width="600">

2. Open **Organization → Settings → Widgets** on `/manage/`.

   **Expected and actual — Passed:** The new **Widgets** page showed the event-list and **Guestlist** links. The source gate requires **Manage Widgets** and both Venue flags `sdk_use_v2_event_list_widget` and `enable_public_guestlist_nextjs_embed`. The browser confirmed the entry and both choices for this Venue. Widget configuration and embedding were untested.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/18-manage-widgets.jpg" alt="Standalone Widgets shows the event-list and Guestlist choices" width="600">

## TC-07 Custom Fees and Payouts

**What this tests:** Whether an Organizer can reach the financial pages through visible navigation.

**Start here:** On legacy, open the hamburger → **Settings → Organization Info**. In the standalone dashboard, open **Finance** for the same Organization.

1. Verify the legacy **Financial Settings** tab label. In the standalone Dashboard choose **Finance → Custom Fees**.

   **Expected and actual — Passed:** The legacy wrapper showed **Financial Settings**. The standalone menu opened the **Custom Fees** page. The backend maps `financialsTab` to the custom fees function. No fees were edited or compared.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/04-manage-finance-menu.jpg" alt="Standalone Finance menu showing Custom Fees and Payouts" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/12-manage-custom-fees.jpg" alt="Custom Fees page reached from Finance" width="600">

2. Choose **Finance → Payouts → Payouts**.

   **Expected and actual — Passed:** The **Payouts** screen opened. The legacy sidebar has a Payouts entry conditional on `next_payouts` and **Manage Reports**. The new source requires **Manage Reports** and **Manage Transactions** (`VP_MANAGE_FINANCIALS`). A report-only employee’s access remains unverified. No payout action or amounts were audited.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/15-manage-payouts.jpg" alt="Payouts page heading reached from Finance" width="600">

## TC-08 Organization public profile

**What this tests:** Whether the legacy Public Profile shortcut still has a discoverable destination.

**Start here:** Use both Dashboard landings for `1859-qa-cad`.

1. Open the legacy hamburger, read **Public Profile**, then open **Settings → Organization Info**. On `/manage/`, select **Organization → Settings → Organization settings** and read **Organization profile** on **General**. Also locate the separate **Branding → Profile** settings page.

   **Expected and actual — Passed:** The old sidebar and **Organization Info** linked to `/o/1859-qa-cad/`. **General** showed the same URL under **Organization profile**. The shortcut moved into settings, and the separate Profile editor opened. The public destination itself was untested.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/13-legacy-organization-settings.jpg" alt="Legacy Organization Info with the Organization Profile URL" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/08-manage-general.jpg" alt="Standalone General settings with the same public profile URL" width="600">

## TC-09 Venue enablement

**What this tests:** Whether the Venue’s saved modules explain a missing migration path.

**Start here:** In `/manage/`, select `1859-qa-cad` and open **Organization → Settings → Organization settings → Enabled modules**.

1. Read the displayed values for Events, Guestlists, Capacity Counters, Incidents, Memberships, Exchanges, and Group Sales.

   **Expected:** The module page shows whether any of these modules are disabled for the Venue.

   **Actual — Passed for module inspection:** All seven displayed modules were enabled, including **Incidents**. No settings were changed.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/09-manage-enabled-modules.jpg" alt="Enabled modules on Venue 1859, including Incidents" width="600">

| Feature | What the Venue can enable |
| --- | --- |
| Incidents | The module is already on. The legacy drawer also requires **View Incident Details**. The inspected source showed no Venue switch that restores the standalone link. |
| Box Office Bulk scan | The standalone route is a placeholder and its migration was closed as **Won’t Do**. |
| Queues | Source gives the legacy menu a **Manage Queues** permission gate. There is no Queues module in that permission. The entry was absent from both menus in this session, and the backend declares no standalone root. A permitted legacy session is needed to verify the migration gap. |

## Events and Ticket Types release follow-up

**Owner and review.** Organizer Tester. Backend Master and Frontend Master independently traced the legacy and new routes, controls, permissions, and writes. Release Engineering reviewed plans E2 and E2A. The independent QA Lead approved both before the corresponding browser actions. E2A used the user's explicit read-only approval for Event Templates and Event and Ticket Type Internal fees in Beta Venue `1859`.

**Scope.** Events and Ticket Types in the Organizer Dashboard. Inspect each user-facing page and control group in the source, and open each reachable read-only surface covered by the current role and fixtures. Keep a separate result for every source-listed route without live proof. The same five Venue fixtures covered draft, active assigned seating, attraction, recurring parent and child, and template. The deployed candidate SHA, another employee role, mobile viewport, and other Venue configurations were unverified. Source checkout evidence is `web-app` `b8dcfa8726db` and `showpass-frontend` `f967e4e1821c`.

| Existing fixture | What it proved |
| --- | --- |
| **Pulse Room EDM Night**, Event `651182` | Draft, six saved ticket types, General Admission `1631544`, seller-only Street Team Entry `1631548`, configured fees, Workday, saved order question, discount, package and tracking links. |
| **SPIDER MAN**, Event `646906` | Active assigned seating, published Email guests entry, and VIP `1621409`, a sold ticket with CAD 28.00 and inventory 176. |
| **1859 - Landing**, Event `643221` | Active attraction with populated sections, in-progress Overview, Clone setup, cancellation preview, and Stats & Info. |
| **Chasing Winter Music Festival** | Recurring parent with four saved dates and the December 3, 9:00 p.m. Eastern occurrence. The classic child editor was opened by source-confirmed diagnostic URL after identifying its exact slug in the classic overview and new list. |
| **NEW TEMPLATE**, Template `650896` | Approved same-Venue template list, editor, and Generate Events dialog on both surfaces. |

## TC-10 Event list, calendar and creation

**Start here:** In Beta for `1859-qa-cad`, open legacy hamburger → **Manage Events** and standalone **Build → All events**. The initial legacy entry loaded the classic Events list. A later entry redirected to `/manage/events/`. The authorized classic diagnostic `/dashboard/events/?isLegacy=true` reloaded the old list without changing the rollout setting. The reason for the redirect change was unverified.

1. Open **Upcoming** and compare the list, view controls and filters. Select **Month** in classic and wait for the dates to load. Also select **Week**, **Day** and **List** in the classic list.

   **Expected:** Staff who use the classic Organizer calendar have an equivalent route or an approved removal.

   **Actual — Failed for calendar discoverability:** Classic loaded the November calendar grid and showed **Show Parent Events Only**. Week, Day and List accepted selection. The new list displayed cards, **Upcoming**, **Recently viewed**, **Draft**, **Past**, and **Templates** for this authorized role. It has name search, start/end date filters, **Attraction events only** and **Include stats**. No Organizer calendar control was found in the new list, filter drawer, or relevant list source. New date filters limit results to a date range. Product disposition for the classic calendar was unverified.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/40-old-calendar-ready.jpg" alt="Classic Manage Events with the populated November calendar" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/41-new-no-calendar.jpg" alt="New All events showing its list controls" width="600">

2. Compare the header and event card actions. Open **Global ticket settings** on the new list. Then open Create from the classic header, the new list header, and the new **Build → Create event** menu link.

   **Expected:** Settings and event creation remain reachable through visible navigation, and the destinations are accounted for.

   **Actual — Passed for access:** **Global ticket settings** opened **Organization → Branding → Ticket settings**. The new list's **Create event** button led to classic `/dashboard/events/create/` in this rollout, as did classic Create Event. The new **Build → Create event** link opened `/manage/events/create/`. Selecting **One event** and **Several dates or showtimes** in the native form revealed event details, location, timezone, rich description, schedule and discovery controls. The several-dates form showed **Add date**. Event card shortcuts and overflow displayed edit, manage, reporting, check-in, transactions, tracking, copy, email, sellers and clone paths according to the card. Submissions and card actions that write or copy data were unrun.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/42-new-global-ticket-settings.jpg" alt="Ticket settings reached from the native Events list" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/46-native-create-several.jpg" alt="Native Create event with the Several dates or showtimes branch selected" width="600">

## TC-11 Event detail pages and nested controls

**Start here:** In both Events lists, select **Draft**, search `Pulse Room EDM Night`, and open the record-specific **Edit** action. Use **1859 - Landing** for populated attraction, in-progress Overview, Clone and cancellation preview.

1. Compare classic **Edit** sections with the owning pages in `/manage/`. On new **Basic info**, open the three **Advanced** drawers and close each without changes.

   **Expected:** Staff can locate the corresponding event setup on the same saved Event.

   **Actual — Passed for the matched setup controls:** Name, event link, media, description, category/visibility, location, timezone and dates appear under **Basic info** and its event details, date/time and discovery drawers. The drawers offer purchase button text, TBD/end-time controls, and calendar widget visibility. **Accommodations** moved to **Advanced options** alongside passwords, exchanges, transfers, third-party redirects, daily reports, post-event email, thermal text, Workday and reminders. **Legal & important info**, **Order form**, **Donations**, **Financial settings**, **Custom fees**, and **Seating** opened. In the order form, the saved **Early Entry wristband pickup** field and collection controls rendered. Event-level **Configure integration** opened a Workday dialog describing this event's financial activity. Classic Financial Settings also showed seller commission controls. The new event Financial settings page exposed payer choices. A replacement for those event-level commission inputs was unverified.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/31-pulse-order-form.jpg" alt="Saved order-form question and collection settings on the matched draft" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/31-pulse-advanced-options.jpg" alt="Advanced options on the same Beta event" width="600">

2. Open the safe Promote, Operations, Settings and reporting destinations and inspect their initial or existing-record controls. Stop at the form or preview.

   **Expected:** Each visible path loads the same Event and its owning component. Missing records and unavailable controls have explicit outcomes.

   **Actual — Passed for the opened screens:** **Discounts** opened the list, both Discount Code and Auto Discount forms, and the existing `PULSEGA1859` form through its row **Actions → Edit** menu. The saved General Admission selection was shown. **Tracking links** showed the two saved links, search/type filter, copy and Delete menu, and create dialog. **Packages** opened create setup and saved package `6594`. **Upgrades** opened its event setup dialog, and **Build → Events → Upgrade paths** opened the global list. **Sellers** showed cash and credit permission controls and seller sales limits. **Facebook** showed the Connect entry. Opening the classic Facebook screen launched a sign-in popup, which was closed without signing in or authorizing an integration. Native **Check in** loaded its ticket selection before scanning. **Transactions** displayed the event filter. **Waitlists** opened its event list. Active **Email guests** showed recipients, subject, status and refund request controls. **Publish event**, **Clone event**, and **Cancel event** showed setup or preview controls. **Branding**, **Email customization**, **Edit attraction**, **Stats & Info**, and **Seller Stats** opened. The Stats per-ticket dialog opened. Tracking-link edit, role changes, report export, and final actions were unverified or unrun as detailed below.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/62-discount-code-form.jpg" alt="Event-specific Discount Code setup" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/71-event-discount-edit-existing.jpg" alt="Saved event discount reached from its row Actions menu" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/39-new-published-email-guests.jpg" alt="Published-event Email guests composer and ticket-recipient selector" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/48-native-attraction-config.jpg" alt="Existing attraction sections on 1859 - Landing" width="600">

## TC-12 Ticket lists and ticket editors

**Start here:** In **Pulse Room EDM Night** use classic **Edit → Ticket Types** and new **Tickets**. Match the ticket name and ID before comparing controls. Repeat sold-price inspection with **SPIDER MAN → VIP**, ticket `1621409`.

1. Read saved ticket rows and settings. Open **General Admission** with the classic gear and new **Edit ticket type General Admission**. Open every visible editor section for the draft ticket under the approved access. Read the seller-only **Street Team Entry** in the new editor. Compare the sold VIP row with an unsold row.

   **Expected:** Supported ticket settings and saved values remain available for the same Event, Ticket Type, role, and gates.

   **Actual — Passed for the matched controls:** Both editors showed General Admission `1631544` and the same description, maximum purchase `8`, and Box Office cap `100`. New **Tickets** showed editing, reordering, copying and deleting controls, inventory, sold counts, prices, visibility, member scans, bulk sale start, total event inventory, default sale end, PDF terms/text, no-ticket public message and shared inventory. New editor sections opened were **Basic info**, **Appearance**, **Notifications**, **Passwords**, **Pay what you can**, **Auto-release**, **Waitlist**, **Delivery & transfers**, **Finance**, **Custom fees**, and approved **Internal fees**. **Tiered discounts** requires a separate enabled fixture. Seller-only ticket `1631548` showed **Schedule visibility flip to public**. VIP `1621409` showed price CAD 28.00, inventory `176`, and `2` sold. The native sold row price and fee-payer controls were disabled. An unsold row price remained editable. No edit was attempted.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/28-old-ticket-ga-general.jpg" alt="Classic editor for General Admission ticket 1631544 showing the original tabs" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/27-new-ticket-ga-basic.jpg" alt="New editor for the same ticket with its sections and purchase limits" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/37-new-seated-vip-finance.jpg" alt="Finance controls on the sold VIP ticket" width="600">

2. On matching General Admission `1631544`, check classic **Integrations** and **Finance**. Compare with each section of the new Ticket Type editor and the event-level Workday and fee paths.

   **Expected:** A supported legacy ticket-level financial configuration can be found on the same Ticket Type after cutover or has an approved disposition.

   **Actual — Failed for two ticket-level capabilities:** Classic **Integrations → Workday** rendered 12 fields in the live DOM, including ledger account, revenue category, fund, cost center, gift, grant, program and project reference fields. The native ticket modal had no Integrations section. **Advanced options → Workday integration** was event-scoped. Classic ticket **Finance** had **Seller Commission: Cash Sales** and **Seller Commission: Credit Sales**. New **Finance** had processing/Showpass payer settings and a custom-fee summary, and **Custom fees** showed rate cards. Neither exposed the corresponding ticket commission fields. The finance difference was visible again on sold VIP `1621409`. A supported replacement or approved omission for these ticket-level jobs was unverified. Financial processing and Workday synchronization were unrun.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/69-classic-ticket-level-workday.jpg" alt="Classic ticket Integrations tab with Workday ledger account and revenue category fields" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/70-classic-ticket-seller-commissions.jpg" alt="Classic ticket Finance with cash and credit seller commission controls" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/30-new-ga-finance.jpg" alt="Native General Admission Finance with inherited payer settings and custom fees" width="600">

| Classic editor tabs and controls | Standalone owner and outcome |
| --- | --- |
| **General** identity, description, price, inventory, sold count, external barcodes, limits, credits only, scan limit and unlimited | **Tickets** row for price and inventory, **Basic info** for identity, description, limits, credits and scanning. External-barcode display and automatic check-in require their configured fixtures. |
| **General** visibility, icon, timed public flip, start/end sale overrides and Box Office bypass, displayed ticket timing, scan start/end, low-stock display, refunds, free returns | **Basic info** and event/ticket inventory controls. Base controls and seller-only flip observed. Box Office bypass, conditional inventory/free-return variants, scan boundaries, and actual refund eligibility unrun. |
| **General** PDF ad slots and attraction image | **Appearance** showed three image controls. Upload, replace, crop and rendered PDF output unrun. |
| **General → Show ticket prices on all ticket PDFs** | Source-backed candidate. Classic renders this for **Hidden** ticket visibility and the backend still applies the setting to ticket PDFs. No editable new control found in the reviewed frontend. A saved **Hidden** ticket and resulting PDF proof are unverified. Sellers-only is a distinct visibility. |
| **Pay What You Can**, **Auto Release**, **Password**, **Waitlist** | New **Pay what you can**, **Auto-release**, **Passwords**, **Waitlist** opened. Configuration choice, rule limit/target, password Add and waitlist Enable were visible. Persisted rules, active subscribers, and immediate writes were unrun. |
| **Delivery & Transfers**, **Notifications** | New **Delivery & transfers** showed transfers, scheduled-delivery transfer, E-ticket fee, Standard shipping and Will call/pick up. **Notifications** showed employee pickers and purchase-email PDF exclusion. Alternative methods, recipient threshold, voucher and actual delivery require additional states or execution. |
| **Tiered Discounts** | Source maps the section and requires Venue `allow_tiered_discounts` and an eligible persisted ticket. It was absent in the selected fixture. Assignment isolation and subtotal proof were unrun. [Known scope regression and fixture](https://showpass.atlassian.net/browse/SPW-20167) |
| **Finance**, **Internal Fees** | Finance and custom fee cards opened. See TC-14 for approved internal fee displays. Ticket seller-commission overrides remain the observed gap above. |
| **Integrations** | Ticket-level Workday fields visible in classic on this fixture. Ticket-level provider variants require their own configured ticket. New event-level dialog is reachable and has event scope. |
| **Payment Plans** | Source-backed candidate. Classic requires Venue `allow_payment_plans` and a saved non-template Event. No section in the reviewed new modal. No enabled classic fixture was observed and no approved removal was identified. |
| **Resale** | Visible in classic. Expected omission from the native ticket configuration migration under **Won’t Do**. Customer resale and existing setup remain separate behavior. [SPW-20282](https://showpass.atlassian.net/browse/SPW-20282) |

The existing [Ticket controls and case ledger](../Events/02%20Manage/02%20Tickets.md#ticket-modal-parity-review--2026-10-17) maps 13 classic tabs, 12 new sections and 53 classic ticket bindings. Use it for conditional subfields and saved outcomes. The modal implementation Jira defines the 12 native sections. [SPW-20487](https://showpass.atlassian.net/browse/SPW-20487)

## TC-13 Published seating and recurring occurrences

**Start here:** Open **SPIDER MAN** and **Chasing Winter Music Festival** from **Upcoming**. Use the same named records in both shells.

1. Open the classic **Assigned Seating** and new **Seating** surfaces for SPIDER MAN. Verify the event context, then open the published native **Email guests** page.

   **Expected and actual — Passed for read-only entry:** Classic and new seating paths opened for the same event. The native published Email guests page showed the saved ticket-type recipient choices. Individual seat assignment, map edit/save, guest send, ticket delivery and entry were unrun.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/38-new-seated-map.jpg" alt="The native Seating surface for the published event" width="600">

2. Open the recurring parent in Edit. In the new list, expand **4 events** and select **Edit** for the December 3 occurrence. On classic Overview, identify the same occurrence by its Check In link and use its exact authorized diagnostic Edit URL. Inspect the resulting child context and the new Tickets and Seating entries.

   **Expected and actual — Passed for observed paths:** Both parent editors showed the schedule and native **Add date**. The native list rendered four separate occurrence cards. The exact December 3 child opened from the native card with Tickets, Seating, and Order form. Classic diagnostic Edit showed **Recurring Event - Child Event**, Event Date & Time, and Ticket Types. Native Tickets showed General Admission and Early Bird, separate sold counts and shared inventory controls. Native Seating reached the occurrence route. The classic Overview Check In link established the same occurrence identity. A classic list-to-child Edit navigation path and the distinct native child Manage shortcut were unverified.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/64-native-recurring-occurrences.jpg" alt="The parent event's four occurrences in All events" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/67-native-occurrence-ticket-controls.jpg" alt="Ticket controls on the December 3 occurrence" width="600">

## TC-14 Templates and Internal fees

**Start here:** Use the explicitly approved Admin-only organizer screens in Beta Venue `1859`. For Templates use **NEW TEMPLATE** `650896`. For fees use **Pulse Room EDM Night** `651182` and **General Admission** `1631544`.

1. From both Events lists select **Templates**, clear the search, open the same template using **Edit**, and open **Generate Events** from its edit menu. Inspect the date-selection controls with zero selected. Close the dialog.

   **Expected and actual — Passed for the approved read-only paths:** Both lists showed the template and both editors opened it. The classic modal and new dialog showed date selection, **Select All**, **Clear**, and `0 dates selected`. Native **Generate Events** was disabled with no selection. Native template Tickets, Order form, Financial settings and Advanced routes were also opened. Template generation, clone, creation, and the non-admin denial were unrun. The true list is the **Templates** tab of Events. Source placeholder aliases do not establish a missing Templates feature.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/58-classic-template-generate-setup.jpg" alt="Classic Generate Events setup with zero dates selected" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/59-native-template-generate-setup.jpg" alt="Native Generate Events setup for the same template" width="600">

2. In classic open **Edit → Financial Settings → Edit Service Fee Settings**. In new open Event **Internal fees**. Then open each General Admission editor and select **Internal Fees** / **Internal fees**.

   **Expected and actual — Passed for scope and load:** Event rates and ticket rates opened in both editors. The native event page embedded the event scope with Venue `1859` and Event `651182`. The native ticket modal embedded the ticket scope with the same event and ticket `1631544`. Both displayed rate-card groups and inherited Organizer settings. Rate-card edits, overrides, resets, sold admin restrictions and saved readback were unrun.

   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/53-native-event-internal-fees.jpg" alt="Event-scoped Internal fees for Pulse Room EDM Night" width="600">
   <img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/55-native-ticket-internal-fees.jpg" alt="Ticket Type Internal fees in the General Admission editor" width="600">

### Event route and component ledger

This accounts for all 57 page files under `/manage/events/` in the reviewed frontend. Paths in the second column are relative to `/manage/events/`. Browser execution is listed separately for each route or action, including paths that were source-only or unrun. The full page-based [Events case inventory](../Events/event-management-qase-test-cases.md) gives the corresponding legacy function and existing case IDs.

| Page or family | Source route files | Beta evidence and remaining gap |
| --- | --- | --- |
| All events and navigation | `index.tsx` | Opened both actual lists. Verified Draft/Upcoming records, Calendar omission, filters, overflow, Recently viewed/Past tabs and authorized Templates. Pagination, cross-role and mobile operation unrun. |
| Event create and category fields | `create.tsx`, `category-additional-fields/[category_id].tsx` | Classic create and both native schedule setups opened. Separate category field route and record-specific fields source-only. Publication/save unrun. |
| Global ticket settings and hardcopy | `settings/index.tsx`, `order-hardcopy.tsx` | Global ticket settings opened the real Organization Ticket settings owner. `/events/settings/` is a placeholder alias. Hardcopy order page/physical fulfillment unrun. |
| Templates | `templates/index.tsx`, `templates/[template-id].tsx`, `templates/create.tsx` | Actual list uses Events tab and existing template editor uses shared `[slug]` routes. Two aliases are placeholders. Create template entry observed, form unrun. |
| Global upgrades | `upgrade-paths/index.tsx` | **Build → Events → Upgrade paths** opened the global destination with search and Create controls. The event-scoped list and create dialog opened separately. |
| Event entry and overview | `[slug]/index.tsx`, `[slug]/overview.tsx`, `[slug]/basic-info.tsx` | Visible detail and Basic info, in-progress Overview, recurring and template states opened. Bare slug alias source-only. Other status cards and mobile controls unrun. |
| Ticket lists and event settings | `[slug]/ticket-types/index.tsx`, `[slug]/legal.tsx`, `[slug]/order-form.tsx`, `[slug]/donations.tsx`, `[slug]/finance.tsx`, `[slug]/custom-fees.tsx`, `[slug]/advanced.tsx`, `[slug]/internal-fees.tsx` | Native owning panels opened. UI control relationships, fee inheritance and conditional sections in TC-11, TC-12 and TC-14. Saves, rule validation, provider effects and money outcomes unrun. |
| Seating | `[slug]/seating/index.tsx`, `[slug]/seating/map-editor.tsx` | Map picker and existing seating entry opened. Occurrence route reached. Dedicated map editor, geometry, seat assignment, exports and inventory impact unrun. |
| Discount and tracking actions | `[slug]/discounts/index.tsx`, `[slug]/discounts/create.tsx`, `[slug]/discounts/edit.tsx`, `[slug]/tracking-links/index.tsx` | Discount list, both create variants, saved discount Edit, populated tracking list and create dialog opened. Tracking edit and all submissions unrun. |
| Packages | `[slug]/packages/index.tsx`, `[slug]/packages/create.tsx`, `[slug]/packages/[package-id].tsx` | Opened list, setup, and saved Package `6594`. Component changes, packaging stock, and buyer fulfillment unrun. |
| Upgrades | `[slug]/upgrade-paths/index.tsx`, `[slug]/upgrade-paths/create.tsx`, `[slug]/upgrade-paths/[upgrade-id].tsx` | Parent list and create dialog opened. No existing path on the Draft for detail validation. Offer purchase unrun. |
| Sellers and Seller Stats | `[slug]/sellers/index.tsx`, `[slug]/sellers/create.tsx`, `[slug]/sellers/[seller-id].tsx`, `[slug]/sellers/stats.tsx` | Seller list and Seller Stats opened, with control observation for the current role. Separate seller create/detail pages and reseller role gates unrun. Seller Stats entry parity has open work. [SPW-21319](https://showpass.atlassian.net/browse/SPW-21319) |
| Facebook and livestream | `[slug]/socials/index.tsx`, `[slug]/socials/facebook.tsx`, `[slug]/live-stream.tsx` | Facebook opened from the owning sidebar at `/socials/`. Alternate Facebook route source-only. Virtual/live-stream Venue setup and provider authorization unrun. |
| Organizer messaging and reporting | `[slug]/email-guests.tsx`, `[slug]/email-customization.tsx`, `[slug]/stats-info.tsx`, `[slug]/transactions.tsx`, `[slug]/check-in.tsx` | Opened Email guests and customization, Stats & Info and per-ticket stats, event transactions and Check-in setup. Sends, sales/earnings reconciliation, exports, and admission unrun. |
| Waitlists | `[slug]/waitlist.tsx`, `[slug]/waitlist/[id].tsx` | Event list and ticket Enable control opened. Subscriber detail, allocation and fulfillment require an existing eligible fixture and action scope. |
| Publication, clone and cancel | `[slug]/publish.tsx`, `[slug]/request-publish.tsx`, `[slug]/clone.tsx`, `[slug]/clone-template.tsx`, `[slug]/cancel.tsx` | Native Publish, Clone and Cancel setup or preview opened. No active approval-workflow fixture for Request publish. Clone template entry visible, setup unrun. Publication, generation, cloning, cancellation and refunds unrun. |
| Branding and attraction | `[slug]/branding.tsx`, `[slug]/branding/checkout.tsx`, `[slug]/edit-attraction.tsx` | Branding fields and populated attraction sections opened. Separate checkout branding/digital wallet route and external output unrun. |
| Ticket credits | `[slug]/ticket-credits/index.tsx`, `[slug]/ticket-credits/create.tsx`, `[slug]/ticket-credits/[credit-id].tsx` | Source routes redirect to the Organization Ticket credits owner. Prior navigation audit observed **Promote → Ticket credits**. Scoped redirect and saved credit workflows unrun in this pass. |

Classic comparison owners included separate location/date/accommodations sections, legacy calendar, classic create wizard, event edit/clone, organizer settings, global stats, ordered PDFs, template generation, seller and ticket reports. The classic create wizard and all-events Stats have registered routes and no established visible entry in this session. The event-specific Stats & Info page did open. The historical [migration route inventory](../../../showpass-frontend/docs/plans/angular-migration.md) predates shipped routes and is useful for legacy names. Current owners are in the [new event routes](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/constants/events-detail-routes.ts) and [classic event sidebar](../../../web-app/apps/main/templates/tickets/events/manage/partials/_event-manage-sidebar.html).

### Release evidence still required

**QA Lead decision:** Ready for Engineering as a scoped evidence handoff.

**Release recommendation:** Decision blocked by named missing evidence. The deployed release candidate is unidentified. The high-risk checks below need execution on that candidate or equivalent verifiable results.

| Release gate | Related coverage and remaining proof |
| --- | --- |
| Edit and reopen existing tickets | Existing Qase [SPT-5730](https://app.qase.io/case/SPT-5730), [SPT-5749](https://app.qase.io/case/SPT-5749), [SPT-5750](https://app.qase.io/case/SPT-5750) cover scoped saves, cancellation and combined sections. Prove the saved ticket and an untouched sibling, with effective fee and visibility values. Reconcile `Continue` followed by Tickets **Save** as shown by this draft against the deployed build. |
| Sold tickets, money and inventory | Prove a permitted unsold edit and the rejection/preservation of sold price and fees. Complete a clean purchase with independent fee and order totals, confirm issuance and sale count, then exercise retry and stock limits. Case definitions exist, including [SPT-5742](https://app.qase.io/case/SPT-5742) and [SPT-5743](https://app.qase.io/case/SPT-5743). Candidate execution remains **Not run**. |
| Schedule, visibility and access | Verify saved sale and scan windows against public and Box Office availability, a recurring occurrence, early/late scan outcomes, password access, and a venue with assigned seating. [SPT-5733](https://app.qase.io/case/SPT-5733) · [SPT-5734](https://app.qase.io/case/SPT-5734) · [SPT-5476](https://app.qase.io/case/SPT-5476) |
| Publication, cancellation, email and reporting | Verify final published state and customer entry, cancellation/refund money, existing recipient delivery, and sales/revenue reconciliation independently on approved fixtures. Visible setup did not establish these outcomes. |
| Legacy jobs with no visible replacement | Get an accountable disposition for the Organizer calendar, ticket Workday and ticket seller commissions. Exercise Payment Plans and Hidden ticket PDF pricing with the required existing settings when available. A Venue setting only exposes its matching feature or classic baseline. It will not supply an absent native control. |

Existing Playwright definitions cover the non-admin Templates denial, Events tabs/filters and selected card destinations for single and recurring records, including Recently viewed and the recurring date expander. The inspection found no candidate-specific execution result. The Qase links are saved definitions from the vault inventory. No test runner or external write was started by this review. [Manage Events Playwright tests](../../../showpass-playwright/tests/web/dashboard/build/events/all-events/manage-events.test.ts) · [Event card Playwright tests](../../../showpass-playwright/tests/web/dashboard/build/events/all-events/manage-event-card-actions.test.ts)

## Other source findings

- Direct legacy route names also exist for Surveys, global Event Stats, and Streaming Creator tools. This pass did not establish their visible legacy entry paths for this employee or an approved retirement decision. They remain unverified as parity gaps. The event-specific Live stream page is a separate function.
- The standalone **Organization → Integrations → Marketplace** link was visible. Source shows that the page embeds the legacy provider marketplace. Individual provider flows were untested. The old Marketplace product catalog is a different screen, now under **Build → Products**.
- The local backend used for this comparison was `b8dcfa8726db`, as described in [[01 Repositories/Backend - web-app]]. The local frontend was `f967e4e1821c`. References include the [legacy drawer](../../../web-app/apps/main/templates/navigation/dashboard/side-menu.html), [Dashboard root mappings](../../../web-app/apps/users/dashboard/feature_roots.py), [legacy Box Office view](../../../web-app/apps/tickets/dashboard/box_office/views.py), [standalone navigation source](../../../showpass-frontend/packages/core/src/app-contexts/dashboard/components/navigation/DashboardNavBarUserMenu/hooks/route-sections/) and [Bulk scan placeholder](../../../showpass-frontend/packages/next-app/pages/manage/box-office/bulk-scan/index.tsx).

## Postconditions and cleanup

The run opened two temporary Beta tabs and closed both. The original Shipping & fulfillment tab remained open at its starting address. No Organizer settings, incident records, sales, fees, permissions, feature flags, or dashboard switch preferences were changed. Screenshots are stored in the ignored local QA Evidence folder. The existing Jira issues were read during follow-up.

The deeper Events pass left Event and Ticket Type data untouched. It added browser-local Recently viewed entries, changed temporary list filters and closed the audit tabs. The classic Facebook page launched a sign-in popup during page load. I closed it without signing in. The original user tabs, including the Transactions tab on resume, were left open.

## Results

The seven modules listed in Enabled modules were already on. Incidents remains a tracked Dashboard gap. The deeper Events pass verified that the three listed legacy controls lack visible replacements in the inspected native paths. Core saved and downstream workflows remain untested for the release candidate.

| Check and step | Status | Bug | What happened |
| --- | --- | --- | --- |
| [TC-01 · Landing pages](#tc-01-landing-pages) | Passed | — | Same seven quick links and analytics components in this rollout. |
| [TC-02 · Organizer navigation](#tc-02-organizer-navigation) | Failed | [BUG-01](#bug-01-incidents-tracking) | Incidents had no visible equivalent. Other mappings and their proof depth are listed above. |
| [TC-03 · Incidents](#tc-03-incidents) | Failed | [BUG-01](#bug-01-incidents-tracking) | Existing legacy page and enabled module, with no standalone entry. The migration is in Code Review. |
| [TC-04 · Box Office Bulk scan](#tc-04-box-office-bulk-scan) | Expected omission | — | Beta showed the placeholder. Jira closed the migration as **Won’t Do**. Classic workflow unrun. |
| [TC-05 · Product categories](#tc-05-product-categories) | Passed | — | The Manage categories modal opened from All products. |
| [TC-06 · Widgets](#tc-06-widgets) | Passed | — | Widgets opened and showed links for both widget types. |
| [TC-07 · Custom Fees and Payouts](#tc-07-custom-fees-and-payouts) | Passed | — | Both owning screens opened from Finance in the tested session. |
| [TC-08 · Organization public profile](#tc-08-organization-public-profile) | Passed | — | The public profile link survives under Organization settings → General. |
| [TC-09 · Venue enablement](#tc-09-venue-enablement) | Passed | — | All seven displayed modules were on. |
| [TC-10 · Calendar, step 1](#tc-10-event-list-calendar-and-creation) | Failed | [BUG-02](#bug-02-event-calendar-missing-from-all-events) | Classic calendar loaded. No native equivalent was found in the inspected paths. |
| [TC-10 · List, settings and creation, step 2](#tc-10-event-list-calendar-and-creation) | Passed | — | Event list, ticket settings and Create destinations opened. |
| [TC-11 · Event detail pages and nested controls](#tc-11-event-detail-pages-and-nested-controls) | Passed for opened controls | — | Owning pages and available nested forms loaded. Route- or fixture-specific gaps are in the ledger. |
| [TC-12 · Matched tickets and sold lock, step 1](#tc-12-ticket-lists-and-ticket-editors) | Passed | — | Saved values and the sold VIP price lock were visible. |
| [TC-12 · Ticket Workday and commissions, step 2](#tc-12-ticket-lists-and-ticket-editors) | Failed | [BUG-03](#bug-03-workday-fields-missing-from-the-ticket-editor), [BUG-04](#bug-04-seller-commission-fields-missing-from-ticket-finance) | Classic controls absent from the inspected new ticket paths. |
| [TC-13 · Published seating and recurring occurrences](#tc-13-published-seating-and-recurring-occurrences) | Passed for observed paths | — | Published seating entry, recurring parent and exact child inspection. Diagnostic classic child Edit used. |
| [TC-14 · Templates and Internal fees](#tc-14-templates-and-internal-fees) | Passed for read-only access | — | Same template editor and Generate setup, event-scoped and ticket-scoped fee editors. |

## Issues

These are the four differences observed in Beta. Incidents is tracked in Jira. The other three are draft write-ups with the proposed migration expectation stated in each one.

### BUG-01 Incidents tracking

**GIVEN** In Beta, I’m signed in to `1859-qa-cad` (Venue `1859`) as an employee who can open **Incidents**. The Organization’s **Incidents** module is enabled.

**WHEN** I open the legacy Dashboard’s hamburger menu and choose **Manage → Incidents**, then open `/manage/` for the same Organization, check **Operations**, and search `Incidents` in **Search dashboard…**.

**THEN** Classic **Incidents** opens with **New Incident** and **Incident Stats**. The new **Operations** menu has no Incidents entry, and search shows **No matching pages**. Staff need a supported entry or handoff so they can log and review incidents after cutover.

The existing migration issue was **Medium** and in **Code Review** when checked. [SPW-21244](https://showpass.atlassian.net/browse/SPW-21244) · [TC-03 walkthrough](#tc-03-incidents)

<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/05-legacy-incidents.jpg" alt="Classic Incidents page with New Incident and Incident Stats" width="600">
<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/06-manage-search-incidents.jpg" alt="New Dashboard search for Incidents returns No matching pages" width="600">

### BUG-02 Event calendar missing from All events

**GIVEN** In Beta, I’m signed in to `1859-qa-cad` with access to **Manage Events** and the **Upcoming** list has events.

**WHEN** I open classic **Manage Events → Upcoming → Month**, then open the new Dashboard’s **Build → All events → Upcoming** and inspect the list header and filters for the same Organization.

**THEN** Classic displays a populated calendar and **Month**, **Week**, **Day**, and **List** controls. The new page displays event cards and date filters with no equivalent calendar control in the inspected paths. The proposed migration expectation is a supported calendar view so staff can see events across dates in one grid.

[TC-10 walkthrough](#tc-10-event-list-calendar-and-creation)

<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/40-old-calendar-ready.jpg" alt="Classic Manage Events displays the populated November calendar and view controls" width="600">
<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/41-new-no-calendar.jpg" alt="New All events Upcoming shows event cards and filters with no calendar selector" width="600">

### BUG-03 Workday fields missing from the ticket editor

**GIVEN** In Beta for `1859-qa-cad`, I can edit the draft **Pulse Room EDM Night** (Event `651182`). Its **General Admission** Ticket Type is `1631544`, and classic ticket **Integrations** displays the Organization’s Workday fields.

**WHEN** In classic **Manage Events**, I open **Pulse Room EDM Night → Edit → Ticket Types**, select the gear for **General Admission**, and open **Integrations**. In `/manage/`, I open the same draft through **Build → All events → Draft → Edit → Tickets → Edit ticket type General Admission** and inspect the editor sections. I also open the event’s **Advanced options → Configure integration** to verify its scope.

**THEN** Classic exposes ticket-specific Workday ledger, revenue category, and worktag fields. The new ticket editor has no **Integrations** section, and the new **Configure integration** dialog describes the event’s financial activity. The proposed migration expectation is a supported way to maintain Workday settings for an individual Ticket Type. Workday synchronization was outside this read-only check.

[TC-12 walkthrough](#tc-12-ticket-lists-and-ticket-editors)

<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/69-classic-ticket-level-workday.jpg" alt="Classic Ticket Type Integrations shows Workday reference fields" width="600">
<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/27-new-ticket-ga-basic.jpg" alt="The new editor for Ticket Type 1631544 shows its section list without Integrations" width="600">

### BUG-04 Seller commission fields missing from Ticket Finance

**GIVEN** In Beta for `1859-qa-cad`, I have access to **Finance** for **Pulse Room EDM Night → General Admission** (Event `651182`, Ticket Type `1631544`). The Organization uses configured fees.

**WHEN** In classic **Manage Events**, I open **Pulse Room EDM Night → Edit → Ticket Types**, select the gear for **General Admission**, and open **Finance**. In `/manage/`, I open the same Draft through **Build → All events → Draft → Edit → Tickets → Edit ticket type General Admission** and inspect **Finance** and **Custom fees**.

**THEN** Classic displays **Seller Commission: Cash Sales** and **Seller Commission: Credit Sales**. The new editor displays Processing and Showpass fee settings and custom rate cards, with no matching ticket commission inputs in those sections. The proposed migration expectation is a supported way to manage cash and credit seller commissions for the ticket. The audit verified the controls directly. It did not check changes to seller earnings.

[TC-12 walkthrough](#tc-12-ticket-lists-and-ticket-editors)

<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/70-classic-ticket-seller-commissions.jpg" alt="Classic ticket Finance displays seller commissions for cash and credit sales" width="600">
<img src="../../99%20Archive/QA%20Evidence/Dashboard/2026-11-27-beta-parity/events-deep/30-new-ga-finance.jpg" alt="New ticket Finance shows fee-payer selectors and custom fee information" width="600">
