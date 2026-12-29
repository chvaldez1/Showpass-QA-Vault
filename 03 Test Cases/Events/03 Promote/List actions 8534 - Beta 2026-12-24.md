# List actions · [PR 8534](https://github.com/showpass/showpass-frontend/pull/8534) · Quick QA

**Passed on Showpass Beta, December 24, 2026.** In the Organizer Dashboard for **1859-qa-cad**, each discount action opened one editor. Package expansion and cancellation kept the list open. Both menus fit at phone width. Times below are UTC.

**Plan 1** — The Organizer Tester used **Promote → Discounts → Discount Codes** and **Promote → Packages**. Check one editor and one return per activation, verify the package contents and cancellation after refresh, then check both menus at phone width. Reuse QA records, stop before confirming deletion or saving existing records, and stop for unexpected access or venue changes. The Release Engineer completed the short review and the QA Lead approved Plan 1 before execution. Cloudflare stopped the authorized fresh headless session at sign-in. The user then explicitly approved the visible Codex Browser on Beta.

<a id="tc-01"></a>

**TC-01 · Discount activation · Passed**  
**Expected** — Each action on `STUDENT-CLUB-DISCOUNT` opens one matching editor. One Back returns to [Discount Codes](https://beta.showpass.com/manage/discounts/).  
**Actual** — At 1680 × 1000, each independent action showed one **Edit Discount** heading, one **Discount code** field containing `STUDENT-CLUB-DISCOUNT` and the [same discount ID 286045](https://beta.showpass.com/manage/discounts/edit/?id=286045&type=single). There were no dialogs or new tabs. One Back returned to the list with zero editor headings each time.

| Action | Editor seen | List after one Back |
| --- | --- | --- |
| Click the code in the row | 18:12:27 | 18:12:42 |
| Click the Edit pencil | 18:12:45 | 18:12:55 |
| Tab to the row, press Enter | 18:13:08 | 18:13:18 |
| Tab to the row, press Space | 18:13:23 | 18:13:33 |
| Tab to the pencil, press Enter | 18:13:39 | 18:13:50 |
| Tab to the pencil, press Space | 18:13:50 | 18:14:00 |

At 1440 × 900, the filter pane left the discount list in card view. The wider layout exposed the table. Tab showed a visible outline on the row and pencil.

<a id="tc-02"></a>

**TC-02 · Package expansion · Passed**  
**Expected** — Expand and collapse show and hide the included tickets on [Packages](https://beta.showpass.com/manage/packages/) without opening the editor.  
**Actual** — **GA 2x** for **Comedy HAHA**, January 29, 2027 at **2 PM EST**, showed one included ticket type, **GA**, quantity **2**. Collapse hid the details. The Packages heading and URL stayed unchanged at desktop width (18:15:02–08) and phone width (18:15:35–39).

<a id="tc-03"></a>

**TC-03 · Cancel package deletion · Passed**  
**Expected** — **More actions → Delete** opens one prompt on the list. **Cancel** closes it and the same package remains after refresh.  
**Actual** — One **Delete package** prompt opened on each layout. Cancel returned focus to **More actions** with zero dialogs, no editor and the same list URL. After desktop refresh (18:15:23), the 2 PM row still showed **Preset**, updated December 19 at 6:56 PM. After phone refresh (18:15:51–52), expanding the same 2 PM package again showed **GA × 2**.

<a id="tc-04"></a>

**TC-04 · Phone menus · Passed**  
**Expected** — Both card menus fit, open and close independently of Edit, and require no sideways scrolling.  
**Actual** — At 390 × 844, the page width stayed 390 px and horizontal scroll stayed at zero. On the discount card, **Actions** showed **Deactivate**, **Duplicate** and **Delete** within x 228–361 and y 502–670. Escape closed the menu (18:14:20–29). On the package card, **More actions** showed **Delete** within x 225–353 and y 299–349. The confirmation's **Cancel** button fit onscreen (18:15:40–50). **All fields** and **Fewer fields** toggled extra values on both cards in place.

**Finish** — No event creation, saves, publication or deletion. I collapsed the package and reset the viewport override. The visible Browser displayed the editor, menu, confirmation and package screenshots in the run conversation without providing local image paths. Phone coverage used a resized browser. I did not verify a physical device or the deployed Beta build.

**Source scope** — [PR 8534](https://github.com/showpass/showpass-frontend/pull/8534/files) merged `NO-TICKET/dashboard-direct-rows` into `develop` at `ca2fadd206`. The changed discount and package lists use the shared row action. The package menu opens a separate confirmation. The backend handles deletion separately in `apps/tickets/api/venue_based/viewsets/packages.py`. This check covers the requested Organizer actions only.
