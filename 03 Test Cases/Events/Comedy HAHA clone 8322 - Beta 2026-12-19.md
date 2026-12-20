# Comedy HAHA clone · [#8322](https://github.com/showpass/showpass-frontend/pull/8322)

Passed in the Beta Organizer Dashboard for 1859-qa-cad on December 19, 2026. The edited clone remains in Draft. The original stayed active with its original lineup.

## TC-01 · Copy the lineup

1. In Manage Events → Recently viewed, open the December 24 [Comedy HAHA series, 651828](https://beta.showpass.com/manage/events/comedy-haha-26dec24-1797725145164/basic-info/). Basic info showed Ray Lau and Jo Koy as headliners, Will Burkart and Joe Rogan as support.
2. From the series options choose Clone, enter Comedy HAHA QA 8322 and select Clone event. Expected a separate draft with each performer listed once in the same role. [Draft 651831](https://beta.showpass.com/manage/events/comedy-haha-qa-8322/basic-info/) matched all four assignments.

## TC-02 · Prevent duplicate roles

Search for Ray Lau under Supporting Comedian(s) on the draft. Expected the existing headliner to be unavailable. The result showed a blocked cursor and clicking it left him listed only as headliner.

## TC-03 · Edit only the clone

Replace Joe Rogan with Kevin Hart under Supporting Comedian(s). Select Save changes and wait for Event updated successfully. Expect only the draft to change. Reloaded the draft, reopened the source, then reopened the draft again. The saved lineups matched the expected values below.

| Record | Headliners | Supporting comedians |
| --- | --- | --- |
| Original 651828 | Ray Lau, Jo Koy | Will Burkart, Joe Rogan |
| Draft 651831 | Ray Lau, Jo Koy | Will Burkart, Kevin Hart |

## Results

| Check | Result |
| --- | --- |
| TC-01 Copy all four roles once | Passed |
| TC-02 Block a duplicate across roles | Passed |
| TC-03 Persist the edit only on the clone | Passed |
