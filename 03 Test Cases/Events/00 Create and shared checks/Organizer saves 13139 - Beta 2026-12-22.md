# Organizer saves · Recurring draft · Beta · December 22, 2026

**Passed.** [QA Organizer Saves 13139 Revised](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-revised/basic-info/) retained both occurrences, all six ticket type IDs and the exact scheduled publication time after one save. Only the requested name and last end time changed in the fields checked. The temporary schedule was then cancelled and the draft retained.

**Quick QA** · [web-app PR 13139](https://bitbucket.org/showpass/web-app/pull-requests/13139) · Visible Codex browser · Beta Organizer Dashboard · **1859-qa-cad** · All times below are Toronto time (EST). Beta’s deployed revision was unverified.

**Organizer saves · Plan 1** — Release Engineer short review complete. Independent QA Lead approved before the run. Use an isolated unsold recurring draft, record its dates, tickets and publication setting, rename it and extend the final occurrence one hour in one save. Wait for completion and reopen the same ID. Retain the draft and stop before publishing or selling. The user approved setting and cancelling the temporary schedule.

**Setup** — Both existing QA series checked lacked tickets. In **Build → Events → Create event → Several dates or showtimes**, I created **QA Organizer Saves 13139** at CN Tower, Toronto, with the dates below. I saved two free ticket types under **Tickets** and reopened them. In **Publish event → Schedule publishing**, I set January 20, 2027 at noon. No existing series was edited.

<a id="tc-01"></a>
### TC-01 · Rename and extend the last end time · Passed

1. In **Build → Events → All events → Draft**, search for **13139** and select **Edit** on series **652062**. In **Basic info**, append **Revised** to the Event Name and change only January 28’s end from 8:30 PM to 9:30 PM. Select **Save changes** once.
   **Expected** — Both edits complete together. **Actual** — At 10:51:04 AM the button changed to **Saving changes**. By 10:51:13 AM the Dashboard reported “Event updated successfully” and opened the revised URL.
2. Reopen the series through **All events → Draft**, expand **2 events** and inspect **Basic info** for each record.
   **Expected** — Two dates remain. The series ends with the last occurrence and the first date does not move. **Actual** — At 10:51–10:52 AM the reloaded parent and both dated editors showed the revised name, Draft and America/Toronto. The URLs changed, so I matched the records by Event ID.

| Record | Before, January 2027 | Reopened, January 2027 |
| --- | --- | --- |
| Series 652062 | Jan 27, 7 PM – Jan 28, 8:30 PM | Jan 27, 7 PM – Jan 28, 9:30 PM |
| [Jan 27 · 652063](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-27-01-27-19-8084/basic-info/) | 7–8 PM | 7–8 PM |
| [Jan 28 · 652064](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-27-01-28-19-8478/basic-info/) | 7–8:30 PM | 7–9:30 PM |

<a id="tc-02"></a>
### TC-02 · Ticket types on the series and each date · Passed

**Expected** — The name, inventory per event, price, visibility and ID of each type stay unchanged. **Actual** — At 10:51:37–10:52:16 AM, **Tickets → Edit ticket type** showed the same IDs as before. Both types were still Public and $0.00. QA General had 12 per date and QA Balcony had 7.

| Tickets page | QA General ID before and after | QA Balcony ID before and after |
| --- | --- | --- |
| [Series 652062](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-revised/ticket-types/) | 1633097 | 1633098 |
| [Jan 27 · 652063](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-27-01-27-19-8084/ticket-types/) | 1633099 | 1633100 |
| [Jan 28 · 652064](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-27-01-28-19-8478/ticket-types/) | 1633101 | 1633102 |

<a id="tc-03"></a>
### TC-03 · Scheduled publication · Passed

**Expected** — The draft keeps its exact future publication time. **Actual** — At 10:49:16 AM before the edit and 10:52:28 AM after it, reloading the series **Publish event** page showed **Schedule publishing** selected, **January 20, 2027**, **12:00 PM EST**, **Change schedule** and **Cancel scheduled publishing**. The post-save screen was captured in the browser transcript. Actual publication was outside scope.

<a id="tc-04"></a>
### TC-04 · Clear the temporary schedule · Passed

**Expected** — No scheduled publication remains. **Actual** — I selected **Cancel scheduled publishing** once. At 10:52:56 AM the reloaded [Publish event](https://beta.showpass.com/manage/events/qa-organizer-saves-13139-revised/publish/) page showed “Not available to customers until the event is published.” Schedule publishing was unselected and both schedule management buttons were gone. At 10:53:05 AM **Basic info** still showed Draft 652062 and the revised range.

**Finish** — The unscheduled draft, its two dates, tickets and CN Tower selection remain in Beta. No publication or purchase occurred. No confirmed bug.

**Why these checks** — [PR 13139’s recurring tests](https://bitbucket.org/showpass/web-app/src/bd4d5262ddb82bd4d7eb0e7de102d294773f8459/apps/tickets/tests/api/venue/events/test_api_venue_based_events.py#lines-4330:4387) extend the last end by one hour and compare the parent and publication time. This browser check kept the time zone fixed. The [[02 Feature QA/Domain/Tickets and Inventory|occurrence ownership rule]] and [[00 Start Here/Showpass QA Handbook/Playbooks/11 Event Sales Calendars and Availability|recurring event playbook]] prompted separate checks of the two dated ticket lists.
