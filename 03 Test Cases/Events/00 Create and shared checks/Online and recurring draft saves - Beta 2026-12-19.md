# Online and recurring draft saves on Beta

December 19, 2026 · Organizer Dashboard · **1859-qa-cad** (1859) · **Canada/Eastern** verified in Organization settings → General.

The series editor and buyer Preview agreed on all three dates. The rejected edit saved neither field. Renaming the online event preserved its location and ticket. The room also survived a second rename after Live stream became available. C2 passed on Beta. No confirmed bug.

## Setup and scope

The QA Lead approved the draft-only plan. I used the visible Beta in-app browser, the selected Organizer session and two new drafts. The deployed build was unknown. The Preview and room screenshots are in the browser transcript. No local screenshot file was available.

## TC-01 Online event rename

1. In **Create event → One event**, enter QA Online Room Check, select **This is an online-only event**, CN Tower in Toronto, Education and December 27, 2026 at 9 PM through December 28 at 2 AM Toronto time. Create the draft. In **Tickets**, add Online Admission, inventory 12, free, Public. Save and reload.
   **Expected and observed** — Draft 651818 reopened with the selected location, online flag and ticket 1632658 with those values.
2. Look for **Settings → Live stream** to save a room before renaming.
   **Expected** — Configure and reopen a room linked to the ticket. **Actual** — The event menu lacked Live stream and Overview had no room action. The online-only checkbox alone cannot verify a room. The frontend requires a non-recurring event and the venue's virtual experience organizer setting. Its saved value was unverified. [Navigation rule](</Users/christianvaldez/Documents/Showpass/repos/showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/hooks/useEventNavigationRoutes.ts:80>)
3. Change only the title to QA Online Room Check Revised and save. Find the revised name under **All events → Draft** and reopen **Edit → Basic info** and **Tickets**.
   **Expected and observed** — The old URL showed a permission message after the slug changed. The revised URL opened the same event ID with online-only checked, CN Tower selected and the same ticket ID, name, inventory, price and visibility.
4. After the user refreshed the venue session, open **Settings → Live stream** on draft 651818. Select Vimeo (player.vimeo.com/video/ID), enter synthetic Video ID 90000651818, select only **Online Admission** and save. Reload.
   **Expected and observed** — Live stream was available. The initial provider was None. After saving, the provider, video ID and allowed ticket reopened as entered.
5. In **Basic info**, change only the title to **QA Online Room Check Verified**, save and reload. Reopen **Tickets** and reload **Live stream**.
   **Expected and observed** — Draft 651818 kept online-only checked, CN Tower in Toronto, America/Toronto, and Public ticket 1632658 Online Admission with inventory 12 and price $0.00. Vimeo, 90000651818 and Online Admission all persisted. [Basic info](https://beta.showpass.com/manage/events/qa-online-room-check-verified/basic-info/) · [Tickets](https://beta.showpass.com/manage/events/qa-online-room-check-verified/ticket-types/) · [Live stream](https://beta.showpass.com/manage/events/qa-online-room-check-verified/live-stream/)

## TC-02 Add a date

1. In **Create event → Several dates or showtimes**, create QA Mountain Schedule at Rapid Fire Theatre (QA reference). Set the series **Timezone** to America/Edmonton. Save December 28 and 29, 2026, each from 7 to 8 PM. Reload.
   **Expected and observed** — Draft 651819 showed both dates at 7–8 PM Mountain and the saved Edmonton zone.
2. Select **Add date** for December 30 at 7–8 PM and **Save changes**. Wait for saving to finish and reopen.
   **Expected and observed** — All three rows reopened at 7–8 PM Mountain. The original dates retained their times. The editor exposed the series ID and dates. Individual occurrence IDs were unavailable, so I matched rows by date.

## TC-03 Edit one end and check Preview

1. Change only December 29’s end to 8:30 PM. Save and reopen **Basic info**. Open **Preview → Buy Tickets → Select a Date**.
   **Expected and observed** — Both screens showed these exact times in Mountain time. The Eastern equivalents are calculated for comparison.

| December 2026 | Editor and Preview, Mountain | Venue equivalent, Eastern |
| --- | --- | --- |
| 28 | 7–8 PM | 9–10 PM |
| 29 | 7–8:30 PM | 9–10:30 PM |
| 30 | 7–8 PM | 9–10 PM |

[Series editor](https://beta.showpass.com/manage/events/qa-mountain-schedule/basic-info/) · [Buyer Preview](https://beta.showpass.com/preview/qa-mountain-schedule/)

## TC-04 Reject an invalid end and title together

1. In the same series editor, enter QA Mountain Schedule Validation and set the December 29 end to 6 PM on the same day as the 7 PM start. Select the enabled **Save changes** once.
   **Expected and observed** — Showpass rejected the save with “End time must be after start time.”
2. Reopen the series in a fresh Beta tab. The original editor retained the unsaved inputs during a reload attempt.
   **Expected and observed** — Draft 651819 reopened as QA Mountain Schedule, America/Edmonton, with all three rows matching TC-03. I reset the original tab's unsaved inputs to the verified values.

## Postconditions

Both drafts were retained as requested. The buyer check used draft Preview. Publication and purchase were outside scope. The synthetic Vimeo ID tested saved configuration only. Playback was outside scope.

## Results

| Check and step | Status | Bug | What happened |
| --- | --- | --- | --- |
| [TC-01 steps 1 and 3](#tc-01-online-event-rename) | Passed | — | Online setting, location and ticket survived rename. |
| [TC-01 steps 4–5](#tc-01-online-event-rename) | Passed | — | Room and allowed ticket survived the second rename. |
| [TC-02](#tc-02-add-a-date) | Passed | — | Third date persisted with both originals intact. |
| [TC-03](#tc-03-edit-one-end-and-check-preview) | Passed | — | Only the middle end moved. Preview agreed. |
| [TC-04](#tc-04-reject-an-invalid-end-and-title-together) | Passed | — | Invalid edit rejected without a partial save. |
