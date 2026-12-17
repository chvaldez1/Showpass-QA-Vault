---
title: Foothills Comic Con - Beta Draft
date: 2026-12-17
tags:
  - qa/events
  - qa/browser-testing
---

# Foothills Comic Con (QA)

On December 17, 2026, the Organizer Builder created and reopened **Event 651728** in Showpass Beta under **1859-qa-cad**. The fictional Draft runs Saturday, **April 10, 2027, 10 a.m.–6 p.m. Mountain Time**, at the saved **Spruce Meadows** location, **18011 Spruce Meadows Way SW, Calgary, AB**. General doors open at **9:45 a.m.** All four Create event sections were filled. Three CAD ticket types, one Workshop-only question, a post-purchase message, and the event’s Important Info were saved and verified. [Basic info](https://beta.showpass.com/manage/events/foothills-comic-con-qa/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/foothills-comic-con-qa/)

## Confirmed bugs and configuration findings

No failed save was confirmed. In Preview, **Contact Information** shows copy for **Churchill Park Music Festival** from the shared Organizer description. The event-specific location, program and Important Info are correct. The Draft keeps the Organization’s refund policy and shows an inherited image in Preview. Both event artwork fields are blank pending approved banner and square images. [Source for Organizer contact copy](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/public/features/detail-pages/presets/shared/MainContent/MainContent.web.tsx:38>)

## Test index

- [TC-01 Create and reopen the full listing](#tc-01-create-and-reopen-the-full-listing)
- [TC-02 Save and reopen three electronic passes](#tc-02-save-and-reopen-three-electronic-passes)
- [TC-03 Save the Workshop question and confirmation](#tc-03-save-the-workshop-question-and-confirmation)
- [TC-04 Save Important Info and inspect Draft Preview](#tc-04-save-important-info-and-inspect-draft-preview)

## Setup and scope

The signed-in Organizer used the visible Codex in-app browser on `beta.showpass.com`. The deployed build was unknown. The exact title had zero matching results in **Upcoming** and **Draft** under **1859-qa-cad**. **Organization settings → General → Currency** displayed **Canadian Dollars**. The independent QA Lead approved read-only Plan CN1 and the final Plan CN2 after both Masters reviewed Draft creation, inherited and explicit ticket times, ticket delivery, scoped question persistence, and Preview. Edit scope covered one new Draft and its event-owned records. No cleanup is pending. Publication, purchase, email delivery and admission are **Not run**.

Calgary Expo’s use of Artist Alley, live programming and cosplay informed the fictional program. Spruce Meadows describes indoor trade-show space at the same address as the saved location. No booking or affiliation is implied for this QA fixture. [Calgary Expo main events](https://fanexpohq.com/calgaryexpo/main-events/) · [Spruce Meadows trade shows and fairs](https://www.sprucemeadows.com/events/event-type-details.jsp?id=6)

## TC-01 Create and reopen the full listing

**Start here.** In Beta as an Organizer under **1859-qa-cad**, open **Build → Create event** at the supplied [Create event page](https://beta.showpass.com/manage/events/create/).

1. Select **One event**. Enter **Foothills Comic Con (QA)**. Choose the saved **Spruce Meadows** location and **America/Edmonton**. Use April 10, 2027 for the start, end and doors dates. Set **Start time** to 10 a.m., **End time** to 6 p.m., and **Doors open time** to 9:45 a.m. Add **Hobbies & Special Interests** and **Film, Media & Entertainment**, plus `artist alley`, `indie comics` and `cosplay`. Write the day’s program with the 11:15 a.m. inking demo, the 1:15–2 p.m. workshop, the 3:30 p.m. cosplay showcase, and a comparison of the three passes. Select **Create event** once.

   **Expected.** One Draft opens with a new Event ID and the exact settings from the create form.

   **Actual — Passed.** The editor opened Event **651728** as Draft. On fresh Basic info reads, the name, location, time zone, schedule, category pair, all three tags and both formatted description sections persisted. Showpass displayed the `cosplay` tag as **Cosplay**.

2. Open **Event details → Advanced**, enter **Artist Alley, cosplay and hands-on comic making** in **Subtitle**, select **Done**, then **Save changes**. Reload Basic info and reopen **Advanced**.

   **Expected.** The subtitle persists on Draft **651728**.

   **Actual — Passed.** The exact subtitle was read back after reloading. [Basic info](https://beta.showpass.com/manage/events/foothills-comic-con-qa/basic-info/) · [[03 Test Cases/Events/02 Manage/01 Basic info|Basic info coverage]]

## TC-02 Save and reopen three electronic passes

**Start here.** In Draft **651728**, select **Tickets** from the event section menu. Check the empty ticket list and **Default End Sale Time → End of the event**.

1. Select **Add ticket type** for each row in the table. Enter the name, price and inventory, and keep **Public** within the Draft. Select **Save**. Reopen each ticket using **Edit ticket type**, add a description matching its pass, and set **Maximum purchase limit**, **Override sales times**, and **Ticket timing** as shown. Select **Continue** in each editor, then **Save** on **Tickets**. Reload and reopen all three types, including **Delivery & transfers**.

   | Ticket | ID | Base CAD | Inventory | Max per online order | Doors / scan starts | Online sale ends |
   | --- | --- | ---: | ---: | ---: | --- | --- |
   | General Admission | 1632376 | $32.00 | 160 | 6 | 9:45 a.m. inherited doors / 9:45 a.m. explicit scan | 6 p.m. inherited |
   | Early Entry – Artist Alley | 1632377 | $45.00 | 30 | 2 | 9 a.m. custom doors / 9 a.m. explicit scan | 9 a.m. custom |
   | Workshop Pass – Mini-Comic Lab | 1632378 | $58.00 | 18 | 2 | 9:45 a.m. inherited doors / 9:45 a.m. explicit scan | 1 p.m. custom |

   All times are Mountain Time on April 10. Early Entry includes day admission and entry to Artist Alley before general doors. Workshop Pass includes day admission and one seat at the **1:15–2 p.m. Mini-Comic Lab**. Its check-in time is **1:05 p.m.**

   **Expected.** Three distinct tiers reopen with zero sold, the saved prices, capacity, visibility, descriptions, limits and settings above, and electronic delivery.

   **Actual — Passed.** The reloaded ticket table showed all three rows as Public with zero sold. The editors showed their saved settings and **Electronic ticket** checked. Shipping and will call were clear. **Total Event Inventory** remained blank with an inherited combined limit of **208**, and no shared pools were created. [Tickets](https://beta.showpass.com/manage/events/foothills-comic-con-qa/ticket-types/) · [[03 Test Cases/Events/02 Manage/02 Tickets|Tickets coverage]]

## TC-03 Save the Workshop question and confirmation

**Start here.** Open **Order form** on Draft **651728** after all three ticket IDs exist.

1. Keep **Standard Info**. Select **Add field → Dropdown**, name it **Workshop focus**, enter **Storyboarding** and **Inking and lettering**, and leave **Required** off. Clear the default **Ticket type applicability** selections and select only **Workshop Pass – Mini-Comic Lab**. Under **Confirmation → Post-purchase message**, enter `Have your mobile ticket ready at Spruce Meadows. General doors open at 9:45 a.m. Early Entry starts at 9:00 a.m. Workshop Pass holders should check in by 1:05 p.m. for the 1:15 p.m. Mini-Comic Lab.` Select **Save**, reload and reopen the question.

   **Expected.** The question has both answers, optional status and exactly one eligible type. The post-purchase message persists.

   **Actual — Passed.** Showpass displayed **Order form saved**. After reload the question had both answers, **Required** off and **1 selected**. Workshop was checked and the other two types were clear. **Standard Info** and the message persisted. **Collect guest information per ticket** was off. [Order form](https://beta.showpass.com/manage/events/foothills-comic-con-qa/order-form/) · [[03 Test Cases/Events/02 Manage/05 Order form|Order form coverage]]

## TC-04 Save Important Info and inspect Draft Preview

1. Open **Legal & important info**. Under **Important info & restrictions**, enter `Have your mobile ticket ready. Please ask before photographing another attendee. Workshop Pass holders should check in by 1:05 p.m.` and press Enter. Select **Save changes**, reload and inspect the saved entry. From **Basic info**, select the event header’s **Preview**.

   **Expected.** The exact instruction reopens and appears in **Important Info** in the matching Draft Preview. The saved Calgary location, hours, program and pass descriptions are visible there.

   **Actual — Passed.** The entry reopened. Preview displayed the saved Draft banner, exact title, date, 10 a.m.–6 p.m. hours, 9:45 a.m. general doors, Spruce Meadows location, formatted program and pass comparison, and the Important Info entry. The browser activity includes a screenshot of the matching Preview. [Legal & important info](https://beta.showpass.com/manage/events/foothills-comic-con-qa/legal/) · [Draft Preview](https://beta.showpass.com/preview/foothills-comic-con-qa/)

## Continuation handoff

> **Foothills Comic Con (QA), Beta Draft 651728**, under **1859-qa-cad**, was last verified December 17, 2026. Saturday, April 10, 2027 at Spruce Meadows, 10 a.m.–6 p.m. MT, general doors 9:45 a.m. General Admission **1632376**, Early Entry **1632377** and Workshop Pass **1632378** are saved. The Workshop-only optional question, post-purchase message and Important Info are saved. Checkout, payment, email delivery, admission and publication are **Not run**. No cleanup is pending. The image fields need approved art. Preview Contact Information shows the shared Organizer’s Churchill Park Music Festival text. From the [Draft Preview](https://beta.showpass.com/preview/foothills-comic-con-qa/), select **Additional info** and confirm the April 10 schedule, then select **Important Info** and confirm the workshop check-in note. Stop before **Buy Tickets**. For art, start at [Basic info](https://beta.showpass.com/manage/events/foothills-comic-con-qa/basic-info/) after approved assets are supplied.

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Create and reopen the full listing](#tc-01-create-and-reopen-the-full-listing) | Passed | New Draft ID and persisted Basic info. |
| [TC-02 Save and reopen three electronic passes](#tc-02-save-and-reopen-three-electronic-passes) | Passed | Three saved IDs, capacities, prices, limits, times and delivery. |
| [TC-03 Save the Workshop question and confirmation](#tc-03-save-the-workshop-question-and-confirmation) | Passed | One selected ticket type and the reopened message. |
| [TC-04 Save Important Info and inspect Draft Preview](#tc-04-save-important-info-and-inspect-draft-preview) | Passed | Saved instructions and matching Preview. |
| Checkout, payment, email delivery, admission and publication | Not run | Stopped in Draft Preview. |
