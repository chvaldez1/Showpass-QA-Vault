# Comedy HAHA lineup checks

On December 19, 2026, the Beta Organizer Dashboard for 1859-qa-cad showed matching lineups on the template and existing generated series. [#13044](https://bitbucket.org/showpass/web-app/pull-requests/13044) remains partially verified. No records changed.

## TC-01 · Compare saved lineups

1. From Manage Events → Templates, open [Comedy HAHA](https://beta.showpass.com/manage/events/comedy-haha/basic-info/). Under Comedians, record each role. Ray Lau was headliner and Will Burkart was supporting.
2. From Upcoming, open the [December 24 series](https://beta.showpass.com/manage/events/comedy-haha-26dec24-1797725145164/basic-info/). Both names and roles matched the template. The existing series has two time slots on one calendar date.

## TC-02 · Override one slot

1. Expand **2 events** and open Edit for [1 PM](https://beta.showpass.com/manage/events/comedy-haha-26-12-20-13-9022-26dec24-1797725145722/basic-info/) and [2 PM](https://beta.showpass.com/manage/events/comedy-haha-26-12-20-14-1318-26dec24-1797725145735/basic-info/) Eastern. The check needs an editable lineup for one slot. Neither child editor exposed comedian fields. Both were Public.
2. Check Generate Events on the template for a draft option. The dialog warned that generated events are active by default and generation cannot be undone. Cancelled without generating. The Draft tab showed no events.

## TC-03 · Verify independence

Once a template has one explicit override and one inherited slot, generate two dates in an isolated fixture. Edit one date and reopen both dates and the template. Only the edited date should change. This comparison was not executed.

| Check | Result |
| --- | --- |
| TC-01 Existing series matches template | Passed |
| TC-02 Slot override in Dashboard | Blocked |
| TC-03 Generate two dates and verify independent edits | Not run |
