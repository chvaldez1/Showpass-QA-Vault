---
title: Hockey Seazon 2026 Season Pass - Beta Draft
date: 2026-12-19
tags: [qa/browser-testing, memberships]
---

# Hockey Seazon 2026 Season Pass

The Organizer Builder created a hidden Draft membership in Showpass Beta, Organization `1859-qa-cad`. The organizer later published it as **Hockey Seazon**. Its December 2026 Issue Tickets benefit uses the Giants Stadium rink map and has one unscheduled Draft batch linking all three dated games. The level revision below reflects the organizer's request for three tiers at three times the single-game prices. The organizer owns seat permissions and sending. [Membership 20505](https://beta.showpass.com/manage/memberships/20505/) · [Membership Benefits](https://beta.showpass.com/manage/memberships/20505/benefits/)

The independent QA Lead approved the read-only preflight, the Draft setup and the linkage. Backend and Frontend Masters reviewed the batch and seat dependencies before the linkage. The user authorized the visible Beta browser, which was the only route used to save the fixture.

## TC-01 Reopen the pass and season

1. Open **Edit Membership**, **Membership Levels**, and **Manage Seasons → Upcoming Seasons → December 2026**.

   **Expected.** The Seasonal membership and its one level remain in the Draft listing with zero Members. The saved season covers the current schedule.

   **Actual — Passed.** Membership **20505** reopened as Seasonal and Hidden, with the Passes label and Revenue realization off. The Draft list showed one level and zero Members. **Three-Game Season Pass 9957** showed CAD $75 base and inventory four. Its editor showed purchase limit one. The season runs December 21–25, 2026, with an on-sale window of December 20–22 and a December 26 renewal deadline. The reminder is set to **Don't send**. [Level](https://beta.showpass.com/manage/memberships/20505/levels/9957/) · [Seasons](https://beta.showpass.com/manage/memberships/20505/seasons/)

## TC-02 Reopen the seasonal benefit and draft batch

1. In **Membership Benefits → December 2026**, reopen **Issue Tickets** and its **Reserved seating benefit**.

   **Expected.** The sole level has four adjacent seats on the Giants Stadium map. The same seats are free of public ticket-type assignments in the three dated game editors before the setup.

   **Actual — Passed for configuration.** With **Show sold seats** on, the four candidates were selectable and showed no existing public ticket-type assignment on each date. The membership assignment saved and reopened as **Section F, Row 3, seats 11–14**, with **4 / 4 assigned** to Three-Game Season Pass. Each live game's public rows retained the same on-map and inventory counts after linkage: End Zone 161/120, Centre Ice 741/80, Warm-Up Access 96/30, and End Zone Group of Four 161/40. The map and seat-label captures are in the run conversation. [Game 1 Seating](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-06-20-1071/seating/) · [Game 2 Seating](https://beta.showpass.com/manage/events/saturday-night-faceoff-qa-27-03-13-20-4966/seating/) · [Game 3 Seating](https://beta.showpass.com/manage/events/hockey-seazon-26-12-24-20-3182/seating/)

2. Open **Ticket Manager → Drafts → Show batch details**.

   **Expected.** The unscheduled ticket batch shows one game on each relevant date. The membership covers the admission cost.

   **Actual — Passed for configuration.** After reload, **Hockey Seazon | December 22–24, 2026** showed **1 Draft** and **Ticket** delivery. The details showed **Hockey Seazon 1 (651814)** on December 22, **Hockey Seazon 2 (651815)** on December 23 and **Hockey Seazon 3 (651816)** on December 24, all at 7 p.m. EST. The save used the payment option for tickets covered by the membership and **Save as draft**. No tickets were sent. A linked batch pins the dated events to their current map until unlinked. [Draft batch entry](https://beta.showpass.com/manage/memberships/20505/benefits/)

The public Event description still mentions March dates in Calgary. The public date picker and the Dashboard show the December 22–24 games in Toronto. The Event copy was outside this edit. [Public event](https://beta.showpass.com/hockey-seazon/)

## TC-03 Verify the revised three-level membership

1. In **Membership Levels**, reopen the three saved editors.

   **Expected.** Prices equal three times the corresponding single-game base prices. The existing Level record keeps its seat assignments. The two new levels start Hidden while the organizer assigns seats.

   **Actual — Passed for configuration.** The prior **Three-Game Season Pass** record reopened as Public **Centre Ice 9957**, CAD $135. **End Zone 9958** reopened as Hidden at CAD $87, and **Warm-Up Access 9959** reopened as Hidden at CAD $174. Each level has inventory four and purchase limit one. No seating control was used in this revision. The independent QA Lead approved Plan M5 after the organizer's published status, Dec 19–22 on-sale window, zero Members, draft batch and editable level price were verified. [Membership Levels](https://beta.showpass.com/manage/memberships/20505/levels/)

2. Reopen **Edit Membership**, **Members**, and **Membership Benefits → December 2026**.

   **Expected.** The membership remains public, and the batch remains a draft.

   **Actual — Passed.** **Hockey Seazon** reopened as Public, **Members** showed zero, and the December benefit still displayed **1 Draft** for the same batch. [Membership Benefits](https://beta.showpass.com/manage/memberships/20505/benefits/)

## Continuation handoff

> On December 19, 2026, Showpass Beta `1859-qa-cad` showed published Membership **20505**, zero Members and the **December 2026** Issue Tickets benefit. The current levels are Centre Ice **9957** at CAD $135, End Zone **9958** at CAD $87 and Warm-Up Access **9959** at CAD $174. The last verified permission setup placed Section F, Row 3, seats 11–14 on Level **9957**. The organizer handles any seat permission changes and sending. Open **Membership Benefits → December 2026 → Open ticket manager → Drafts → Show batch details** to review the December 22–24 games **651814–651816** in the saved Draft. Purchase, ticket issuance and admission were not run. [Membership Levels](https://beta.showpass.com/manage/memberships/20505/levels/) · [Membership Benefits](https://beta.showpass.com/manage/memberships/20505/benefits/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Pass and season](#tc-01-reopen-the-pass-and-season) | Passed | Hidden Draft, one level, zero Members and saved season dates |
| [TC-02 Seasonal benefit and batch](#tc-02-reopen-the-seasonal-benefit-and-draft-batch) | Passed for configuration | Four saved membership seats, exact three game IDs in Draft and public seat counts matched baseline |
| [TC-03 Revised membership levels](#tc-03-verify-the-revised-three-level-membership) | Passed for configuration | Three reopened levels and prices, same Centre Ice level ID, public group with zero Members and one draft batch |
| Purchase, issuance and admission | Not run | Setup stopped at the saved Draft |
