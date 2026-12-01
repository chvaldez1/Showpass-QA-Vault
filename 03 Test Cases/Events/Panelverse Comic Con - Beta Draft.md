---
title: Panelverse Comic Con - Beta Draft
date: 2026-11-27
tags:
  - qa/browser-testing
  - events
---

# Panelverse Comic Con

The Organizer Builder created and reopened fictional Event **651181** in Showpass Beta under **Fan Expo HQ USA → MEGACON Orlando**, Venue **2241**. The Draft runs Saturday, **March 20, 2027, 10:00 a.m.–6:00 p.m. Eastern** at the existing **Orange County Convention Center**, 9800 International Dr, Orlando, FL, Location **16106**. Venue currency is **USD**. The draft has three electronic ticket types, a Workshop-only question, and a General Admission-only online discount. [Basic info](https://beta.showpass.com/manage/events/panelverse-comic-con/basic-info/)

## Confirmed bugs

No saved setup failure was confirmed. During the duplicate check, the **All events → Create event** button opened the legacy create page. The Organizer returned to the supplied new Dashboard URL before editing. The new form initially had two preselected categories. After it displayed **Choose up to three categories**, the Organizer cleared those two and saved the two intended categories.

## Test index

- [TC-01 Save the single-day convention listing](#tc-01-save-the-single-day-convention-listing)
- [TC-02 Save the three ticket types](#tc-02-save-the-three-ticket-types)
- [TC-03 Scope the required workshop question](#tc-03-scope-the-required-workshop-question)
- [TC-04 Restrict PANELVERSE5 to General Admission](#tc-04-restrict-panelverse5-to-general-admission)

## Setup and scope

The signed-in Organizer used the Codex in-app browser and the new Dashboard on November 27, 2026. The deployed build was unknown. The Backend and Frontend Masters traced permissions, saved-location behavior, ticket scan and sale rules, and order-form scope. The Release Engineer and independent QA Lead approved Plan C1 for one isolated Draft. The original location was reused. The venue's **General → Currency** showed US Dollars. Artwork is pending. **Preview, publication, checkout, purchase, delivery and Check In are Not run.**

## TC-01 Save the single-day convention listing

**Start here.** In Showpass Beta under **MEGACON Orlando**, use **Build → All events** to search for `Panelverse Comic Con` in **Upcoming** and **Draft**. Open the [new Create event form](https://beta.showpass.com/manage/events/create/) once both searches have no matches.

1. Choose **One event**. Enter **Panelverse Comic Con** and choose the saved Orange County Convention Center option ending in **Orlando, FL**. Use `America/New_York`, March 20, 2027 for Start date and End date, **10:00 AM** Start time and **6:00 PM** End time. Use **Add Open Time** for **9:45 AM** on the same date. Add the program for Artist Alley, live comic-making, the workshop and cosplay. Select **Hobbies & Special Interests** and **Film, Media & Entertainment**, with the tags `independent zines`, `sequential art` and `cosplay showcase`. Select **Create event**.

   **Expected.** One Draft opens at **Basic info** with the selected location, categories, tags and same-day schedule.

   **Actual — Passed.** Both searches were empty before creation. Event **651181** opened as Draft and **Basic info** reopened with both March 20 dates, 10 a.m.–6 p.m. hours, 9:45 a.m. doors, both categories and the program. The program gives Early Access holders 9 a.m. entry, the 11:30 a.m. creator demo, the 1–2:15 p.m. workshop and the 3:30 p.m. cosplay showcase.

   ![[99 Archive/QA Evidence/events/panelverse-comic-con-beta-2026-11-27/draft-listing.jpg|600]]

## TC-02 Save the three ticket types

**Start here.** Open **Tickets** on Draft **651181**. The Event initially has no ticket types and uses **End of the event** for its default end of sale.

1. Select **Add ticket type** three times. Enter the names, inventory and USD prices below, keep **Public**, and select **Save**. Open each saved row with **Edit ticket type**, enter its short admission description and **Maximum purchase limit**, and set its **Ticket timing** and **Override sales times** as applicable. Set custom dates to March 20, 2027 Eastern. Select **Continue** for each edit, then **Save** on **Tickets**. Reload and reopen the rows.

   | Ticket type | ID | USD and inventory | Maximum per transaction | Doors and scan start | Sale end |
   | --- | --- | --- | --- | --- | --- |
   | General Admission | 1631540 | $32.00, 180 | 6 | Doors inherit 9:45 a.m., scan set to 9:45 a.m. | Inherits 6:00 p.m. |
   | Early Access Artist Alley | 1631541 | $48.00, 30 | 2 | Both set to 9:00 a.m. | Inherits 6:00 p.m. |
   | Workshop Pass: Make a Mini-Comic | 1631542 | $59.00, 16 | 2 | Doors inherit 9:45 a.m., scan set to 9:45 a.m. | 12:30 p.m. |

   **Expected.** All three tiers persist with zero sold, their own descriptions and limits, and electronic delivery. The Workshop Pass includes general entry and one seat at the 1–2:15 p.m. workshop. The ticket shares the Event's advertised start and end because the workshop is one activity within the convention.

   **Actual — Passed.** The ticket rows and reopened editors matched the table. Each tier had **Electronic ticket** selected. **Standard shipping** and **Will call/pick up** were clear. Each row showed zero sold.

   ![[99 Archive/QA Evidence/events/panelverse-comic-con-beta-2026-11-27/ticket-types.jpg|600]]

   [[03 Test Cases/Events/02 Manage/02 Tickets#SPT-5733: Dashboard - Tickets - Save a custom ticket or scanning time|Vault case for saving ticket timing]]

## TC-03 Scope the required workshop question

**Start here.** After the three ticket types exist, open **Order form** on Draft **651181**. The initial form has no custom questions.

1. Keep **Standard Info** and enable **Collect guest information per ticket** for the Event. Leave **Collect information after payment** and **Require box office information collection** off. Select **Add field → Dropdown**. Set the title to **Mini-comic workshop track**, with **Script & Storyboard** and **Inking & Layout** as the options. The help text asks for one track per attendee and gives the 1–2:15 p.m. session time. Turn on **Required**. Under **Ticket type applicability**, clear General Admission and Early Access Artist Alley. Save, reload and open the field.

   **Expected.** The saved Dropdown has both options, **Required** is on, and **Workshop Pass: Make a Mini-Comic** is the sole selected ticket. Standard guest information is collected per ticket for the Event.

   **Actual — Passed.** After **Order form saved**, the reopened question showed both options, **Required**, and **1 selected**. Only Workshop Pass was checked. **Standard Info** and per-ticket collection persisted. After-payment and Box Office enforcement were both off.

   ![[99 Archive/QA Evidence/events/panelverse-comic-con-beta-2026-11-27/workshop-question.jpg|600]]

   [[03 Test Cases/Events/02 Manage/05 Order form#SPT-3253: Dashboard - Order Form - Add a custom question by type|Vault case for adding a custom question]]

## TC-04 Restrict PANELVERSE5 to General Admission

**Start here.** In **Promote → Discounts** for the Venue, search for `PANELVERSE5` and verify no existing code. Open **Discounts** on Event **651181** and select **Create Discount**.

1. Enter `PANELVERSE5` and set **Discount Unit** to **$**, **Discount Amount** to **5** and **Amount off** to **Individual items**. Under **Certain items of this type → Events**, keep only General Admission **1631540** for Panelverse Comic Con. Set **Item limit per customer** to **1** and **Overall usage limit** to **8**. In **Accepted Locations**, keep **Online public checkout** selected and clear **Box office**. Select **Save**. On the saved row, choose **Actions → Edit**.

   **Expected.** The code reopens with one eligible ticket, both caps, online-only redemption and zero recorded uses.

   **Actual — Passed.** Discount **283606** appeared at **$5.00**, **0 / 8** and item limit **1**. The reopened form showed only General Admission selected, individual-item pricing and Online public checkout enabled. Early Access, Workshop and Box office were all clear. [Saved discount](https://beta.showpass.com/manage/events/panelverse-comic-con/discounts/edit/?id=283606&type=single)

   ![[99 Archive/QA Evidence/events/panelverse-comic-con-beta-2026-11-27/ga-discount.jpg|600]]

   [[03 Test Cases/Events/03 Promote/01 Discounts|Vault cases for Event discounts]]

## Continuation handoff

Event **651181** is a **Draft**, last verified in Beta on November 27, 2026 under MEGACON Orlando **2241**. Basic info was left open. The three USD ticket tiers, doors and scanning times, Workshop-only question and GA-only discount are saved. No existing records were changed and no cleanup is pending. Checkout requires a separately authorized buyable test state. No transaction has been attempted. [Basic info](https://beta.showpass.com/manage/events/panelverse-comic-con/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/panelverse-comic-con/ticket-types/) · [Order form](https://beta.showpass.com/manage/events/panelverse-comic-con/order-form/)

**Customer Tester, after sale readiness and separate authorization.** Before the 12:30 p.m. Workshop cutoff, sign in as a QA Customer with no paid or pending `PANELVERSE5` use. Build a mixed basket with **two General Admission, one Early Access Artist Alley, and two Workshop Pass** tickets. Confirm the base ticket subtotal is **$230.00** before fees and tax. Apply `PANELVERSE5`. Expect **$225.00** before fees and tax, with one GA ticket receiving $5 off and the other four tickets staying at their listed prices. Proceed to guest details. Expect one required workshop track for each Workshop Pass. Leave one unanswered to verify it blocks continuation, then choose one option on each Workshop ticket. Stop before payment.

**Box Office Tester, after separately authorized issuance and time control.** Use fresh unscanned tickets for each comparison. At **9:15 a.m. Eastern** on the Event date, expect Early Access **1631541** to admit and GA **1631540** and Workshop **1631542** to reject as too early. At **9:46 a.m.**, expect GA and Workshop to admit. Each Workshop Pass uses the convention's electronic admission. Workshop track is recorded as an order-form answer.

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save the single-day convention listing](#tc-01-save-the-single-day-convention-listing) | Passed | Draft 651181 reopened with the Orlando location and schedule. |
| [TC-02 Save the three ticket types](#tc-02-save-the-three-ticket-types) | Passed | Saved tier IDs, prices, inventory, delivery, sale and scan settings. |
| [TC-03 Scope the required workshop question](#tc-03-scope-the-required-workshop-question) | Passed | One selected tier and two saved Dropdown options. |
| [TC-04 Restrict PANELVERSE5 to General Admission](#tc-04-restrict-panelverse5-to-general-admission) | Passed | Reopened discount 283606 with GA-only and online-only scope. |
| Preview, checkout, purchase, Check In and publication | Not run | Verification ended in the saved Draft editor. |
