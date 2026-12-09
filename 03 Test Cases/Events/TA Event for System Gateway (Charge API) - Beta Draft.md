---
title: TA Event for System Gateway (Charge API) - Beta Draft
date: 2026-12-05
tags:
  - qa/browser-testing
  - events
  - charge-api
---

# TA Event for System Gateway (Charge API)

The Organizer Tester created and verified **Beta Draft 651373** in **Organization For System Gateway Charge API**. It repeats the setup from system-gateway Payment Intent Event **651367** with the exact requested title. Both supplied images, the Toronto address, the overnight Edmonton schedule, three ticket tiers and required checkout terms persisted. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-system-gateway-charge-api/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-system-gateway-charge-api/) · [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft|Gateway replica recipe]]

## Confirmed bugs

No confirmed saved-setup failures. The banner initially reported **Unable to upload cropped image**. Selecting **Finish Cropping** again attached it. The saved banner loaded in Preview and the square loaded in Basic info.

## Test index

- [TC-01 Save and reopen the listing](#tc-01-save-and-reopen-the-listing)
- [TC-02 Verify all three ticket types](#tc-02-verify-all-three-ticket-types)
- [TC-03 Verify terms and Preview](#tc-03-verify-terms-and-preview)

## Setup and scope

The Organizer Tester used the Codex in-app browser in Showpass Beta on **December 5, 2026**. The Release Engineer and independent QA Lead approved **System Gateway Charge API replica / Plan 1**. The existing **Payment Intent Event 651367** supplied the replica configuration. The older live event with the same name, **628071**, supplied the saved Toronto location **10056** for reuse. This run created one new Draft, **651373**. [Payment Intent source](https://beta.showpass.com/ta-event-for-system-gateway-payment-intent-2/) · [Older live Charge API listing](https://beta.showpass.com/ta-event-for-system-gateway-charge-api-2/)

## TC-01 Save and reopen the listing

**Start here.** In Beta, verify **Organization For System Gateway Charge API** in the Organization avatar, then open **Build → All events → Draft**.

1. Check for an existing matching Draft. Open **Create event → One event**, enter **TA Event for System Gateway (Charge API)**, and use **155 Wellington Street West – 155 Wellington St W – Toronto, Ontario**, location **10056**. Set **America/Edmonton**, with doors at **8:00 PM** and start at **9:00 PM** on **April 10, 2032**, ending **April 11 at 2:00 AM**. Select **Music**, paste the Payment Intent source description as plain text, and select **Create event**.

   **Expected.** One Draft saves with the Toronto address and the separate Edmonton schedule.

   **Actual — Passed.** The Draft list contained no matching event before creation. The new Draft reopened with ID **651373**, the location reused from Event **628071**, and all three operating times. The plain-text description preserves the source wording and omits its formatting, hyperlinks, and inline images.

2. In **Basic info**, use **Upload → Choose File → Finish Cropping** to attach the two supplied files. Under **Advanced event date & time settings**, enable **Display time as “To Be Determined”**. Enter `Event date announcement soon` in **Date and time TBD message** and `Event time announcement soon` in **Time TBD message**. Set headliner **The Red Clay Strays**, verify genres **country** and **country rock**, and clear generated tags. Save and reopen.

   | Field | Supplied file under `~/Downloads` | Saved file |
   | --- | --- | --- |
   | Banner Image | `glen-pearson-xMBpfTZ9OAs-unsplash.jpg` | `b3a59ed6-f69.jpg` |
   | Square Image | `86b279ac-832.png` | `fcffef09-a89.png` |

   **Expected.** Both images, the title, category, artist, genres, and time display settings persist.

   **Actual — Passed.** Basic info reopened with the expected settings, a loaded square image, and the saved banner reference. The banner rendered in Preview.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/basic-info.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/basic-info.jpg" alt="Draft 651373 showing its saved square image and overnight schedule" width="600" style="max-width: 100%; height: auto;"></a>

## TC-02 Verify all three ticket types

**Start here.** Open **Tickets** on Draft **651373**.

1. Use **Add ticket type** and save the rows below. Edit each ticket to set **Box Office purchase limit** to **8** and verify **Maximum purchase limit** is **8**. In **Ticket timing**, use `Ticket date announcement soon` and `Ticket time announcement soon` in the two TBD message fields for both General Admission tiers. For VIP, use `Second ticket date announcement soon` and `Second ticket time announcement soon`. Select **Continue** for each edit, **Save** on Tickets, and reopen the rows.

   | Ticket type | New ID | Base price CAD | Inventory | Visibility |
   | --- | ---: | ---: | ---: | --- |
   | General Admission | 1631863 | $60.00 | 1,000,000 | Public |
   | General Admission | 1631864 | $65.00 | 1,000,000 | Hidden |
   | VIP | 1631865 | $70.00 | 100,000 | Public |

   **Expected.** All three rows and their limits and timing text persist with zero sold. The default sale end inherits **April 11, 2032 2:00 AM MT**.

   **Actual — Passed.** The reopened table and each ticket editor matched. [Saved Tickets](https://beta.showpass.com/manage/events/ta-event-for-system-gateway-charge-api/ticket-types/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/tickets.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/tickets.jpg" alt="Saved General Admission and VIP rows, including hidden General Admission" width="600" style="max-width: 100%; height: auto;"></a>

## TC-03 Verify terms and Preview

**Start here.** Open **Legal & important info** on Draft **651373**.

1. Enable **Require customers to accept terms & conditions before purchasing**, enter `https://www.showpass.com/sell/terms-of-service` in **Terms URL**, and add **Ages 18+** and **No Outside Food or Drink** separately. Save and reopen. Under **Order form**, verify **Standard Info**, all collection switches off, and no custom fields.

   **Expected.** Required terms and both restrictions persist. The standard Order form matches the source. The event-level refund policy is blank.

   **Actual — Passed.** Legal and Order form reopened with the expected values. The Organization default **“Absolutely no refund.”** appears in the saved legal settings and in Preview. [Saved Legal & important info](https://beta.showpass.com/manage/events/ta-event-for-system-gateway-charge-api/legal/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/legal.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/legal.jpg" alt="Saved required terms, restrictions, and inherited refund policy" width="600" style="max-width: 100%; height: auto;"></a>

2. Open **Preview**, verify title, Organization, Toronto location, banner, April 10 date, and 8:00 PM doors. Select **BUY TICKETS** and leave quantities at zero.

   **Expected.** The buyer sees public General Admission at a CAD **$60.00** base price and VIP at **$70.00**. The **$65.00** General Admission tier stays hidden.

   **Actual — Passed.** The correct listing displayed, and the picker showed **CAD $60.00 + $6.38 fees** for General Admission and **$70.00 + $7.30 fees** for VIP. The hidden tier was absent. Payment routing and checkout were **Not run**.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/preview.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-system-gateway-charge-api-beta-2026-12-05/preview.jpg" alt="System Gateway Charge API Draft Preview with the banner, title, date, and venue" width="600" style="max-width: 100%; height: auto;"></a>

## Continuation handoff

Draft **651373** remains saved in **Organization For System Gateway Charge API**. It was verified December 5, 2026, and its Basic info editor was left open. Start any future copy from the [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft#Continuation handoff|gateway replica recipe]], checking the destination Organization and any same-name records first. This Draft requires a separately authorized buyable test state before checkout execution. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-system-gateway-charge-api/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-system-gateway-charge-api/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save and reopen the listing](#tc-01-save-and-reopen-the-listing) | Passed | Draft 651373, existing location 10056, both images, and the matching overnight display and schedule. |
| [TC-02 Verify all three ticket types](#tc-02-verify-all-three-ticket-types) | Passed | Ticket IDs 1631863–1631865 reopened with matching inventory, prices, visibility, limits, and wording. |
| [TC-03 Verify terms and Preview](#tc-03-verify-terms-and-preview) | Passed | Terms, both restrictions, standard Order form, inherited refund policy, and only two public tiers in Preview. |
| Publication, checkout, and payment routing | Not run | Verification ended in the read-only Draft Preview. |
