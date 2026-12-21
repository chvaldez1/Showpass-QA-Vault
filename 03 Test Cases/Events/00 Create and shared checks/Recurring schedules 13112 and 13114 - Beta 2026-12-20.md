# Recurring events · Beta · 2026-12-20

Quick QA for [#13112](https://bitbucket.org/showpass/web-app/pull-requests/13112) and [#13114](https://bitbucket.org/showpass/web-app/pull-requests/13114). Organizer Dashboard on 1859-qa-cad in the visible in-app browser. Sunday source targets WebApp `044b40f5` and Next.js `2717a7ff`. Live revisions unverified.

Open **Build → Events → All events → Draft** and expand **2 events** under [QA Sunday Schedule 13114 Renamed](https://beta.showpass.com/manage/events/qa-sunday-schedule-13114-renamed/basic-info/). Series 651903 and both dates were created and retained in Draft. Nothing published.

<a id="tc-01"></a>
### 1. Save two dates and add doors times in Basic info · Passed

**Expected** Reopen with distinct schedules and the full range

**Actual** Jan 5, 2027 [651904](https://beta.showpass.com/manage/events/qa-sunday-schedule-13114-27-01-05-19-8869/basic-info/) doors 6:30 PM, 7–9 PM. Jan 6 [651905](https://beta.showpass.com/manage/events/qa-sunday-schedule-13114-27-01-06-20-1125/basic-info/) doors 7:15 PM, 8–10:15 PM. Header Jan 5 at 7 PM through Jan 6 at 10:15 PM EST.

<a id="tc-02"></a>
### 2. Submit both starts at Jan 6, 8 PM once with ends at 10 and 10:15 PM · Passed

**Expected** Reject and preserve both records

**Actual** “Child Events: Duplicate dates are not allowed.” The editor retained unsaved inputs. Back → Discard and reopening showed the original schedules including doors.

<a id="tc-03"></a>
### 3. Edit the Jan 5 description · Blocked

**Expected** Preserve a unique description after rename

**Actual** Basic info omitted Event description. Advanced offered Subtitle only. No override entered.

<a id="tc-04"></a>
### 4. Append Renamed to the series name · Passed

**Expected** Keep the same two dates and range

**Actual** “Event updated successfully” followed by two grouped dates. Reopened both IDs and parent. All six times, range and shared parent description “Shared Sunday schedule details.” remained intact.

The Next.js child form excludes Description in `useEventBasicInfoFormFields.tsx`. Backend logic checked locally with mocked records cannot establish Beta persistence. The remaining check needs a draft with a distinct child description or an authorized API test. QA Lead reviewed the results. One duplicate submission tested the two conflicting rows.
