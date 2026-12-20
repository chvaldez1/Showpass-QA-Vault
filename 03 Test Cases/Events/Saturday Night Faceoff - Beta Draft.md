---
title: Saturday Night Faceoff - Beta Draft
date: 2026-12-19
tags:
  - qa/events
  - qa/browser-testing
---

# Saturday Night Faceoff [QA]

The Organizer Builder created recurring Showpass Beta Draft **651813** under **1859-qa-cad**. The fictional **Harbour Owls vs. Summit Bears** series has games on **March 6 and March 13, 2027**, from **7:00 to 9:30 p.m. Mountain time**, with general doors at **6:00 p.m.** Both dates use **QA 8010 Basic full address**, **101 9 Ave SW, Calgary**, as a saved test location. The series and both games reopened as Draft. [Series editor](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa/basic-info/) · [Series Preview](https://beta.showpass.com/preview/saturday-night-faceoff-qa/)

The follow-up saved four arena ticket types on both game drafts, including an exactly-four End Zone offer. The **Giants Stadium** map was attached to the series. Seat allocations are deferred. [Current ticket setup](#tc-04-save-four-arena-ticket-types-and-dated-copy)

## Setup and scope

The signed-in Organizer used the visible Codex in-app browser and the existing Beta Create event page. **Several dates or showtimes** was selected on arrival, so the build preserved the recurring format. The independent QA Lead approved Plan H2 for the series, two games, and event-owned ticket and order-form settings. The existing [Winter Classic hockey fixture](Winter%20Classic%20Hockey%20Series%20-%20Beta%20Draft.md) supplied a comparable game schedule and verified QA location. The deployed build was unverified. The series and its dates are retained. Publication, basket creation, payment, and scanning are **Not run**.

## Test index

- [TC-01 Save the series and both schedules](#tc-01-save-the-series-and-both-schedules)
- [TC-02 Configure and reopen the three ticket tiers](#tc-02-configure-and-reopen-the-three-ticket-tiers)
- [TC-03 Verify the checkout form and game previews](#tc-03-verify-the-checkout-form-and-game-previews)
- [TC-04 Save four arena ticket types and dated copy](#tc-04-save-four-arena-ticket-types-and-dated-copy)

## TC-01 Save the series and both schedules

1. In the Beta Dashboard under **1859-qa-cad**, open **Build → Create event → Several dates or showtimes**. Enter **Saturday Night Faceoff [QA]**, the Harbour Owls vs. Summit Bears matchup, and the saved Calgary test location. Select **America/Edmonton**, **Sports**, and tags `ice hockey`, `game night`, and `rivalry series`. Add March 6 and March 13 with **7:00 p.m.** starts and **9:30 p.m.** ends. Select **Create event**. Under **Basic info → Date and time**, open **More actions → Add Open Time** for both dates. Select **Save changes** and reopen the series.

   **Expected.** One Draft parent with two same-day game records. Each game's doors open one hour before puck drop.

   **Actual — Passed.** Series 651813 and both dates showed **Draft**. Each date reopened with a 7:00 p.m. start, 9:30 p.m. end and 6:00 p.m. doors. **Build → All events → Draft** showed a single matching series with **2 events**. The address, category and tags reopened on the series.

   | Game | Draft record | Preview |
   | --- | --- | --- |
   | March 6 opening night | [651814](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-06-20-5180/basic-info/) | [March 6 Preview](https://beta.showpass.com/preview/saturday-night-faceoff-qa-27-03-06-20-5180/) |
   | March 13 rematch | [651815](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-13-20-9629/basic-info/) | [March 13 Preview](https://beta.showpass.com/preview/saturday-night-faceoff-qa-27-03-13-20-9629/) |

## TC-02 Configure and reopen the three ticket tiers

1. On the series, open **Tickets**. Select **Add ticket type** for each tier below. Set price, per-game capacity and Public visibility within the Draft. Edit each tier and set its description and **Maximum purchase limit**. Use **Override sales times → Sale ends on** and **Ticket timing → Custom door time** for the applicable tiers. Select **Continue** in the ticket editor and **Save** on **Tickets**. Open each dated event's tickets to verify the effective settings.

   | Tier | Parent ID | March 6 ID | March 13 ID | Base price | Capacity per game | Max per order | Doors MT | Sales end MT |
   | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
   | Game Night Admission | 1632626 | 1632629 | 1632632 | $24.00 | 120 | 8 | 6:00 p.m. inherited | 9:30 p.m. on the game date |
   | Early Bird Admission | 1632627 | 1632630 | 1632633 | $18.00 | 40 | 6 | 6:00 p.m. inherited | March 1 at 11:59 p.m. for either game |
   | Warm-Up Access | 1632628 | 1632631 | 1632634 | $36.00 | 30 | 4 | 5:45 p.m. on the game date | 6:15 p.m. on the game date |

   **Expected.** Both games get the three tiers and their prices and limits. Early Bird has the same advance cutoff for both games. Warm-Up Access allows earlier arrival and closes when warm-ups begin on its game date.

   **Actual — Passed after correction.** Both ticket tables and the six dated ticket editors reopened with the prices, capacities and maximum purchase limits shown. The March 13 Warm-Up type initially inherited March 6 dates for its custom doors and sale cutoff. Those two fields were corrected in March 13 ticket type **1632634** and reopened at **March 13, 5:45 p.m.** and **March 13, 6:15 p.m.** The series ticket descriptions also reopened. [Series tickets](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa/ticket-types/) · [March 6 tickets](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-06-20-5180/ticket-types/) · [March 13 tickets](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-13-20-9629/ticket-types/)

## TC-03 Verify the checkout form and game previews

1. On the series, save the Beta test-refund policy and add `Each ticket is valid for the game date shown.` and `Have your mobile ticket ready at the door.` under **Legal & important info**. In **Order form**, add the optional **Dropdown** `Which team are you cheering for?` with **Harbour Owls**, **Summit Bears**, and **Neutral fan**. Under **Ticket type applicability**, leave only **Warm-Up Access** selected. In **Confirmation → Post-purchase message**, explain how to check the selected game date, the general and warm-up entry times, and the 7:00 p.m. puck drop. Save and reopen the series and dated forms.

   **Expected.** The series retains the optional question with only Warm-Up Access selected. Both game records reopen with the saved post-purchase message. The dated checkout question is managed on the series.

   **Actual — Passed for configuration.** The series question, three options, optional status and one selected ticket type reopened. Both dated Order form pages reopened with the confirmation message. The dated Dashboard pages show the Confirmation section. The source maps a series question's ticket applicability to its inheriting game ticket types. Buyer display remains **Not run**. [Series Order form](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa/order-form/) · [Source test for question inheritance](</Users/christianvaldez/Documents/Showpass/repos/web-app/apps/tickets/tests/api/venue/events/test_api_venue_based_event_order_form_lifecycle.py:540>)

2. Open **Preview** from the series and each game editor. Check the title and dates, the Calgary QA location, the game times and the legal copy.

   **Expected.** The series shows the full date range. Each game lists its own date, 6:00 p.m. doors, 7:00 p.m. start and 9:30 p.m. end.

   **Actual — Passed.** The series and both dates displayed the Draft Preview notice and saved listing. Each dated Preview showed its own date and hours, the saved QA location, entry notes and event refund policy. The Preview used the default artwork and displayed the Organization's shared Churchill Park Music Festival contact copy. The series editor was left open.

## TC-04 Save four arena ticket types and dated copy

On December 19, 2026 the Organizer used the visible Beta Dashboard under **1859-qa-cad**. The independent QA Lead approved the read-only preflight, the map setup, then the revised ticket-and-copy scope. The user asked to focus on ticket types and supporting settings and retain the map already attached. The saved **Giants Stadium** rink map **2294** was linked from the series **Seating** page before that direction. Its library summary showed **4,180 seats**. Seat allocations were deferred before any assignment changes. [Series Seating](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa/seating/)

1. Open **Tickets** on series **651813**. Rename the first two tiers, update the prices and caps, and add **End Zone Group of Four**. Edit each ticket's description and purchase limits. Clear the former Early Bird cutoff on **Centre Ice**. Keep Warm-Up's earlier doors and sale cutoff. Select **Continue** in each editor and **Save** on the series **Tickets** page. Reopen and verify the matching types on both games.

   **Expected.** Four Public ticket types within each Draft. The group offer requires exactly four tickets online at CAD $25 per ticket. Warm-Up keeps its local doors and cutoff on each date.

   **Actual — Passed for configuration.** All eight dated ticket editors reopened with the caps, prices and purchase limits below. Both Warm-Up tickets retained **5:45 p.m. MT doors** and a **6:15 p.m. MT sales cutoff** on their respective dates. Centre Ice uses the event's default sale end. The group offer is four units of the same ticket type, at CAD $100 base before fees and tax. The saved caps describe ticket-type inventory. Seat availability and online enforcement were outside this run.

   | Ticket type | Parent ID | March 6 ID | March 13 ID | Base CAD per ticket | Cap per game | Public quantity |
   | --- | ---: | ---: | ---: | ---: | ---: | --- |
   | End Zone | 1632626 | 1632629 | 1632632 | $29.00 | 120 | Up to 8 |
   | Centre Ice | 1632627 | 1632630 | 1632633 | $45.00 | 80 | Up to 6 |
   | Warm-Up Access | 1632628 | 1632631 | 1632634 | $58.00 | 30 | Up to 4 |
   | End Zone Group of Four | 1632635 | 1632636 | 1632637 | $25.00 | 40 | Exactly 4 |

2. Save the matchup and ticket choices in the series description. Name March 6 **Harbour Owls vs. Summit Bears – Opening Night [QA]** with the subtitle `Watch Harbour pressure the first pass out of the zone`. Name March 13 **Harbour Owls vs. Summit Bears – Rematch [QA]** with the subtitle `See what changes when Summit gets a second look`. Update **Order form → Confirmation** with both door times and the game-date reminder. Reopen the series question and both Draft Previews.

   **Expected.** The two dated previews show their own title and subtitle and the original game hours. Both dated forms show the updated confirmation. The team question applies to Warm-Up Access only.

   **Actual — Passed.** Both Preview pages showed their exact title and subtitle, **6:00 p.m. general doors** and **7:00–9:30 p.m. MT**. The series description and both dated confirmation messages were read back. Adding the new tier had selected it for the team question. The selection was corrected and reopened with Warm-Up Access as the sole selected type. The series was left open on **Tickets**. [Opening Night Preview](https://beta.showpass.com/preview/saturday-night-faceoff-qa-27-03-06-20-5180/) · [Rematch Preview](https://beta.showpass.com/preview/saturday-night-faceoff-qa-27-03-13-20-9629/)

## Continuation handoff

In Showpass Beta **1859-qa-cad**, open [Tickets on series Draft 651813](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa/ticket-types/). The four types in TC-04 and both dated previews were verified on December 19, 2026. The saved Giants Stadium rink map is attached to the series. Seat allocations, buyer availability, and checkout remain outstanding. If assigned-seat setup is authorized next, start with the series **Seating** and identify the actual seat blocks for the four named choices, including an eligible consecutive group of four. Reopen each occurrence's own seating and ticket settings after any assignments. [March 6 tickets](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-06-20-5180/ticket-types/) · [March 13 tickets](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-13-20-9629/ticket-types/)

## Results

| Check | Result | Saved proof |
| --- | --- | --- |
| [TC-01 Series and dates](#tc-01-save-the-series-and-both-schedules) | Passed | Draft series 651813 and both dated drafts reopened with the saved schedule. |
| [TC-02 Tickets and timing](#tc-02-configure-and-reopen-the-three-ticket-tiers) | Passed | Six dated ticket types reopened, including the corrected March 13 Warm-Up overrides. |
| [TC-03 Order form and game Preview](#tc-03-verify-the-checkout-form-and-game-previews) | Passed for configuration | Series question, dated messages, and both dated Preview pages reopened. |
| [TC-04 Four arena ticket types and dated copy](#tc-04-save-four-arena-ticket-types-and-dated-copy) | Passed for configuration | Both games showed four types, the group-of-four quantity, preserved Warm-Up times, and game-specific preview copy. |
| Seat allocation | Deferred | The attached Giants Stadium map was retained at the user's direction. |
| Checkout, payment, publication and admission | Not run | Stopped at Draft verification. |
