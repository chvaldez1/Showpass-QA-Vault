---
title: Pulse Room EDM Night - Beta Draft
date: 2026-11-26
tags:
  - qa/browser-testing
  - events
---

# Pulse Room EDM Night

The Organizer Builder resumed Event **651122** at its existing Beta editor, added the missing description and doors time, and saved two ticket types while it was in Draft. Its one non-recurring show runs from **November 12, 2032 at 9:00 p.m. to November 13 at 2:00 a.m.** in `America/Vancouver` at **The Pearl**, 881 Granville St, Vancouver, BC. [Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/)

**November 29 Crew Pass for Venue 2353.** The Organizer Builder used the ticket type the user created on Event **651122** and saved **Pulse Room Crew Pass**, Preset Package **6595**. It contains three General Admission tickets for CAD $95 before fees and taxes. The Crew Pass tier is Hidden. The Order form saved successfully, and the wristband question reopened with Early Entry as the sole selection. [Crew Pass](https://beta.showpass.com/manage/events/pulse-room-edm-night/packages/6595/) · [Saved configuration](#tc-25-save-the-pulse-room-crew-pass)

**Earlier November 29 update for Venue 2353.** The original Event **651122** already showed **Live** and **Selling now**, with zero sold out of 102 and CAD $0.00 net revenue. Both arrival notes reappeared after reload. The EDM branding, purchase confirmation and reminder templates, and **Pulse Room - Night Guide** tracking link reopened with their saved values. The Legal save warning blocked **Advanced options** and the **Order form** at the time of that review. See [the November 29 tab review](#november-29-tab-review-for-venue-2353).

**Enriched Draft.** Plan 6 reused this record and both existing tiers. The listing now describes the sets and two arrival times. A new **Early Entry** tier connects a separate scan start with its own checkout question. A separate **General Admission** discount gives the same mixed cart a pricing comparison.

**November 27 update.** **Late Set Entry** is the fourth saved tier. The General Admission → Early Entry upgrade is **Blocked** because the destination picker excludes the Draft Event.

**Venue 1859 copy.** A separate Draft, **651182**, now exists under **1859-qa-cad** with The Pearl Location **16168**, four new CAD ticket types, the Early Entry-only wristband question and GA-only code `PULSEGA1859`. The source is Event **651122** in Venue **2353**. [1859 editor](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/basic-info/)

**Venue 1859 regression setup.** Event **651182** now has six ticket types, including the public **Pulse Room Crew Pass** Preset Package and seller-only **Street Team Entry**. Two tracking links give the seller tier different visibility paths. Event-specific customer, exchange and transfer limits, thermal ticket text and an arrival note were saved. [Packages](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/packages/) · [Tracking links](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/tracking-links/) · [Advanced options](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/advanced/)

**Venue 1859 upgrade.** Event **651182** showed **Live** on November 27, 2026. The Organizer Builder saved and reopened one **General Admission → Early Entry** replacement on the same Event. The previous Draft destination check is recorded in TC-17. [Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/upgrade-paths/)

## Confirmed bugs

No bugs were confirmed during the saved Draft setup.

## Test index

- [TC-01 Save the missing Event details](#tc-01-save-the-missing-event-details)
- [TC-02 Save and reopen the two ticket types](#tc-02-save-and-reopen-the-two-ticket-types)
- [TC-03 Save distinct Early Entry and standard scan starts](#tc-03-save-distinct-early-entry-and-standard-scan-starts)
- [TC-04 Scope a required wristband question](#tc-04-scope-a-required-wristband-question)
- [TC-05 Save the General Admission checkout discount](#tc-05-save-the-general-admission-checkout-discount)
- [TC-06 Complete the EDM listing](#tc-06-complete-the-edm-listing)
- [TC-07 Configure the General Admission upgrade](#tc-07-configure-the-general-admission-upgrade)
- [TC-08 Add Late Set Entry and preserve ticket scope](#tc-08-add-late-set-entry-and-preserve-ticket-scope)
- [TC-09 Recreate the Draft in Venue 1859](#tc-09-recreate-the-draft-in-venue-1859)
- [TC-10 Recreate the four ticket types in Venue 1859](#tc-10-recreate-the-four-ticket-types-in-venue-1859)
- [TC-11 Save the Early Entry question in Venue 1859](#tc-11-save-the-early-entry-question-in-venue-1859)
- [TC-12 Save the GA-only discount in Venue 1859](#tc-12-save-the-ga-only-discount-in-venue-1859)
- [TC-13 Save the Crew Pass and Street Team tiers](#tc-13-save-the-crew-pass-and-street-team-tiers)
- [TC-14 Create the Custom and Quick Purchase links](#tc-14-create-the-custom-and-quick-purchase-links)
- [TC-15 Save the event limits and thermal ticket text](#tc-15-save-the-event-limits-and-thermal-ticket-text)
- [TC-16 Add the wristband arrival note](#tc-16-add-the-wristband-arrival-note)
- [TC-17 Check the 1859 upgrade destination](#tc-17-check-the-1859-upgrade-destination)
- [TC-18 Save and preview the 1859 event branding](#tc-18-save-and-preview-the-1859-event-branding)
- [TC-19 Save the 1859 General Admission upgrade](#tc-19-save-the-1859-general-admission-upgrade)
- [TC-20 Save arrival notes and check the Event save status](#tc-20-save-arrival-notes-and-check-the-event-save-status)
- [TC-21 Save the original Event branding](#tc-21-save-the-original-event-branding)
- [TC-22 Save the purchase confirmation and reminder](#tc-22-save-the-purchase-confirmation-and-reminder)
- [TC-23 Save the Night Guide tracking link](#tc-23-save-the-night-guide-tracking-link)
- [TC-24 Check whether the Live Event is ready for an upgrade or package](#tc-24-check-whether-the-live-event-is-ready-for-an-upgrade-or-package)
- [TC-25 Save the Pulse Room Crew Pass](#tc-25-save-the-pulse-room-crew-pass)

## Setup and scope

The signed-in Organizer used Showpass Beta in the existing Codex in-app browser on November 26, 2026. The active Organization was **Organization With Refund Protection Disabled**, Venue **2353**. The General page showed **Canadian Dollars**. The deployed build was unknown. The Release Engineer and QA Lead approved Plan 4 and its revision, Plan 5, which used the already saved schedule to choose doors and Early Bird timing. The run retained the existing Event and Location plus the newly saved fields and tickets for review.

**Plan 6.** Both Masters reviewed the admission, question and pricing rules. The Release Engineer recommended the exact Draft configuration and the QA Lead approved it before edits. The Builder began in the existing **Basic info** editor, verified the active Organization and Draft, and used the native **Tickets**, **Order form**, and **Discounts** pages. The two original ticket rows showed zero sold and the Venue Holds page showed no holds. The artwork, Event time, Location and existing ticket prices, stock and sale windows were carried forward. Scan ends and custom show times were left blank because all three tiers cover the same performance. The artist fields were left open for confirmed talent.

**Plans 7 and 7B, November 27, 2026.** The Organizer Builder continued from the open **Tickets** page in Beta Venue **2353**. Both Masters and the Release Engineer reviewed the checkout and admission rules, and the QA Lead approved the exact revisions. After the Draft picker blocked the upgrade, Plan 7B covered the independent Late Set tier and the narrow correction to preserve the existing wristband question's scope.

**Plan P1859, November 27, 2026.** The Organizer Builder verified **1859-qa-cad**, Venue **1859**, and **Canadian Dollars** in Organization settings. Both Masters confirmed that **Clone event** is limited to the active Venue. The Release Engineer and independent QA Lead approved a new isolated Draft and the required Location record. The source Event remained intact. The original artwork was left for the user. The source had no saved upgrade path, and the target **Upgrades** page was verified empty. No sale, scan or release checks were run. [Clone source validation](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/venue_based/serializers/events.py:1428>)

## TC-01 Save the missing Event details

**Start here.** In Beta for Venue 2353, open Event 651122 and select **Basic info**. The existing record is in **Draft** and already has **Music**, the saved **The Pearl** location, and the overnight schedule above. The description and doors time are blank.

1. Enter `A single evening of house, techno, and bass music with one main room. Early Bird and General Admission tickets cover the same show. This is a fictional Showpass QA event.` in **Event description**. Select **Add Open Time**, keep November 12, 2032 and choose **8:30 PM** for **Doors open time**. Select **Save changes**, wait for **Event updated successfully**, then reload **Basic info**.

   **Expected.** The description and 8:30 p.m. doors persist. Event 651122 stays Draft with the same name, category, Location and performance schedule.

   **Actual — Passed.** The success message appeared. After reload, the description, doors date and time, Draft status, **Music**, `America/Vancouver` and both performance dates and times persisted. The selected Location was **The Pearl**, ID `16162`. [Reopened Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night/basic-info/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-26/basic-info.jpg|600]]

## TC-02 Save and reopen the two ticket types

**Start here.** On Event 651122, open the Event section menu and select **Tickets**. The Draft had no ticket types. The active Venue uses CAD.

1. Use **Add ticket type** twice. Enter **Early Bird**, inventory **20**, price **25.00**, and **General Admission**, inventory **60**, price **35.00**. Select **Save** on **Tickets**. After the two rows become editable, select **Edit ticket type Early Bird**. Under **Override sales times**, leave **Sale starts on** blank and set **Sale ends on** to November 9, 2032 at **8:00 PM PT**. Select **Continue**, then **Save** on **Tickets**. Reload the page and open each tier once.

   **Expected.** The rows show their distinct prices, inventory and zero sold. Early Bird keeps its cutoff. General Admission keeps the Event's default end of sale, November 13 at 2:00 a.m. PT. The Event stays Draft.

   **Actual — Passed.** The reopened rows showed Early Bird **1631433**, CAD 25.00, inventory 20 and zero sold, and General Admission **1631434**, CAD 35.00, inventory 60 and zero sold. Early Bird reopened with the November 9 cutoff and blank sale-start override. Both General Admission overrides were blank and its default end of sale showed November 13 at 2:00 a.m. PT. [Reopened Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-26/tickets.jpg|600]]

## TC-03 Save distinct Early Entry and standard scan starts

**Start here.** In the existing Beta Draft **651122**, select **Tickets**. Confirm Early Bird **1631433** and General Admission **1631434** are unsold and the Venue has no holds. Use the existing Vancouver schedule and CAD.

1. Select **Add ticket type**. Enter **Early Entry**, inventory `12` and price `49.00`, leave visibility **Public**, and save the **Tickets** page. Edit the new row. Set **Maximum purchase limit** to `2`. Under **Ticket timing**, set **Custom door time** and **Custom scan start time** to November 12, 2032 at 8:00 p.m. Pacific. Add the Early Entry wristband and full-show description. Select **Continue**, then **Save** on **Tickets**.

   **Expected.** One new saved ticket has its own earlier doors and scan start, keeps the Event's show times, and limits a public transaction to two tickets.

   **Actual — Passed.** Reopened **Early Entry 1631439** with both 8:00 p.m. overrides, maximum `2`, CAD 49.00 and inventory 12. **Delivery & transfers** showed **Electronic ticket** and no shipping or will-call delivery. Wristband pickup is an arrival instruction for the electronic ticket.

2. Edit the two standard tiers. Add the full-show and 8:30 p.m. entry descriptions. Set each tier's **Custom scan start time** to November 12 at 8:30 p.m. Pacific. Select **Continue** on each editor, save the **Tickets** page, and reopen all three rows.

   **Expected.** The standard tiers have their own 8:30 p.m. scan starts. Early Entry retains 8:00 p.m. Neither standard tier changes ID, price, stock, inherited doors, purchase limit or sale cutoff.

   **Actual — Passed.** Reopened both standard IDs with 8:30 p.m. scan starts, inherited doors and no scan end. Early Bird still has its November 9, 8:00 p.m. sale cutoff. General Admission still inherits the November 13, 2:00 a.m. sale end. All three remained unsold. [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/) · [SPT-5731 purchase limit](https://app.qase.io/case/SPT-5731) · [SPT-5733 saved scan and door overrides](https://app.qase.io/case/SPT-5733) · [SPT-5734 inherited-time comparison](https://app.qase.io/case/SPT-5734)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-26/enrichment-tickets.jpg|600]]

## TC-04 Scope a required wristband question

**Start here.** Open **Order form** on the same Draft after Early Entry exists. **Standard Info** is selected. The form has no custom fields and **Collect information after payment** is off.

1. Turn on **Collect guest information per ticket**. Select **Add field → Dropdown** and set **Title** to `Early Entry wristband pickup`. Set help text to `Choose when you plan to pick up your Early Entry wristband at The Pearl.` Enter `8:00–8:15 p.m.` and `8:15–8:30 p.m.`. Turn **Required** on. Under **Ticket type applicability**, clear Early Bird and General Admission so only Early Entry is selected. Select **Save**. Reload and reopen the field.

   **Expected.** The two required-choice values and sole ticket scope persist. Checkout-time collection and the prior Box Office enforcement setting stay in effect. The Event-wide per-ticket switch also governs ordinary guest details.

   **Actual — Passed.** The reopened field was a required **Dropdown**, with the two stated options and **1 selected**. Only **Early Entry** was checked. **Standard Info** and pre-payment collection remained selected, per-ticket collection was on, and the Box Office toggle was still off. [Order form](https://beta.showpass.com/manage/events/pulse-room-edm-night/order-form/) · [SPT-3253 ticket-scoped question](https://app.qase.io/case/SPT-3253)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-26/enrichment-order-form.jpg|600]]

## TC-05 Save the General Admission checkout discount

**Start here.** Open **Discounts** from Event 651122. The **Discount Codes** tab was empty before this save. General Admission **1631434** already exists.

1. Select **Create Discount**. Enter `PULSEGA651122` and description `Pulse Room General Admission only`. Choose `$`, amount `5.00`, **Individual items** and **Certain items of this type**. Under **Pulse Room EDM Night**, clear Early Bird and Early Entry and leave General Admission checked. Enter **Usage limit per customer** `1`, **Item limit per customer** `1` and **Overall usage limit** `8`. Keep **Starts** at **Now** and **Ends** at **Never**. Keep only **Online public checkout** checked. Select **Save** once. Open the resulting row through **Actions → Edit**.

   **Expected.** One active code is saved with zero uses, one eligible tier and the selected channel and limits. The code has no scheduled end and is still subject to the existing GA sale window.

   **Actual — Passed.** The list showed `0 / 8`. Discount **283471** reopened with CAD 5.00 off individual items, only General Admission selected, all three limits, **Now / Never**, and Online public checkout as the sole accepted location. [Reopened discount](https://beta.showpass.com/manage/events/pulse-room-edm-night/discounts/edit/?id=283471&type=single) · [[03 Test Cases/Discounts/discount-creation-qase-gap-analysis#TC-1: Create from the event's Discounts page|Event discount setup and excluded-tier comparison]]

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-26/enrichment-discount.jpg|600]]

## TC-06 Complete the EDM listing

**Start here.** Open **Basic info** for the existing Draft after the ticket and question saves. Keep the existing images, Location, start/end times and Event doors.

1. In **Advanced event details** set **Subtitle** to `Deep house, peak-time techno and late-night bass` and select **Done**. In **Event description**, describe one room at The Pearl. List a 9:00 p.m. house warm-up, 10:30 p.m. techno set, 12:30 a.m. bass set and 2:00 a.m. end. State that all three tiers include the full show, Early Entry pickup starts at 8:00 p.m. with a checkout choice, and the two standard tiers use 8:30 p.m. doors. Identify the event as fictional QA. Add the tags `deep-house`, `techno` and `bass-music` and select the available genres **house** and **techno**. Select **Save changes**, then reload.

   **Expected.** The ahead-of-doors time, copy, subtitle, genres and tags persist on the same Draft. The performance remains November 12 at 9:00 p.m. through November 13 at 2:00 a.m. Pacific.

   **Actual — Passed.** Event **651122** at The Pearl **16162** remained Draft and the set and arrival copy persisted. The subtitle reopened verbatim, the saved tags were **Techno**, `deep-house` and `bass-music`, and the genres were **house** and **techno**. Both existing images remained visible in the editor. [Reopened Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night/basic-info/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-26/enrichment-listing.jpg|600]]

## TC-07 Configure the General Admission upgrade

**Start here.** On the existing Beta Draft **651122**, open **Promote → Upgrades**. The upgrade would use two existing records, General Admission **1631434** as the origin and Early Entry **1631439** as the destination. The form would create one new replacement path for use before payment.

1. Check the Event's list for a saved General Admission origin. Select **Create**, choose **General Admission** under **Upgrade from**, keep **Events** under **Upgrade to**, and search for `Pulse Room EDM Night`.

   **Expected.** The existing same-Event tier is available as the exact destination, and the Organizer can choose Early Entry for the replacement.

   **Actual — Blocked.** The origin section included General Admission. The live destination search for the exact Event returned **No results found**, and **Create** stayed disabled. The backend event search applies its viewable filter when no status is supplied, which excludes Draft Events. The Organizer canceled and the Event list still showed **No event upgrade paths found.** [Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night/upgrade-paths/) · [Draft search filter](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/venue_based/filters/events.py:136>) · [[03 Test Cases/Events/03 Promote/04 Upgrades#SPT-4291: Dashboard - Upgrade Paths - Create Upgrade Path|Vault upgrade coverage]]

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-27/upgrade-draft-destination-unavailable.jpg|600]]

## TC-08 Add Late Set Entry and preserve ticket scope

**Start here.** On Draft **651122**, verify **Order form** contains the single required **Early Entry wristband pickup** Dropdown with only Early Entry checked. Open **Tickets** and confirm Late Set Entry is absent.

1. Add **Late Set Entry**, inventory `10`, price `24.00`, visibility **Public**, and select **Save**. On a fresh **Order form** load, reopen **Early Entry wristband pickup**. If Late Set Entry was added to its applicability, clear only Late Set Entry, then **Save**, reload and reopen the field.

   **Expected.** One new saved tier exists. Only Early Entry is eligible for the required pickup question after the scope check. The original options, Standard Info, per-ticket collection, pre-payment timing, and Box Office setting persist.

   **Actual — Passed.** Saved ticket **1631539**. The first fresh read showed the new tier was automatically selected with Early Entry. Clearing only Late Set Entry and reopening returned the field to **1 selected**, Early Entry. The two options and collection settings matched the baseline. [Order form](https://beta.showpass.com/manage/events/pulse-room-edm-night/order-form/) · [Ticket creation hook](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/event_management/event_ticket_types.py:1419>)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-27/late-set-question-auto-selected.jpg|600]]

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-27/late-set-question-restored.jpg|600]]

2. Edit **Late Set Entry**. Set **Maximum purchase limit** to `2`. Under **Ticket timing**, set **Custom ticket event start time** first to November 13, 2032 at **12:30 AM PT**, then set **Custom door time** and **Custom scan start time** to **12:15 AM PT** on the same date. Leave custom ticket end, scan end and sale overrides empty. Add `Admission to the 12:30 a.m. bass set. Late Set doors open at 12:15 a.m. Pacific.` to the ticket description. Select **Continue**, **Save** on Tickets, then reload and reopen the tier.

   **Expected.** The new tier is public, electronic, unsold and limited to two per transaction. It starts on the correct side of midnight and inherits the Event and sale end at 2:00 a.m. Pacific.

   **Actual — Passed.** The reopened ticket matched the price, stock, zero sold, maximum, description and exact Pacific override dates. **Electronic ticket** remained its delivery method. The custom ticket end and sale end were blank and their defaults showed November 13 at 2:00 a.m. [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/) · [SPT-5733 ticket timing](https://app.qase.io/case/SPT-5733)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-27/late-set-ticket-rows.jpg|600]]

3. In **Basic info**, replace `All three tickets cover the full show.` with `Early Entry, Early Bird and General Admission cover the full show. Late Set Entry includes the 12:30 a.m. bass set only, with doors at 12:15 a.m. Pacific.` Save and reopen. In **Discounts**, open `PULSEGA651122` and read **Certain items of this type**. Check the **Upgrades** list for the same Draft.

   **Expected.** The listing states that Late Set Entry covers the 12:30 a.m. bass set and opens at 12:15 a.m. The rest of the copy and Event schedule remain intact. Late Set Entry remains outside both the discount and any upgrade mapping.

   **Actual — Passed.** The reopened listing matched the one-sentence replacement and the full show still ran from 9:00 p.m. to 2:00 a.m. General Admission remained the sole selected discount tier and the code still showed zero uses. No upgrade path appeared. **Tickets** was left open on the Draft. [Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night/basic-info/) · [Discount scope](https://beta.showpass.com/manage/events/pulse-room-edm-night/discounts/edit/?id=283471&type=single)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-27/late-set-listing.jpg|600]]

   ![[99 Archive/QA Evidence/events/pulse-room-edm-beta-2026-11-27/late-set-excluded-from-discount.jpg|600]]

## TC-09 Recreate the Draft in Venue 1859

**Start here.** In Beta, confirm **1859-qa-cad**, Venue **1859**, in **Organization → Organization settings → General**. Search **Build → All events** for **Pulse Room EDM Night** in **Upcoming** and **Draft**. Both searches were empty. Open **Build → Create event → One event**.

1. Under **Location**, check for **The Pearl**, 881 Granville St, Vancouver. The target had no exact saved match. Select **Add location**, search the exact address, choose **881 Granville St, Vancouver, BC, Canada**, and set **Location name** to **The Pearl**. Verify **Vancouver**, **British Columbia**, **Canada** and **V6Z 1L1** from the selected address, then select **Save location**.

   **Expected.** The Event form selects one new Location in Venue 1859.

   **Actual — Passed.** The native form selected **The Pearl**, ID **16168**.

2. Enter **Pulse Room EDM Night**, `America/Vancouver`, November 12, 2032 at **9:00 PM** through November 13 at **2:00 AM**, and November 12 doors at **8:30 PM**. Add the 9 p.m. house, 10:30 p.m. techno and 12:30 a.m. bass set program and the matching ticket arrival instructions. Use category **Music** and tags **Techno**, `deep-house` and `bass-music`. Select **Create event**. In the new **Basic info**, use **Advanced event details → Subtitle** to enter `Deep house, peak-time techno and late-night bass`. Add the **house** and **techno** genres and select **Save changes**.

   **Expected.** One new Draft has the selected Vancouver address, overnight dates and themed listing. It has a distinct event ID and editor URL.

   **Actual — Passed.** Reopened **651182** at **The Pearl 16168** in Draft with the exact Pacific dates, Event doors, subtitle, tags and genres. The original listing's imagery was outside the recreation. [1859 Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/basic-info/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-beta-2026-11-27/basic-info.jpg|600]]

## TC-10 Recreate the four ticket types in Venue 1859

**Start here.** Open **Tickets** on Event **651182**. The list starts empty and **Default End Sale Time** is **End of the event**, November 13 at 2 a.m. Pacific.

1. Add all four rows with the prices and inventory below and leave visibility **Public**. Select **Save**, then use **Edit ticket type** for each row to enter its admission description and the timing and limit settings. Select **Continue** for each edit, then **Save** on **Tickets**. Reload and reopen each row.

   | Ticket | 1859 ticket ID | CAD and inventory | Max per order | Doors and scan start | Custom sale or show time |
   | --- | --- | --- | --- | --- | --- |
   | Early Bird | 1631543 | $25, 20 | 8 | Doors inherit 8:30 p.m., scan Nov. 12 at 8:30 p.m. | Sale ends Nov. 9 at 8:00 p.m. |
   | General Admission | 1631544 | $35, 60 | 8 | Doors inherit 8:30 p.m., scan Nov. 12 at 8:30 p.m. | Inherits Event times |
   | Early Entry | 1631545 | $49, 12 | 2 | Doors and scan Nov. 12 at 8:00 p.m. | Inherits Event times |
   | Late Set Entry | 1631546 | $24, 10 | 2 | Doors and scan Nov. 13 at 12:15 a.m. | Ticket starts Nov. 13 at 12:30 a.m. |

   **Expected.** All four ticket types keep their distinct Pacific dates, limits and pricing. Each uses electronic delivery and shows zero sold.

   **Actual — Passed.** Reloaded ticket rows showed zero sold and the prices and inventory above. Each reopened editor matched the stated overrides and limits. All four had **Electronic ticket** on, with shipping and will call off. [1859 Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/ticket-types/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-beta-2026-11-27/tickets.jpg|600]]

## TC-11 Save the Early Entry question in Venue 1859

**Start here.** After the four ticket types are saved, open **Order form** on Event **651182**. Verify the page starts with no fields.

1. With **Standard Info**, enable **Collect guest information per ticket**. Leave after-payment and Box Office enforcement off. Select **Add field → Dropdown** and enter `Early Entry wristband pickup`, with help text `Choose when you plan to pick up your Early Entry wristband at The Pearl.` Add `8:00–8:15 p.m.` and `8:15–8:30 p.m.` as the two choices. Enable **Required**. Under **Ticket type applicability**, clear the other three ticket types. Save, reload and open the field.

   **Expected.** The required Dropdown reopens with both choices and only Early Entry **1631545** selected.

   **Actual — Passed.** The control showed **Required**, **1 selected**, and only Early Entry checked. Standard Info per-ticket collection and both choices persisted. [1859 Order form](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/order-form/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-beta-2026-11-27/order-form.jpg|600]]

## TC-12 Save the GA-only discount in Venue 1859

**Start here.** Under **Promote → Discounts** in 1859, search for `PULSEGA1859`. No matching code existed. Open **Discounts → Create Discount** on Event **651182**.

1. Enter `PULSEGA1859` and description `Pulse Room General Admission only`. Set **$5.00** off **Individual items**, **Certain items of this type → Events**, and only General Admission **1631544** selected. Keep **Online public checkout** selected and clear **Box office**. Set **Usage limit per customer** to **1**, **Item limit per customer** to **1**, and **Overall usage limit** to **8**. Keep **Now / Never**. Save and reopen using **Actions → Edit**.

   **Expected.** One online-only GA discount is saved for this new Event, with the exact limits and zero uses.

   **Actual — Passed.** Discount **283607** listed **0 / 8**, the two per-customer limits and **$5.00**. Reopening confirmed the sole GA ID, individual-item pricing, and Online public checkout as the sole channel. [1859 Discount](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/discounts/edit/?id=283607&type=single)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-beta-2026-11-27/discount.jpg|600]]

## TC-13 Save the Crew Pass and Street Team tiers

**Start here.** Open **Tickets** on Draft Event **651182** in **1859-qa-cad**. The four original tiers show zero sold. The required wristband question initially applies only to Early Entry **1631545**.

1. Create **Pulse Room Crew Pass** at CAD **$99**, inventory **8**, initially **Hidden**, and **Street Team Entry** at CAD **$18**, inventory **6**, **Sellers only**. After both rows save, open the existing wristband question. Clear just the two new types if Showpass added them. Save and reload. Edit both tiers to set the maximum purchase limit to **2**. Add the Crew Pass description with its exact included tickets, and set the Street Team description and scan start to November 12 at **8:30 p.m. Pacific**. Save and reopen both ticket editors.

   **Expected.** The rows persist with electronic delivery and zero sold. The wristband question still applies only to Early Entry and retains both original choices.

   **Actual — Passed.** Crew Pass **1631547** and Street Team **1631548** saved. Both were automatically selected on the existing question. Clearing just the new rows restored the sole Early Entry selection after reload, with the original options. Both ticket types reopened at the stated prices, inventory and limits, with Electronic ticket selected. Street Team reopened with 8:30 p.m. scan start.

2. In **Promote → Packages → Create package**, select **Preset**, using Pulse Room Crew Pass **1631547** as the selling tier on Event **651182**. Under **Included tickets**, find the same Draft Event in both rows. Select **General Admission 1631544**, quantity **2**, and **Early Entry 1631545**, quantity **1**. Keep **Uniform** revenue distribution. Keep **Send a single barcode** and **Allow redemption on any included item** off, and **Only collect attendee info for individual tickets** on. Save and reopen. Set Crew Pass to **Public** on **Tickets** only after the Package readback matches.

   **Expected.** The Preset reopens with the exact two component rows, three included admissions and the stated delivery and attendee settings. The selling tier is Public after the separate Tickets save, while the Event is Draft.

   **Actual — Passed.** Package **6594** reopened with both component counts, **Uniform** and all three delivery settings. The tickets page then reopened with the Crew Pass Public, Street Team Sellers only and both zero sold. The existing `PULSEGA1859` discount was reopened and still selected only GA **1631544**, with zero uses. [Crew Pass editor](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/packages/6594/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/crew-pass.jpg|600]]

   [[03 Test Cases/Events/03 Promote/03 Packages|Package test cases]] · [[03 Test Cases/Exchanges/Discounted Package Exchange Scenario|Connected Package and exchange scenario]]

## TC-14 Create the Custom and Quick Purchase links

**Start here.** Open **Tracking links** for Draft **651182** after Street Team Entry **1631548** is saved as **Sellers only**. The Event list starts empty.

1. Create **Custom** link **Pulse Room - Street Team** with the fixed Event selected. In **Ticket type display**, choose only **Street Team Entry** and leave **Hide public ticket types** off. Create a second link, **Quick Purchase**, named **Pulse Room - Door QR**, with the same sole ticket selection and **Hide public ticket types** on. Reload the Event list.

   **Expected.** Both cards return after reload. Only Door QR shows that public ticket types are hidden.

   **Actual — Passed.** Both cards reopened with zero activity and distinct tokens. **Street Team** is `05fd8f4e`. **Door QR** is `acb90241` and displayed **Public ticket types are hidden via this link**. The sole Street Team ticket selection was checked before each save. Link visits, checkout, QR delivery and attribution are **Not run**. [1859 Tracking links](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/tracking-links/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/tracking-links.jpg|600]]

   [[03 Test Cases/Events/03 Promote/02 Tracking links|Event tracking-link cases]]

## TC-15 Save the event limits and thermal ticket text

**Start here.** Open **Advanced options** on Draft **651182**. Maximum tickets per customer, the exchange override and thermal fields start blank. The displayed Organization exchange cutoff is **0 hours**, and transfer limit is **1**.

1. Set **Maximum tickets per customer** to **8** and **Exchange cutoff override** to **2 hours** before Event start. Select **Set event limit** and enter **2** for **Event transfer limit**. Set **Thermal ticket title** to `PULSE ROOM EDM NIGHT` and **Thermal ticket message** to `THE PEARL - QA`. Save and reload.

   **Expected.** All five values persist on the Draft. On the November 12 schedule, the exchange time check uses **7 p.m. Pacific** as its cutoff.

   **Actual — Passed.** Reload showed customer cap **8**, exchange override **2**, event transfer limit **2**, and the exact thermal title and message. [1859 Advanced options](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/advanced/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/advanced.jpg|600]]

   [[03 Test Cases/Events/02 Manage/09 Advanced options|Advanced options test cases]] · [Exchange cutoff rule](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/financials/services/user_credits/exchanges/base_exchange_validation.py:164>)

## TC-16 Add the wristband arrival note

**Start here.** Open **Legal & important info** on Draft **651182**. The page already shows **Ages 18+**, **No Outside Food or Drink**, and **Foot Traffic Only**.

1. Under **Important info & restrictions**, add `Early Entry wristband pickup starts at 8:00 p.m. Pacific` and press Enter. Save and reload.

   **Expected.** The new arrival note persists alongside the three existing restrictions.

   **Actual — Passed.** All four chips reopened. [1859 Legal & important info](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/legal/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/arrival-info.jpg|600]]

## TC-17 Check the 1859 upgrade destination

**Start here.** Open **Upgrades** on Draft **651182**. The saved list is empty.

1. Select **Create**, check **General Admission 1631544** under **Upgrade from**, keep **Events** under **Upgrade to**, and search for `Pulse Room EDM Night`.

   **Expected.** The form would offer Early Entry **1631545** on the same Event as the intended upgrade destination.

   **Actual — Blocked.** General Admission was selected. The destination search showed **No results found** and **Create** stayed disabled. Canceling returned to the empty list. The Upgrade search defaults to viewable events and omits this Draft. The Package editor has a separate search that includes Drafts. [1859 Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/upgrade-paths/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/upgrade-blocked.jpg|600]]

## TC-18 Save and preview the 1859 event branding

**Start here.** In the Beta Dashboard for **1859-qa-cad**, open **Settings → Branding** on Draft **651182**. The Event already has a red banner from **Basic info**. Open the existing [Draft Preview](https://beta.showpass.com/preview/pulse-room-edm-night-2/) as a separate read-only tab. Before the save the preview had a white page and a red **BUY TICKETS** button. The Release Engineer and independent QA Lead reviewed the exact Event-only Plan P1859-B.

1. Set **Primary color** to `#D12C53`, **Secondary color** to `#6D36C8`, and **Email background color** to `#F3EBF2`. Choose **Dark** for **Color mode** and **Hero** for **Layout preset**. In **Typography**, choose Google Fonts **Space Grotesk** for headings and **Inter** for body text. Select **Save** and reload. Leave the sender fields inherited because editing the name by itself would also pin a sender email address to the Event.

   **Expected.** All seven Event overrides reopen with the selected values. The Event banner and inherited artwork still load. The editor shows **Draft**.

   **Actual — Passed.** The save displayed **Branding configuration saved**. Reload showed the three exact hex values, Dark, Hero and both fonts. The existing banner and inherited logo and header sources matched the baseline. [1859 Branding](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/branding/)

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/branding-detail-preview.jpg|600]]

2. Switch the Branding preview from **Detail page** to **Email**. In the existing Draft Preview tab, reload the Event page and stop before **BUY TICKETS**.

   **Expected.** The email mockup uses the heading and body fonts and the crimson call to action. The Draft Preview shows the dark page, violet **BUY TICKETS** button, and existing red banner.

   **Actual — Passed.** The email mockup used Space Grotesk for its heading, Inter for body copy, and `#D12C53` for **View Your Order**. The Event Draft Preview showed the existing banner against a dark page (`#202020`) and a violet `#6D36C8` **BUY TICKETS** button with white text. Both tabs were left open. Email delivery and checkout are **Not run**.

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/branding-email-preview.jpg|600]]

   ![[99 Archive/QA Evidence/events/pulse-room-edm-1859-regression-2026-11-27/branding-draft-preview.jpg|600]]

   [[03 Test Cases/Events/05 Settings/01 Branding#SPT-4126: Dashboard - Branding - Verify single event email branding overrides venue branding|Event branding override case]]

## TC-19 Save the 1859 General Admission upgrade

**Start here.** In the Codex in-app Showpass Beta Dashboard, select `1859-qa-cad`, Venue **1859**, and open Event **651182 → Promote → Upgrades**. **General Admission 1631544** and **Early Entry 1631545** are the existing tickets. The requested new record is the replacement upgrade path between them.

1. Verify the Event status, ticket setup, and existing replacement paths before creating the relationship.

   **Expected.** The exact QA Event and both public tickets match the intended setup. The tickets have zero sales and the upgrade list has no General Admission path.

   **Actual — Passed.** The Event already showed **Live**. General Admission showed **CAD 35**, stock **60**, and zero sold. Early Entry showed **CAD 49**, stock **12**, and zero sold. Both had blank custom sale starts and inherited the Event’s sale end on November 13, 2032 at 2:00 a.m. Pacific. The scoped Upgrades list was empty. The Organizer’s Event sidebar, **Build**, and **Promote** exposed no **Ticket Upsells** control, so existing additive paths are unverified. [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/ticket-types/) · [Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/upgrade-paths/)

2. Select **Create**. Under **Upgrade from**, check **General Admission**. Under **Upgrade to → Events**, search `Pulse Room EDM Night`, select Event **651182** with the November 12–13 schedule, and check **Early Entry**. Keep the default optional presentation settings. Select **Create** once, then reload the list and reopen the row through **Actions → Edit**.

   **Expected.** One replacement row persists from General Admission to Early Entry on the same Event.

   **Actual — Passed.** Showpass displayed **Upgrade path created successfully**. After reload, the list had one **General Admission → Early Entry** row for **Pulse Room EDM Night**. The reopened editor confirmed **1631544** under **Upgrade from** and **1631545** under **Upgrade to**. The list showed both ticket names and exposed no numeric path ID. The list was left open. [Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/upgrade-paths/)

**Review.** Plan U1 stopped before saving because the Event was already Live. Backend Master (`web-app@b8dcfa8726db`) and Frontend Master (`showpass-frontend@f967e4e1821c`) reviewed Plan U2. The Release Engineer approved the engineering handoff for isolated setup and the independent QA Lead approved the exact Plan U2 before the save. The save itself creates the relationship. Checkout evaluates destination stock, purchase limits, fees, and discount eligibility when a buyer accepts the offer. The ticket list prices differ by CAD 14 before fees and discounts. Checkout and the prior split-row regression are **Not run**. [Backend validation](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/services/upgrade_path_configuration.py:27>) · [[03 Test Cases/Checkout/upgrade-per-ticket-info-2026-11-12#TC-02 Upgrade|Prior split-row regression]]

## November 29 tab review for Venue 2353

The Organizer Builder used the supplied Codex in-app Beta Dashboard tab and verified **Organization With Refund Protection Disabled**, Event **651122**. The release engineering scope and independent QA Lead approved the read-only plan **P2353-0** and the reversible content plan **P2353-1**. The QA Lead reviewed the final evidence separately. The Builder retained the changes on the requested Event and left **Basic info** open. The deployed build was unknown.

| Event tab | November 29 result and reason |
| --- | --- |
| Overview, Basic info | The Overview showed **Selling now**, zero of 102 sold and CAD $0.00 net revenue. Basic info showed Music, The Pearl, the Pacific overnight schedule, the existing artwork and the house, techno and bass listing. Headliners and supporting artists need a confirmed lineup. |
| Tickets, Order form, Discounts | Four public admission tiers reopened. The price and inventory rows showed **Early Bird** CAD 25 / 20, **General Admission** CAD 35 / 60, **Early Entry** CAD 49 / 12 and **Late Set Entry** CAD 24 / 10, each with zero sold. Order form showed Standard Info, pre-payment per-ticket collection and the required Early Entry wristband dropdown. The prior verified scope was Early Entry only. **PULSEGA651122** reopened in the discount list as active with CAD 5 off and zero of eight uses. The blank **Post-purchase message** was disabled. |
| Legal & important info, Advanced options | Both arrival notes appeared on fresh Legal readback. The thermal title and message remained blank because the shared Event editor blocked further saves. |
| Branding, Email customization, Tracking links | Saved and reopened on Event **651122**. See TC-21 through TC-23. |
| Upgrades, Packages | Both replacement and package lists were empty. A Live replacement or paid bundle needs additional checkout or payment readiness before setup. See TC-24. |
| Seating, Donations, Financial settings, Custom fees | The ticket offer is general admission. Donations need a designated charity. The Event inherits the Organization's customer-paid Processing and Showpass fees, and no custom fees applied. These tabs depend on seating, charity or financial decisions outside this theme setup. |
| Sellers, Facebook, Edit attraction | The Organizer already appears as the seller for the four tiers. Facebook needs an authorized account. Converting this Event to an attraction would hide its directly configured ticket types. |
| Email guests, Check in, Transactions, Waitlists, Clone event, Cancel event, Stats & Info, Seller Stats, Internal fees | These menu entries are operational, reporting or Admin surfaces. An unsold, general-admission EDM Event has no waitlist setup need based on its current stock. No operational or Admin action was run. |

### TC-20 Save arrival notes and check the Event save status

**Start here.** Open **Legal & important info** for Live Beta Event **651122**, with no existing arrival notes, the inherited refund policy, and the terms checkbox clear.

1. Add `Early Entry wristband pickup starts at 8:00 p.m. Pacific` and `Late Set Entry doors open at 12:15 a.m. Pacific on November 13` using **Important info & restrictions**. Commit each with Enter, then select **Save changes**.

   **Expected.** Both notes return on a freshly loaded page, the refund policy stays inherited, terms acceptance stays clear and the Dashboard confirms completion.

   **Actual — Values verified, completion unconfirmed.** Both notes returned after reload. Refund and terms matched the baseline. I reloaded before recording the final save confirmation. [Legal & important info](https://beta.showpass.com/manage/events/pulse-room-edm-night/legal/)

2. Open **Advanced options**, then **Order form**. Use **Check save status** when the shared Event editor displays a warning.

   **Expected.** The Dashboard confirms the prior save before enabling the next Event save.

   **Actual — Blocked.** Showpass displayed **The save outcome could not be confirmed** and asked for Support to verify it before another save. **Check save status** showed **Current event checked. This save still needs confirmation before another attempt.** Save remained disabled. **Thermal ticket title**, **Thermal ticket message** and **Order form → Confirmation → Post-purchase message** were still blank. No further shared save was attempted. [Advanced options](https://beta.showpass.com/manage/events/pulse-room-edm-night/advanced/) · [Order form](https://beta.showpass.com/manage/events/pulse-room-edm-night/order-form/) · [Save status behavior](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/hooks/useEventSettingsSave.ts:136>)

#### Event save recovery investigation

**Observed in Beta.** Both Legal arrival notes persisted after reload, but **Check save status** left the Event editor locked. I reloaded before I had recorded save confirmation. The user reported clearing both local storage and session storage to restore editing. The subsequent Crew Pass run confirmed the Order form could save again. A November 23 Beta run recorded the same warning on a separate Event after reloading an Order form restore. The restored values were visible while further saves were blocked. [[03 Test Cases/Group Sales and Transfers/SPT-6025 Transfer Acceptance Browser Run - 2026-11-23#Postconditions and cleanup|November 23 evidence]]

**Source finding.** The shared Event editor records `submitting` before sending the write. It stores only the phase and optional job ID in `sessionStorage` under `event-settings-save-v2:<userId>:<venueId>:<eventId>`. On remount, an unfinished submission is read as `unknown`. With no job ID, **Check save status** rereads the Event and deliberately leaves the same user's saves for that Venue and Event blocked. That read proves the current values. It cannot prove what happened to a specific request that might still be queued. Local storage is outside this guard's code path. The user cleared both stores together, so the original entry and a session-only reset were unverified. [Save receipt store](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/utils/event-pending-save-store.ts:20>) · [Shared recovery handler](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/hooks/useEventSettingsSave.ts:125>)

**Impact and confidence.** The Organizer could read the saved Event and could not continue editing shared Event forms from that browser tab. This is a confirmed recovery gap. The code intentionally guards against a duplicate save and has no in-product way to resolve an unidentified write. The backend can return a saved Event directly or acknowledge an asynchronous job. The original request, exact lost confirmation point, and deployed build were unverified. The saved values provide no evidence of a failed backend write. [Backend Event update](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/api/venue_based/viewsets/events.py:272>)

**Verification and next proof.** At frontend `f967e4e1821c`, all 52 tests passed across the five focused suites for receipt storage, save operation, save confirmation, the status message and route continuity. The existing test verifies that a matching readback leaves an unidentified write blocked. A new live reproduction is **Not run**. For an authorized Engineering reproduction, use a disposable Beta Draft. Save one harmless arrival note and interrupt the response after the server commits and before the tab records the confirmation. Reload **Legal & important info**, then open **Order form** and select **Check save status**. Compare with a run that receives the original confirmation. The fix should confirm the original save after reload and restore editing without resubmitting the write or clearing browser storage. A request ID the browser can persist before sending the save is one way to support that check. [Unidentified write test](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/hooks/useEventSettingsSave.test.ts:420>)

### TC-21 Save the original Event branding

**Start here.** Open **Branding** on Live Event **651122**. The Event already has a banner and inherits its header, logo and sender details.

1. Set **Primary color** to `#6941C6`, **Secondary color** to `#9D1764`, and **Email background color** to `#F5EEFF`. Set **Color mode** to **Dark**, **Layout preset** to **Hero**, heading font to **Space Grotesk** and body font to **Inter**. Select **Save**, reopen **Branding**, and select **Email** in its built-in preview.

   **Expected.** All seven Event values reopen, and the event banner and inherited brand assets remain available.

   **Actual — Passed.** The success message appeared and the reopened editor showed the exact colors, theme, preset, both selected fonts and the existing artwork sources. The built-in email mockup rendered **View Your Order**. The public page and checkout are **Not run**. [Branding](https://beta.showpass.com/manage/events/pulse-room-edm-night/branding/)

### TC-22 Save the purchase confirmation and reminder

**Start here.** Open **Email customization** on Event **651122**. The custom subject and message were blank for **Purchase confirmation email** and **Event reminder email**.

1. Under **Purchase confirmation email**, use subject `Your Pulse Room EDM Night tickets` and message `Have your Showpass ticket ready at The Pearl. Early Entry wristband pickup starts at 8:00 p.m. Pacific. Early Bird and General Admission doors open at 8:30 p.m. Pacific. Late Set Entry doors open at 12:15 a.m. Pacific on November 13.` Select **Save** and reopen the template.

   **Expected.** The exact subject and message return after reopening the Purchase confirmation email template.

   **Actual — Passed.** The save showed success. The exact subject was visually verified in the reopened field, and the body matched the entered text after reload.

2. Under **Event reminder email**, use subject `Pulse Room EDM Night arrival times` and message `The first set starts at 9:00 p.m. Pacific. Early Entry wristband pickup starts at 8:00 p.m. and standard doors open at 8:30 p.m. Late Set Entry doors open at 12:15 a.m. Pacific on November 13. Have your Showpass ticket ready for check-in.` Select **Save** and reopen the template.

   **Expected.** The exact subject and message return after reopening the Event reminder email template.

   **Actual — Passed.** The save showed success. The exact subject was visually verified in the reopened field, and the body matched the entered text after reload. The existing Event reminder toggle stayed on. Email preview send and delivery are **Not run**. [Email customization](https://beta.showpass.com/manage/events/pulse-room-edm-night/email-customization/)

### TC-23 Save the Night Guide tracking link

**Start here.** Open **Tracking links** on Event **651122**. The list is empty.

1. Select **Create tracking link**, keep **Custom**, and use **Description** `Pulse Room - Night Guide`. Confirm the selected Event is **Pulse Room EDM Night** and the form shows it has no seller-only tickets. Select **Create link** once and reload the list.

   **Expected.** One link is listed for this Event with zero activity and no different ticket audience.

   **Actual — Passed.** The list reopened with **Pulse Room - Night Guide**, token `9121f10a`, zero visitors, views, purchases and check-ins. The link was neither opened nor distributed. [Tracking links](https://beta.showpass.com/manage/events/pulse-room-edm-night/tracking-links/) · [Night Guide link](https://beta.show.ps/l/9121f10a/)

### TC-24 Check whether the Live Event is ready for an upgrade or package

**Start here.** Open **Upgrades** and **Packages** from Event **651122**. The existing records would be **General Admission 1631434** and **Early Entry 1631439**. The proposed new records would be the replacement path and a separate selling tier and Package for a Crew Pass.

1. Confirm the current replacement and package lists. Review the possible changes against the current per-ticket checkout setup, Event status, and previously reported checkout failure.

   **Expected.** Each list shows whether a relationship already exists, and a new Live relationship proceeds only with its checkout or payment readiness established.

   **Actual — Deferred.** The replacement and package lists were empty. Both Masters found that the current source still matches the known split-basket defect: a replacement can leave one unwanted General Admission ticket in a two-ticket checkout. The deployed Beta fix was unverified. A new paid group tier would add live inventory and automatically join the existing wristband question until its scope was corrected. Test payment and package revenue readiness were unverified. No upgrade, upsell or paid Package was created. [Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night/upgrade-paths/) · [Packages](https://beta.showpass.com/manage/events/pulse-room-edm-night/packages/) · [[03 Test Cases/Checkout/upgrade-per-ticket-info-2026-11-12#TC-02 Upgrade|Previously confirmed split-row regression]]

**November 29 follow-up, P2353-2.** The independent QA Lead reviewed the read-only checks on Live Event **651122**. **Manage** reopened with both Legal arrival notes, four admission tiers and the required Early Entry wristband question. **Promote** reopened with the active `PULSEGA651122` discount (CAD $5, 0 / 8) and the **Pulse Room - Night Guide** tracking link (`9121f10a`). Both **Upgrades** and **Packages** still showed empty lists. The **Create package** form offered only the four existing standalone tiers and had no Draft save. The Organizer exited the form without editing. The Order form still showed the shared Event save warning. **Packages** was left open. [Legal & important info](https://beta.showpass.com/manage/events/pulse-room-edm-night/legal/) · [Discounts](https://beta.showpass.com/manage/events/pulse-room-edm-night/discounts/) · [Tracking links](https://beta.showpass.com/manage/events/pulse-room-edm-night/tracking-links/)

### TC-25 Save the Pulse Room Crew Pass

**Start here.** In Showpass Beta, open **Pulse Room EDM Night 651122** in **Organization With Refund Protection Disabled**, Venue **2353**. The user had created **Crew Passs 1631572**, a Public CAD $10 ticket with inventory 10 and zero sold. **General Admission 1631434** already existed as a separate CAD $35 tier with inventory 60. The Early Entry wristband question included the newly created ticket. The Order form opened without the earlier save warning. The Backend Master and Frontend Master traced the package and Order form rules. The Release Engineer and independent QA Lead reviewed Plan **P2353-3B** before the saves.

1. In **Tickets**, edit the user-created tier. Use **Pulse Room Crew Pass**, **CAD $95**, inventory **10**, **Maximum purchase limit 2**, and **Hidden** with no scheduled visibility change. Enter `One purchase includes three General Admission tickets for Pulse Room EDM Night at The Pearl. Standard doors open at 8:30 p.m. Pacific. Each guest receives a separate electronic ticket.` Use **Continue** and **Save** on Tickets. Wait for **Ticket types updated successfully**, then reload and reopen the tier.

   **Expected.** The exact existing ticket ID reopens with the new name, amount, description, limit and Hidden visibility. The four standalone admission tiers retain their setup.

   **Actual — Passed.** Ticket **1631572** reopened at CAD $95 with inventory 10, maximum two per purchase, zero sold, Hidden and no scheduled visibility change. The description matched and timing was inherited. Electronic delivery was observed before the edit and was carried forward. The General Admission row reopened as Public, CAD $35, inventory 60. [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/)

2. In **Order form**, open **Early Entry wristband pickup**. Clear only **Pulse Room Crew Pass** in ticket applicability. Select **Save**, wait for **Order form saved** and for the editor to be ready, then reload and reopen the question.

   **Expected.** Only **Early Entry 1631439** is selected. Standard Info, per-ticket collection and both wristband choices remain.

   **Actual — Passed.** The reopened form showed **1 selected**, Early Entry. **Pulse Room Crew Pass** was clear. The required Dropdown retained `8:00–8:15 p.m.` and `8:15–8:30 p.m.`, Standard Info and per-ticket collection. The same selection was confirmed again after the Package save. [Order form](https://beta.showpass.com/manage/events/pulse-room-edm-night/order-form/)

3. In **Packages → Create package**, keep **Preset** and select the existing **Pulse Room Crew Pass** as the selling ticket. Under **Included tickets**, search for Event `651122`, select **General Admission**, and enter **Qty 3** with **Parent ratio** blank. Keep **Send a single barcode** and **Allow redemption on any included item** off and **Only collect attendee info for individual tickets** on. The editor displayed no revenue distribution control. Select **Save package** once, wait for success, reload the list, expand the row and reopen the editor.

   **Expected.** One package reopens using Crew Pass **1631572** as the selling ticket and exactly three of General Admission **1631434** from Event **651122**. The saved options configure a separate ticket for each guest. A later authorized checkout and issuance check verifies the actual tickets.

   **Actual — Passed.** Package **6595** reopened with three General Admission tickets on one included row, all three delivery and attendee choices, and no parent ratio. It uses the Venue's existing revenue behavior. The original Event stayed Live and the Crew Pass remained Hidden. The package editor was left open. Checkout, payment, actual inventory draw, ticket delivery and scanning are **Not run**. [Preset Package 6595](https://beta.showpass.com/manage/events/pulse-room-edm-night/packages/6595/)

## Continuation handoff

### Venue 1859

**1859-qa-cad**, Venue **1859**, holds Event **651182** at **The Pearl 16168**. Plan P1859-R was approved by the Release Engineer and independent QA Lead for isolated saved configuration. On November 27, 2026, the Organizer reopened the six tier settings, Crew Pass **6594**, both Event tracking links, the Early Entry-only question, GA-only discount **283607**, Advanced values and arrival note. The Event's Dark Hero branding was saved and verified in the Dashboard and Draft Preview on the same date. The branding check ended with Branding and Draft Preview open. Source Event **651122** in Venue **2353** is a separate record. No cleanup is pending. [1859 editor](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/basic-info/) · [1859 Packages](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/packages/) · [1859 Branding](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/branding/)

**Upgrade handoff.** On November 27, 2026, Event **651182** showed **Live**, both tickets showed zero sold, and the reloaded Upgrades list and editor confirmed **General Admission 1631544 → Early Entry 1631545**. The Upgrades list was left open. For a separately authorized Customer Tester check, start at the Beta Pulse Room Event and add one General Admission ticket with no discount. Accept the Early Entry offer and verify that Review shows one Early Entry, zero General Admission, and a CAD 49 ticket subtotal before fees and tax. Confirm the required Early Entry wristband question at guest information and stop before payment. Separately check two GA source rows for the known risk of an extra General Admission ticket remaining. [Upgrades](https://beta.showpass.com/manage/events/pulse-room-edm-night-2/upgrade-paths/) · [Beta Event](https://beta.showpass.com/pulse-room-edm-night-2/)

**Customer Tester, after separate authorization and a verified buyable state.** Use a signed-in QA Customer with no previous or pending `PULSEGA1859` use. Add one GA **1631544** and one Early Entry **1631545**. The expected subtotal is **CAD $84.00** before fees and tax. Apply `PULSEGA1859` and expect **CAD $79.00**, with the discount on GA. At guest details, expect the required wristband question on Early Entry. Stop before payment.

**Regression mixed cart, same prerequisites.** Add one Crew Pass **1631547**, one standalone GA **1631544** and one Late Set **1631546** for separate attendees. Expect **CAD $158.00** before the code and **CAD $153.00** after it, before fees and tax. Only standalone GA should receive the discount. Confirm the Crew Pass contains two GA admissions and one Early Entry admission. Expect one required wristband answer, for the Early Entry attendee. Stop before payment. With an independent Customer and basket, two Crew Passes plus two standalone GA reach the eight-admission cap. An attempted third standalone GA should hit the cap. [Customer cap rule](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/order_management/order_basket.py:1438>)

**Follow-up checks on separately authorized fixtures.** In fresh sessions, the Custom link should show Street Team alongside public tiers. The Quick Purchase link should offer Street Team alone and show QR delivery after an approved checkout. For a normal transfer-enabled issued ticket, use independent accounts to accept two transfers and verify a third is refused. For an independently eligible paid order, compare exchange eligibility immediately before and after **7 p.m. Pacific** on November 12. For printed ticket proof, verify the thermal title and message with a permitted Box Office fixture. These customer, reporting, transfer, exchange and printing outcomes are **Not run**.

### Source Venue 2353

> **November 29 Crew Pass handoff.** In Showpass Beta, **Organization With Refund Protection Disabled**, Venue **2353**, open **Pulse Room EDM Night 651122** at **The Pearl 16162**. **Pulse Room Crew Pass 1631572** is Hidden with no scheduled visibility change, CAD $95, configured inventory 10 and maximum two per purchase. **Preset Package 6595** contains three independently redeemable General Admission tickets **1631434** per pass. **Order form** saved and reopened with Early Entry **1631439** as the sole wristband question selection. For a later authorized release or Customer Tester check, first reopen **Packages → Pulse Room Crew Pass → Edit package** and verify the saved three-ticket composition and individual barcode settings. Stop before exposing the tier until test payment and sale readiness are confirmed. After separately authorized exposure, compare one Crew Pass at CAD $95 with three standalone GA at CAD $105, both before fees and taxes. Check the resulting attendee fields and stop before payment unless explicitly authorized. No checkout, payment, issuance, admission or public activation was run. [Crew Pass editor](https://beta.showpass.com/manage/events/pulse-room-edm-night/packages/6595/) · [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/)

> **Earlier November 29 handoff.** Event **651122** was Live and selling, with zero of 102 sold before the user added the Crew Pass tier. It runs November 12, 2032 at 9 p.m. through November 13 at 2 a.m. Pacific. Verified the four original tiers, GA discount **283471**, two arrival notes, Dark Hero branding, two email templates and **Night Guide** link `9121f10a`. To resume the thermal text, reopen **Advanced options** as an Organizer. If the save warning appears, use **Check save status** and stop if Showpass still requires support confirmation. When the editor is ready and the change is in scope, enter `PULSE ROOM EDM NIGHT` and `THE PEARL - QA` for the thermal fields, and wait for the completion signal before reopening. The blank Order form confirmation message needs its own exact review before a change. Purchase, check-in, print, email delivery and link attribution are **Not run**. [Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night/basic-info/) · [Advanced options](https://beta.showpass.com/manage/events/pulse-room-edm-night/advanced/)

> **November 27 readback.** Late Set Entry **1631539** was saved at CAD 24.00 with ten spots, maximum two per transaction, and 12:15 a.m. doors and scan start for the 12:30 a.m. set on November 13, 2032 Pacific. The wristband question was Early Entry-only, and the discount was GA-only. The intended GA → Early Entry upgrade had no saved path. [Tickets](https://beta.showpass.com/manage/events/pulse-room-edm-night/ticket-types/)

For a separately authorized **Customer Tester** after the exact upgrade exists and the Event is sellable, create a basket of two GA and one Late Set Entry, with discount unapplied. Expect CAD 94.00 before fees and tax. Apply the upgrade once on **Review**. After reload, expect zero GA, two Early Entry, and the same one Late Set Entry at CAD 122.00 before fees and tax. At the questions step, expect two Early Entry pickup dropdowns and no pickup dropdown for Late Set. When both GA admissions are represented by separate saved source rows, this also covers the specific historic split-row failure. Stop before payment. [[03 Test Cases/Checkout/upgrade-per-ticket-info-2026-11-12#TC-02 Upgrade|Previously confirmed split-row regression]]

> **Plan 6 setup carried forward.** In Showpass Beta Venue **2353**, **Pulse Room EDM Night 651122** is a Draft at **The Pearl 16162**. The show is November 12, 2032 at 9:00 p.m. through November 13 at 2:00 a.m. Pacific. Early Entry **1631439** is CAD 49.00, 12 spots, maximum two per transaction, with 8:00 p.m. doors and scan start and a required wristband choice during checkout. Early Bird **1631433** is CAD 25.00 with 20 spots and its November 9 cutoff. General Admission **1631434** is CAD 35.00 with 60 spots. Both standard tiers have 8:30 p.m. scan starts. `PULSEGA651122` (**283471**) is CAD 5.00 off one GA unit per signed-in Customer, up to eight discounted units total, through Online public checkout only. These settings were verified from saved Dashboard fields on November 26, 2026.

After separate authorization and verified sale readiness, the **Customer Tester** starts on the exact Event with one Early Entry and one General Admission ticket. Compare the CAD 84.00 ticket subtotal with the expected CAD 79.00 subtotal after `PULSEGA651122`, before fees and tax. The GA line receives CAD 5.00 off and the Early Entry line stays CAD 49.00. At guest information, Early Entry has the required pickup selection. The GA guest has only the applicable standard fields. Use a separate Early-Entry-only basket to check the promotion exclusion, and a GA-only basket to check the question exclusion. Stop before payment unless the receiving assignment authorizes it.

The **Box Office Tester** needs separately authorized issued tickets and an online timing fixture. At 8:15 p.m. Pacific, Early Entry is expected to admit and both standard tiers are expected to reject as too early. Use new, unscanned tickets for an independent check after 8:30 p.m. The scanner rejects at the exact stored start instant and admits strictly after it. The 2032 Draft provides the saved configuration. Running this test before the Event requires an authorized time-controlled fixture. [Server scan rule](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/models/ticket_lifecycle/ticket.py:1285>)

### Initial setup handoff

Historical record of Plan 5. Continue from the current four-tier setup above.

> In Showpass Beta Venue **2353**, reopen **Pulse Room EDM Night**, Event **651122**. It is a verified Music Draft at **The Pearl**, Location **16162**, with doors November 12, 2032 at 8:30 p.m. and a 9 p.m.–2 a.m. show in `America/Vancouver`. Early Bird **1631433** is CAD 25.00 with 20 places and a November 9 at 8 p.m. cutoff. General Admission **1631434** is CAD 35.00 with 60 places and uses the Event default end of sale. Both tiers had zero sold on November 26, 2026. The Basic info editor was left open. For a separately authorized Guest Tester check, select **Preview** from this Event and verify the title, venue, dates and both displayed tiers. Stop before adding tickets to a basket. Preview, purchase and publication are **Not run**. [Basic info](https://beta.showpass.com/manage/events/pulse-room-edm-night/basic-info/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save the missing Event details](#tc-01-save-the-missing-event-details) | Passed | The existing Draft reopened with the saved description, doors time and original schedule. |
| [TC-02 Save and reopen the two ticket types](#tc-02-save-and-reopen-the-two-ticket-types) | Passed | Two tiers with the expected prices, inventory, IDs and different sale cutoffs. |
| [TC-03 Save distinct Early Entry and standard scan starts](#tc-03-save-distinct-early-entry-and-standard-scan-starts) | Passed | Three saved tier IDs with 8:00 and 8:30 p.m. scan starts. |
| [TC-04 Scope a required wristband question](#tc-04-scope-a-required-wristband-question) | Passed | Only Early Entry is selected on the reopened required Dropdown. |
| [TC-05 Save the General Admission checkout discount](#tc-05-save-the-general-admission-checkout-discount) | Passed | The reopened code is restricted to GA and online checkout. |
| [TC-06 Complete the EDM listing](#tc-06-complete-the-edm-listing) | Passed | The subtitle, schedule copy, tags and genres persisted on the same Draft. |
| [TC-07 Configure the General Admission upgrade](#tc-07-configure-the-general-admission-upgrade) | Blocked | Destination search omits the Draft. The list remained empty after canceling. |
| [TC-08 Add Late Set Entry and preserve ticket scope](#tc-08-add-late-set-entry-and-preserve-ticket-scope) | Passed | One late tier, updated listing, and the original wristband and discount scopes after reopen. |
| [TC-09 Recreate the Draft in Venue 1859](#tc-09-recreate-the-draft-in-venue-1859) | Passed | Draft 651182, Location 16168, overnight Pacific schedule, subtitle and discovery fields. |
| [TC-10 Recreate the four ticket types in Venue 1859](#tc-10-recreate-the-four-ticket-types-in-venue-1859) | Passed | Four electronic ticket tiers, timing, sale cutoff, purchase limits and zero sold. |
| [TC-11 Save the Early Entry question in Venue 1859](#tc-11-save-the-early-entry-question-in-venue-1859) | Passed | Two pickup options and sole Early Entry applicability. |
| [TC-12 Save the GA-only discount in Venue 1859](#tc-12-save-the-ga-only-discount-in-venue-1859) | Passed | Discount 283607, GA 1631544 only, Online checkout and 0 / 8 uses. |
| [TC-13 Save the Crew Pass and Street Team tiers](#tc-13-save-the-crew-pass-and-street-team-tiers) | Passed | Preset 6594 and exact ticket, barcode, attendee and visibility settings. |
| [TC-14 Create the Custom and Quick Purchase links](#tc-14-create-the-custom-and-quick-purchase-links) | Passed | Two saved Event link cards with different public ticket visibility. |
| [TC-15 Save the event limits and thermal ticket text](#tc-15-save-the-event-limits-and-thermal-ticket-text) | Passed | Cap 8, exchange cutoff 2 hours, transfer override 2 and two thermal fields. |
| [TC-16 Add the wristband arrival note](#tc-16-add-the-wristband-arrival-note) | Passed | The note persisted with the three existing restrictions. |
| [TC-17 Check the 1859 upgrade destination](#tc-17-check-the-1859-upgrade-destination) | Blocked | GA selected, Draft destination absent and Create disabled. |
| [TC-18 Save and preview the 1859 event branding](#tc-18-save-and-preview-the-1859-event-branding) | Passed | Saved event-specific palette, layout and email fonts, confirmed visually on the relevant previews. |
| [TC-19 Save the 1859 General Admission upgrade](#tc-19-save-the-1859-general-admission-upgrade) | Passed | Reload confirmed one replacement from General Admission 1631544 to Early Entry 1631545 on Live Event 651182. |
| [TC-20 Save arrival notes and check the Event save status](#tc-20-save-arrival-notes-and-check-the-event-save-status) | Values verified, further saves blocked | Both notes reopened. Showpass still requires confirmation of the Event save and disabled Advanced and Order form saves. |
| [TC-21 Save the original Event branding](#tc-21-save-the-original-event-branding) | Passed | Reopened the three colors, Dark, Hero, Space Grotesk and Inter on Event 651122. |
| [TC-22 Save the purchase confirmation and reminder](#tc-22-save-the-purchase-confirmation-and-reminder) | Passed | Reopened both templates and verified both subjects and bodies. |
| [TC-23 Save the Night Guide tracking link](#tc-23-save-the-night-guide-tracking-link) | Passed | One Custom link reopened with token `9121f10a` and zero activity. |
| [TC-24 Check whether the Live Event is ready for an upgrade or package](#tc-24-check-whether-the-live-event-is-ready-for-an-upgrade-or-package) | Deferred | Open checkout regression and unverified paid bundle readiness. |
| [TC-25 Save the Pulse Room Crew Pass](#tc-25-save-the-pulse-room-crew-pass) | Passed | Package **6595** reopened with three GA tickets. Selling tier **1631572** is CAD $95, Hidden, with inventory 10 and limit two. The wristband question reopened as Early Entry only. |
| Checkout, admission, email delivery and publication | Not run | The runs verified saved configuration and the visual Draft Preview. |
