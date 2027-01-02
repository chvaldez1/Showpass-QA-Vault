# Overnight event dates · #8583 · 2026-12-31

## Overview

**Retest v3 · December 31, 2026, 13:36 CST.** All six desktop PR steps passed on new Draft 652371. The user published Event 652357 after v1. Its seven public date choices carried through to the Tickets screen in the signed-in Beta session. See TC-05 through TC-07. The earlier Draft references below describe v1.

Both desktop saves passed. Basic Info showed the expected dates after fresh loads at 1440 × 960 and 390 × 844. The mobile Manage Events app webview remains blocked because the authorized Browser session offers responsive sizing only.

## Confirmed bugs

None observed.

## Test index

TC-01 Create Event · TC-02 Basic Info · TC-03 Generator controls · TC-04 Mobile

## Setup / Prerequisites

Standard v1. Organizer Tester owned execution. Release Engineer and independent QA Lead approved the isolated draft plan before execution. Beta Dashboard → 1786-Anime → Build → Create event. Retain one Draft and compare each local start and end after both saves. Stop before publication or any unclear repeat save.

Selected saved location 8500 Macleod Trail Southeast in Calgary and Seasonal & Holiday. Used the displayed America/Toronto event zone for all comparisons. Evidence below transcribes the Browser form fields from fresh reads on December 31, 2026.

## TC-01 Create Event

1. Choose Several dates or showtimes → Generate dates → Hourly slots on selected dates. Select December 31, 2027, 23:30–01:30, 1 hour. Choose Add dates and Create event. Reload Basic Info at both widths.
   - **Expected** Two consecutive hours with the second starting in 2028.
   - **Actual · Passed** Both reloads showed Draft 652357, America/Toronto, rows 1–2 below exactly once.

## TC-02 Basic Info

1. Choose Generate more dates → Hourly slots on selected dates for January 3, 2028, 21:00–02:00, 1 hour. Choose Add dates → Save changes.
   - **Expected** Five additional hours, including two January 4 starts.
   - **Actual · Passed** Preview showed rows 3–7. The page reported “Event updated successfully”.
2. Reload Basic Info at both widths.
   - **Expected** Original pair plus five unique new slots.
   - **Actual · Passed** Draft 652357 retained America/Toronto. Both fresh reads matched all seven expected rows in order.

| Row | Start | End |
| --- | --- | --- |
| 1 | 2027-12-31 23:30 | 2028-01-01 00:30 |
| 2 | 2028-01-01 00:30 | 2028-01-01 01:30 |
| 3 | 2028-01-03 21:00 | 2028-01-03 22:00 |
| 4 | 2028-01-03 22:00 | 2028-01-03 23:00 |
| 5 | 2028-01-03 23:00 | 2028-01-04 00:00 |
| 6 | 2028-01-04 00:00 | 2028-01-04 01:00 |
| 7 | 2028-01-04 01:00 | 2028-01-04 02:00 |

## TC-03 Generator controls

1. Preview 09:00–09:00 and 09:00–14:00 on each selected date before adding the overnight range.
   - **Expected and actual · Passed** Both desktop generators disabled Add dates for equal times and previewed five consecutive daytime hours for the second range.

## TC-04 Mobile

1. Reopen the same draft at 390 × 844 after each desktop save. Preview January 3 again after the second save.
   - **Expected and actual · Passed** Two rows then seven matched desktop. The repeated preview identified all five existing slots, offered zero additions and disabled Add dates.
   - **Blocked** Native Manage Events webview creation, editing and readback require an app session.

## Postconditions and Cleanup

Cancelled the repeat preview, restored the viewport and verified [QA 8583 NYE](https://beta.showpass.com/manage/events/qa-8583-nye/basic-info/) remained Draft with seven dates.

## References / Open Questions

[PR #8583](https://github.com/showpass/showpass-frontend/pull/8583) targets develop. The [Beta request](https://showpass.slack.com/archives/C0CGNE4T18U/p1798732923903839) names Next.js 45a313ec and WebApp 66b36d27. Deployed revisions were unverified. The shared generator advances local dates. The Event model stores starts_on, ends_on and timezone in ../web-app/apps/tickets/models/event_management/event.py.

## TC-05 Fresh desktop retest · steps 1–5

Release Engineer and QA Lead approved v3. In 1786-Anime, repeat TC-01 and TC-02 at 1440 × 960 using [QA 8583 NYE Retest](https://beta.showpass.com/manage/events/qa-8583-nye-retest/basic-info/). Expect rows 1–2, then all seven above, America/Toronto.

**Passed.** Create event returned to the attendance choice. Searching All events → Draft by exact title and opening Edit confirmed 652371 with both rows. Generate more dates previewed rows 3–7. Save changes reported success. Fresh reads on desktop and 390 × 844 matched every start and end after each save. Both saves were made on desktop.

## TC-06 Fresh preview · step 6

**Passed.** After the second reload, Generate more dates → Hourly slots on selected dates on Jan 5, 2028 showed five consecutive hours from 09:00 through 14:00. Changing the end to 09:00 produced zero matches and disabled Add dates. Cancel and reload retained exactly seven rows. Draft Preview → Buy Tickets showed the same seven intervals.

## TC-07 Published date selection

**Passed in the signed-in browser.** Overview showed Live, Selling now, Event 652357. Basic Info matched rows 1–7. On the [public event page](https://beta.showpass.com/qa-8583-nye/), Buy Tickets listed those seven intervals in EST. Select each date, compare Starts and Ends on Tickets, then return with Back. All seven matched individually on desktop. At 390 × 844 all seven options matched and rows 1, 2, 5 and 6 carried through correctly. Rows 3, 4 and 7 were unrun at that width beyond the list.

Retained Draft 652371, restored the viewport and left the published schedule intact. Zero tickets added. Evidence consists of Browser text and control states transcribed above. No screenshots archived.

## Results

QA Lead approved the v3 evidence for the desktop steps, responsive readback and signed-in public checks. Native Manage Events webview blocked by Browser-only access. Signed-out access unrun. Full cross-platform verification remains open.
