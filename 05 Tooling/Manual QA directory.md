# Manual QA directory

Use this offline when there is no local run. These are search hints from Beta, never reserved inventory or permission to edit. The records can expire or change. Match the venue, actor, date, permissions and actual configuration before use. When a record has expired, look for a current equivalent using the same route. Use the linked note for historical evidence only.

## Reusable records

| Venue | Record | Observed | Search terms | Where to look and what to verify | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1859-qa-cad | 651825 | 2026-12-19 | comedy template bulk package password GA 2x 13069 | Build → Events → All events → Templates → Comedy HAHA. Inspect GA 2x contents, protected types and local slot times. Generation can publish events and send notifications. | [Run](<../03 Test Cases/Events/Comedy HAHA bulk templates 13069 - Beta 2026-12-19.md>) |
| 1859-qa-cad | 651814 | 2026-12-19 | hockey seats assigned seating map widget inventory 8387 8309 | Hockey Seazon → Buy Tickets. Match a future occurrence, two price bands and free seats. Verify the occurrence ID again before reserving. | [Run](<../03 Test Cases/Assigned Seating/C3 Hockey Seazon - Beta 2026-12-19.md>) |
| 1859-qa-cad | 20505 | 2026-12-19 | hockey membership benefits season pass issue tickets | Build → Memberships → Hockey Seazon → Benefits. Check level, dated games, map and batch state. Keep issuance and sending out of inspection. | [Run](<../03 Test Cases/Memberships/Hockey Seazon 2026 Season Pass - Beta Draft.md>) |
| 1859-qa-cad | 651818 | 2026-12-19 | online event room live stream ticket setup | Build → Events → All events → QA Online Room Check Verified. Check online status, room and Online Admission after reopening. | [Run](<../03 Test Cases/Events/00 Create and shared checks/Online and recurring draft saves - Beta 2026-12-19.md>) |
| 1859-qa-cad | 651819 | 2026-12-19 | recurring event dates timezone series schedule | Build → Events → All events. Find the series by ID. Compare parent and child times in the event zone, including the end date. | [Run](<../03 Test Cases/Events/00 Create and shared checks/Online and recurring draft saves - Beta 2026-12-19.md>) |
| 1859-qa-cad | 651829 | 2026-12-19 | hold jobs expiry seller box office 13062 | Operations → Sell → Comedy HAHA. Historical expired hold only. Find a future date with enough free GA inventory for a new hold. | [Run](<../03 Test Cases/Holds/Hold jobs 13062 - Beta 2026-12-19.md>) |
| 1859-qa-cad | 1859 | 2026-12-19 | event list widget dashed options 8434 | Open the default event list and compare one option at a time. Check setup permissions separately from rendering. | [Run](<../03 Test Cases/Widget/Event list widget 8434 - Beta 2026-12-19.md>) |

## Lessons by feature

Use the matching handbook playbook and the short check below. These apply even with a new venue and no records. A record number in the table may refer to an event, membership or venue. Check the type before the ID.

| Search terms | Playbook | Check |
| --- | --- | --- |
| checkout basket cart payment order retry | 01 | Record count and total before acting. After a timeout, check the order and basket before retrying a payment. |
| fees taxes invoice refund | 02 | Record who pays each fee and compare the same quantities and currency across invoice and refund. |
| package bundle reseller inventory | 03 | Follow the parent through each redeemable component and confirm which organization owns its inventory. |
| seats seating map inventory seller box office touch responsive | 04 | Compare labeled seats after zoom, cart and checkout. Use an independent seller session for conflicts. A resized window cannot prove touch gestures. |
| membership benefits issue | 05 | Check the linked event date, level and issuance state before issuing or consuming a benefit. |
| recurring calendar dates timezone schedule online room | 11 | Reopen the parent and each occurrence after completion. Compare offsets, doors and end times in one zone. |
| workflow approval permissions sign login registration | 12 | Check the current organization, record status and reviewer separately. A saved signature, submitted request, approval and publication are four distinct states. |
| widget link attraction special event | 13 | Save the exact original URL. Reopen it after the change and check which dates are enabled. A matching filter label alone is insufficient. |
| hold expiry waitlist expired | 17 | Record a deadline with its offset. Verify the buyer message and released seller inventory separately. |
| template bulk jobs generation | 18 | Record each output ID. Reopen each result and check that a failed item prevents a misleading overall success. |
| form questions answers attendee | 19 | Compare an original basket line with a newly added line. Keep attendee identity and collection timing fixed. |
| integrations mailchimp marketing website email consent | 19 | Check which Organization, customer and destination the setting applies to. Verify the saved setting first, then check delivery or subscription separately. |
| discount promo coupon offer ticket credit redemption | 06 | Apply the offer to an eligible item and reopen the resulting order. Compare the discount and remaining uses with the starting balance. |
| money credit gift card balance redemption | 07 | Record the original card balance. Buy one eligible item and compare the order payment and remaining balance. |
| refund void exchange replacement | 08 | Start each action from a separate eligible order. Follow the selected ticket, money returned or credit issued, and inventory after completion. |
| affirm installment payment plan saved card | 09 | Identify who collects the payment. After confirmation, reopen the order and check the issued ticket before retrying. |
| product variant stock pickup merchandise | 10 | Buy a specific size or variant and check that its stock and pickup record match the order. |
| terminal pos kiosk reader | 14 | From Web Box Office, follow the terminal attempt to the original basket and final order. Hardware behavior needs the supported device. |
| delivery check-in admission scan transfer resale resell recipient | 15 | Follow the individual ticket from its original order to its current holder. Check admission on the exact ticket and keep the original order reference. |
| reporting reports export earnings payout settlement reconciliation | 16 | Follow one sale or adjustment into the correct report and settlement period. Record the order reference and Payout ID. |

For screens such as Talent, Branding, Websites and Customer Network, use the [[01 Repositories/Frontend - showpass-frontend#Product feature coverage inventory|web feature inventory]] to locate the owning note. For a whole-app pass, start with [[05 Tooling/Manual QA sessions#Plan a pass across the web app|the web app walkthrough]].

## Maintaining this directory

Add a row only after the route or setup has been verified and the supporting note is safe to share. Use the same columns, a short venue label, a stable record label, an ISO date and a relative Markdown link to the tracked report. Keep one row per venue and record. Retire outdated pointers while preserving the original evidence. For lessons use a two-digit playbook number. Run the offline check before delivery. Keep user details, access links, answers, signed files and secrets out of this directory.
