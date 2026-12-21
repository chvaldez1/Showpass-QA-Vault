# Attraction assignments · 2026-12-20

[PR #13091](https://bitbucket.org/showpass/web-app/pull-requests/13091) · Passed the requested Beta checks. The conflict message still exposes raw validation details.

## Beta setup · Organization for Workflow Approvals (Child)

1. Created [QA Preview 13091](https://beta.showpass.com/manage/events/qa-preview-13091/edit-attraction/) (651906) and [QA Preview Dates 13091](https://beta.showpass.com/manage/events/qa-preview-dates-13091/basic-info/) (651907) as drafts. Draft list confirmed separate January 5 and 6, 2027 dates, both 1–3 PM MT.
2. Parent selector found the draft series. Select applicable timeslots initially returned no results. Single selector found both dates. Saved Preview calendar with both individual dates, reopened and verified VIP Preview enabled only on January 5.
3. The user signed [Request publish](https://beta.showpass.com/manage/events/qa-preview-13091/request-publish/). Submitted once with permission and confirmed Pending Review. Attraction 651906 remains in Draft.
4. Verified QA Admission on Jan 5 (651908, ticket 1632929) and Jan 6 (651909, ticket 1632930), 10 free tickets each. The user signed the series request. With separate authorization, submitted and approved [submission 348](https://beta.showpass.com/manage/operations/workflows/82/submissions/348/) in the parent organization. Verified 1 of 1 approvals, returned to the child venue and published [series 651907](https://beta.showpass.com/qa-preview-dates-13091/) from the new Dashboard. Verified the public page. The approval menu’s Go to event opened the classic editor. No changes were made there.

## Beta results · Visible Organizer Dashboard

<a id="tc-04"></a>
1. **Passed — unchanged save.** Expected the signature to remain. Reopened after saving Preview calendar unchanged before and after submission. Signature saved before submission and signature image still visible under Pending Review afterward. All 17 form controls matched and QA-Preview-13091.txt remained attached.

<a id="tc-05"></a>
2. **Passed — conflicting move.** Expected neither date to change. Assigned Conflict Preview to Jan 6 (651909) on [QA Conflict 13091](https://beta.showpass.com/manage/events/qa-conflict-13091/edit-attraction/) (651910). Tried moving VIP Preview there from Jan 5 in 651906. Save failed. Reopened both calendars and found each original assignment intact. Pending Review and answers persisted. Disabled Conflict Preview, saved and verified the release. Confirmed the signature was still visible before the valid move.

### BUG-01 — Attraction conflict shows a raw validation error

**Draft only — no Jira issue has been created.**

**Title** fix (Attractions) | Show the conflicting date without backend error details

**GIVEN** Two draft Attractions in the same child organization each own a special event on a different date.

**WHEN** In Edit attraction, disable the first date’s special event, enable it on the date owned by the second Attraction and select Save.

**THEN** The organizer sees “Failed to update sections” and `{'non_field_errors': [ErrorDetail(string='A special event from other attraction events cannot be used (QA Preview Dates 13091 [651909])', code='invalid')]}`. The message should identify the date and explain that another Attraction already uses it. Both assignments stayed intact.

<a id="tc-06"></a>
3. **Passed — valid move and reset.** Expected only Jan 6 to have VIP Preview, written answers kept and a fresh signature required. After saving and reopening, Jan 5 was off and Jan 6 was on. Pending Submission showed an empty signature pad. All 16 first-page controls and the final text answer matched the submitted values. December 20 and the attachment were still displayed. Left 651906 in Pending Submission and 651910 without a special event.

<a id="tc-07"></a>
4. **Passed — recurring special-event link.** Expected the same [VIP Preview widget link](https://beta.showpass.com/widget/calendar/attraction/qa-preview-13091/?calendar_open_state=calendar&calendar_special_event=vip-preview) to follow the selected timeslot. The regular Buyer Preview page did not preselect the URL filter. The widget did. After publication, the widget enabled Jan 6 only. In Edit attraction → Preview calendar, replaced both individual entries with the recurring parent. Selected Jan 5 and verified the unchanged link enabled only Jan 5. Changed only the selected timeslot to Jan 6, saved and reopened. The identical URL preselected VIP Preview, enabled Jan 6 and disabled Jan 5. The saved answers and attachment remained visible. No checkout. The Dashboard did not show a review round number.

## Follow-up · Approval of Attraction 651906

The recurring parent with VIP Preview on January 6 failed twice at Submit for Review with “Attraction Event Config: Value must be valid JSON.” The buyer widget worked. The cause remains unconfirmed.

Restored both individual dates, reopened and verified VIP Preview on January 6 only. The same saved signature survived. Submission succeeded. With authorization, approved [request 347](https://beta.showpass.com/manage/operations/workflows/82/submissions/347/) in the parent venue. The child venue's [Request publish page](https://beta.showpass.com/manage/events/qa-preview-13091/request-publish/) showed **Approved** and **Draft** together. **Go to event** was visible beside **Review feedback**. The Attraction was not published.

## Local checks only

Organizer Tester and independent QA Lead review. Backend merge `2826829272` against `fa9b6f68af`, included in `044b40f5`. Frontend `2717a7ffdf` passed 88 tests in six suites covering event selection, sections and special event editing.

<a id="tc-01"></a>
## 1. Save without changes

**Expected** The existing preview and signed review remain intact.

**Actual** The echoed editor details normalized to the original configuration. Replacing the same assignment left the markers unchanged. With the unchanged flag, the workflow kept round 4, signature and text answer.

<a id="tc-02"></a>
## 2. Move the preview

**Expected** The link follows the new date. One new review round keeps written answers and drops the old signature.

**Actual** The service cleared date 2 and returned only date 3 for parent 1 with the same `original-preview` key. With the change flag, the workflow advanced from round 4 to 5 once, pending submission. It retained “Completed answer” and removed the signature.

<a id="tc-03"></a>
## 3. Another attraction claims the destination after validation

**Expected** Reject replacement without clearing the first date or overwriting the second.

**Actual** The ownership exception occurred and both stored markers matched their values immediately before replacement.

## Limits

Isolated Django service checks used a temporary in-memory SQLite Event model with JSON owner extraction cast to text. Workflow checks used mocked review records, supplied change flags and a Django atomic wrapper. No local PostGIS instance was available. Beta tested an existing claim. A claim introduced during a save and PostgreSQL locking remain unverified on Beta.
