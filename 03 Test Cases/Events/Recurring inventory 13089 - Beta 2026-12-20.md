# Recurring inventory · [#13089](https://bitbucket.org/showpass/web-app/pull-requests/13089)

**Partial pass** · December 20, 2026, 10:51–10:56 CST · Beta · 1859-qa-cad · Organizer Dashboard · deployed build unknown

Organizer Tester, plan 1. QA Lead approved reading existing series, comparing counts, and checking a controlled change only in disposable local SQL. No live changes or purchases. No confirmed count discrepancy. The current session did not provide restricted reseller proof.

<a id="tc-01"></a>
## TC-01 · Compare the recurring parent and each date

1. In Build → All events open the parent’s event options → Stats and info. Under Filters keep All occurrences. Expect the Events table to match the sum of individual redeemable tickets. Select each date and compare Redeemable tickets with the ticket type report.
2. [Chasing Winter Music Festival 650902](https://beta.showpass.com/manage/events/chasing-winter-music-festival/stats-info/) showed 16, 6, 6 and 6 for Dec 3–6, 2026, each with inventory 800. Dec 3 showed 8 Early Bird, 2 GA and 6 automatically generated Membership – Early Bird. The next three dates had 6 generated each. Total 34 of 3,200. Membership issuance was counted separately from packages.

<a id="tc-02"></a>
## TC-02 · Empty dates

1. [Comedy HAHA 651828](https://beta.showpass.com/manage/events/comedy-haha-26dec24-1797725145164/stats-info/) on Dec 24 showed 2 paid GA of 10 at 1 PM Eastern and 0 of 10 at 2 PM. Each selected occurrence matched. All occurrences still showed 2 and 0 after reload.
2. [Hockey Seazon 651813](https://beta.showpass.com/manage/events/hockey-seazon/stats-info/) showed 2, 0 and 0 for Dec 22–24 with 5,012 each. [Winter Classic 651211](https://beta.showpass.com/manage/events/winter-classic-hockey-series-qa/stats-info/) showed 0 for all three Jan 8–10 dates, 4,000 each. Unsold rows displayed numeric zero.

<a id="tc-03"></a>
## TC-03 · Cross-event packages

1. [Package event 645501](https://beta.showpass.com/manage/events/package-waterbomb-music-series-toronto/stats-info/) showed two paid Sidestage-3-Day-Package units. Tickets → [Edit package 6326](https://beta.showpass.com/manage/events/package-waterbomb-music-series-toronto/packages/6326/) showed three included Sidestage tickets, one per entry. Expect six sub-tickets plus the two separate standard admissions on the receiving series.
2. [Waterbomb Music Series 645497](https://beta.showpass.com/manage/events/waterbomb-music-series-toronto/stats-info/) showed 2 standard and 6 sub-tickets from other events. Each date matched its Sidestage issued count and the parent rows remained consistent after reload.

| August 2027 EDT | Standard | From other events | Redeemable | Inventory | Inventory minus issued |
| --- | ---: | ---: | ---: | ---: | ---: |
| 20 | 2 | 2 | 4 | 332 | 328 |
| 21 | 0 | 2 | 2 | 332 | 330 |
| 22 | 0 | 2 | 2 | 332 | 330 |
| Total | 2 | 6 | 8 | 996 | 988 |

The last column is arithmetic. The report does not independently establish sellable stock after reservations or holds. The separate package event summary showed 2 / 0 while the package line showed 2 / 200. Its event-level capacity setting was not established. This observation is outside the receiving series totals.

<a id="tc-04"></a>
## TC-04 · Restricted reseller

[Seller Stats](https://beta.showpass.com/manage/events/waterbomb-music-series-toronto/sellers/stats/) showed “No matching sellers.” An owner report cannot prove enforcement. Remaining proof requires the same series viewed under a restricted selling organization with known sales from both organizations. Expect the limited-stats banner, only its own sales, and unchanged date capacities.

<a id="tc-05"></a>
## TC-05 · Local query comparison

Compared the actual recurring SQL at web-app b6a16cee9f and its parent 2764ec311a in a disposable PostgreSQL instance with synthetic rows. The matching performance branch was separate from local develop. PR mapping and Beta deployment were not independently confirmed. The fixture initially failed to load because of uneven insert lengths. After correction all six result sets matched the prior query and expected counts.

| Stage | Owner redeemable / capacity used by date | Restricted seller redeemable / capacity used by date |
| --- | --- | --- |
| Same-date and cross-date parents, three package units | 7/6, empty, empty | 4/3, empty, empty |
| Cross-date children and an owner sale on date two | 8/7, 2/2, empty | 5/4, 1/1, empty |
| One more seller sale on date two | 8/7, 3/3, empty | 5/4, 2/2, empty |

Capacities stayed 20, 50 and 25. Empty dates returned null redeemable counts and zero capacity usage. The same-date package parent without all-item redemption was excluded from usage once. Raw query tests supplied the seller filter directly. They did not exercise Django permissions, deployed switches or a real reseller login. The temporary database was stopped and removed. No Beta writes, shared settings changes or user session changes. Browser evidence is recorded from the visible tables without screenshots. Child dates were identified by the displayed start and occurrence selector, not independently verified numeric child IDs.

## Results

| Check | Outcome |
| --- | --- |
| TC-01 recurring breakdown | Passed on Beta |
| TC-02 empty dates | Passed on Beta |
| TC-03 cross-event admission counts | Passed on Beta |
| TC-04 restricted session | Blocked on Beta |
| TC-05 controlled change and seller filter | Passed locally only |
