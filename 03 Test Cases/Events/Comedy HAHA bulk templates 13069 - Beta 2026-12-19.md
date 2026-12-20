# Comedy HAHA · Bulk generation · #13069

On December 19, 2026, the Organizer Dashboard for Beta venue 1859-qa-cad showed both requested dates and all four slots. The user generated the events. This check read saved records without retrying the jobs. The batch boundaries and notification delivery are unknown.

## TC-01 · Local dates

From Manage Events → Upcoming, filter by Comedy HAHA. Expand both dates and reopen Basic info for each parent and slot. Expect one parent per requested date with both template times in America/Toronto. All six editors confirmed the timezone. Both dates had the same two local time ranges.

| Date in 2026 | Parent | 1–2 PM EST | 2–3 PM EST |
| --- | --- | --- | --- |
| Dec 29 | [651851](https://beta.showpass.com/manage/events/comedy-haha-26dec29-1797727720956/basic-info/) | 651852 | 651853 |
| Dec 30 | [651835](https://beta.showpass.com/manage/events/comedy-haha-26dec30-1797727520560/basic-info/) | 651836 | 651837 |

## TC-02 · Password

In Advanced options → Password protection, compare each parent to template 651825. Both values matched. Both edit dialogs showed Active, Exact match, no end date and GA alone. No password values are recorded here.

Both generated parents showed “Events using password: 0” even though the password was listed. The template showed 3. The local Event.add_parent_passwords method resets password_use_count to zero and the Dashboard displays that field. The individual slot editors did not expose this section. Buyer enforcement was not tested.

## TC-03 · Package contents

Compare Tickets with [template 651825](https://beta.showpass.com/manage/events/comedy-haha/ticket-types/). Both parents and all four slots had GA at $19 with inventory 100 and GA 2x at $36 with inventory 50. In Promote → Packages, search for GA 2x and expand the six matching rows for Dec 29 and 30. Each preset included two GA tickets at the same local date and time. Slot package IDs were 6617 and 6618 on Dec 29 and 6611 and 6612 on Dec 30. Source package ID was 6609.

## TC-04 · Failed date

An isolated local notification check with mocked delivery suppressed both notifications for a missing or zero event ID. Two valid IDs produced one call per destination. This did not exercise a live worker failure or the status shown to an organizer.

## Results

| Check | Outcome |
| --- | --- |
| TC-01 Saved Toronto dates and slots | Passed |
| TC-02 Parent password value and GA scope | Passed with count discrepancy |
| TC-03 GA 2x contents | Passed |
| TC-04 Live partial failure | Not run |
