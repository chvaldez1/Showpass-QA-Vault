---
title: Comic Con - Beta Listing Refresh
date: 2026-12-17
tags:
  - qa/browser-testing
  - events
---

# Comic Con Beta listing refresh

The Organizer Builder saved and reopened the subtitle and formatted description for **Comic Con**, Event **648639**, on December 17, 2026. The listing now introduces the Toronto convention to comic readers, cosplayers and collectors and gives them the event hours and address. The existing banner and square image both say **FAN EXPO Cleveland**, which conflicts with the Toronto address. Replacing them requires approved artwork. [Basic info](https://beta.showpass.com/manage/events/comic-con/basic-info/)

## Confirmed bugs

No product bug was confirmed. The Cleveland artwork was already saved when the editor opened.

## Test index

- [TC-01 Save and reopen the listing copy](#tc-01-save-and-reopen-the-listing-copy)

## Setup and scope

- **Environment and role** Showpass Beta, web Organizer Dashboard in the visible Codex browser, under **Organization For System Gateway Payment Intent**. The deployed build was unknown. The existing [[09 Appium/iPhone Ticket Purchases]] fixture note ties the `comic-con` slug to Venue **1547**.
- **Baseline** Event **648639** displayed **Live**, with **Active** status and **Public** visibility. The subtitle and event description were blank. The event runs **Friday, December 18, 2026, 10 a.m.–4 p.m. Eastern** at **155 Wellington St W, Toronto, Ontario**. Both image fields were populated.
- **Review** The independent QA Lead approved CC1 for read-only inspection and CC2 for the exact subtitle and description on Event **648639**. The existing public Beta listing can show the updated copy after the save. The scope covered two reversible text fields and fresh Editor readback. [[03 Test Cases/Events/02 Manage/01 Basic info#SPT-5077: Dashboard - Basic Info - Save an existing event's details|Basic info persistence case]]

## TC-01 Save and reopen the listing copy

**Start here.** In Showpass Beta, sign in as an Organizer with access to Event **648639**, then open its [Basic info](https://beta.showpass.com/manage/events/comic-con/basic-info/). Confirm the header shows **Comic Con**, **648639** and **Live**.

1. Under **Event details**, select **Advanced**, enter the subtitle below, then select **Done**. Enter the description below with **Plan your visit** as a Heading 2, the two visit details as bullets, and their labels in bold. Select **Save changes**.

   **Expected.** Showpass confirms the save for Event **648639**.

   **Actual — Passed.** Showpass displayed **Event updated successfully**.

2. Reload **Basic info** and reopen **Advanced**. Compare the subtitle and description to the saved copy below. Check **Live** in the header and inspect **Event status**, **Visibility**, schedule, location and both image previews.

   **Expected.** Both text fields and their formatting persist. The same event link, dates, times, location, status, visibility and artwork are present.

   **Actual — Passed.** The complete subtitle and formatted description persisted after reload. Event **648639** still displayed **Live**, **Active**, **Public**, the Toronto location and time zone, and the scheduled 10 a.m.–4 p.m. Eastern hours. Both image sources matched their pre-save values. The browser activity shows the saved event header, description and artwork.

### Saved copy

**Subtitle**

A Toronto fan gathering for comics, cosplay and pop culture

**Event description**

Spend a day in downtown Toronto with fellow comic readers, cosplayers, collectors and pop culture fans. Whether you’re deep into indie comics, putting together your first cosplay or bringing a friend along, come share the stories and characters you love.

**Plan your visit**

- **When** — Friday, December 18, 2026, 10 a.m.–4 p.m. Eastern
- **Where** — 155 Wellington St W, Toronto, Ontario

## Continuation handoff

> Comic Con, Event **648639** under Venue **1547**, has a saved subtitle and formatted description in Showpass Beta, verified December 17, 2026. The event is Live and Public. The two existing artwork files are branded FAN EXPO Cleveland. No cleanup is pending. Public rendering and checkout are **Not run**. For a separately authorized read-only check, open the public Beta listing as a Guest and confirm the new description shows **Plan your visit**, Friday’s 10 a.m.–4 p.m. Eastern hours, and the Toronto address without visible markup. Stop before selecting tickets. Approved Toronto artwork is needed for a separate image update. [Basic info](https://beta.showpass.com/manage/events/comic-con/basic-info/) · [Public listing](https://beta.showpass.com/comic-con/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save and reopen the listing copy](#tc-01-save-and-reopen-the-listing-copy) | Passed | Showpass success message and exact copy read back after reloading Event 648639. |
| Public page rendering and checkout | Not run | Verification ended in the saved **Basic info** editor. |
