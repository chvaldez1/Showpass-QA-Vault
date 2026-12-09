---
title: TA Event for Custom Gateway (Charge API) - Beta Draft
date: 2026-12-05
tags:
  - qa/browser-testing
  - events
  - charge-api
---

# TA Event for Custom Gateway (Charge API)

The Organizer Tester created **Beta Draft 651372** in **Organization For Custom Gateway Charge API**. It repeats the settings from system-gateway Event **651367** with the requested title, the same artwork and schedule, three ticket types, and required checkout terms. Preview showed the two public tiers. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-charge-api-2/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-custom-gateway-charge-api-2/) · [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft|Gateway replica recipe]]

## Confirmed bugs

No confirmed saved-setup failures. The first attempt to attach each cropped image left the crop control open. A second **Finish Cropping** attached each image. The square loaded in Basic info, and the banner loaded in Preview.

## Test index

- [TC-01 Save and reopen the listing](#tc-01-save-and-reopen-the-listing)
- [TC-02 Verify the three ticket types](#tc-02-verify-the-three-ticket-types)
- [TC-03 Verify terms and the Draft Preview](#tc-03-verify-terms-and-the-draft-preview)

## Setup and scope

The Organizer Tester used the Codex in-app browser in Showpass Beta on **December 5, 2026**. The Release Engineer and independent QA Lead approved **Charge API replica / Plan 1** for one retained Draft. The system-gateway source **651367** and the older live custom Charge API event are existing records. This run created a separate Draft **651372** under the slug ending in `-2`. [System-gateway source](https://beta.showpass.com/ta-event-for-system-gateway-payment-intent-2/) · [Older live Charge API event](https://beta.showpass.com/ta-event-for-custom-gateway-charge-api/)

## TC-01 Save and reopen the listing

**Start here.** In Beta, check the Organization avatar for **Organization For Custom Gateway Charge API**, then open **Build → All events → Draft**.

1. Confirm no matching Draft. Open **Create event → One event**. Enter **TA Event for Custom Gateway (Charge API)**. Choose the matching Toronto location. If absent, use **Add location → Search address** and choose **155 Wellington Street West, Toronto, ON, Canada**, then name it **155 Wellington Street West**. Keep the picker’s **M5V 0C3**. Use **America/Edmonton**, **April 10, 2032 9:00 PM** start, **April 11 2:00 AM** end, and **April 10 8:00 PM** doors. Set category **Music**, paste the source description wording as plain text, and select **Create event**.

   **Expected.** One Draft saves under the intended Organization with the Toronto street address and the Edmonton schedule.

   **Actual — Passed.** The Draft list was empty before saving. Draft **651372** reopened with new location **16175**, street address **155 Wellington St W, Toronto, Ontario**, and the expected dates and times. The destination had no saved location at this address. The address picker normalized the postal code to **M5V 0C3**. The copied description uses plain text, with the original formatting, links, and inline images omitted.

2. In **Basic info**, attach both files by using **Upload → Choose File → Finish Cropping**. Use **Advanced event date & time settings → Display time as “To Be Determined”**. Set **Date and time TBD message** to `Event date announcement soon` and **Time TBD message** to `Event time announcement soon`. Add **The Red Clay Strays** as headliner and verify **country** and **country rock** under Genres. Clear generated tags. Select **Save changes** and reopen.

   | Field | Supplied file under `~/Downloads` | Saved file |
   | --- | --- | --- |
   | Banner Image | `glen-pearson-xMBpfTZ9OAs-unsplash.jpg` | `59645ce3-14f.jpg` |
   | Square Image | `86b279ac-832.png` | `398e110b-2e7.png` |

   **Expected.** Both images, both announcement values, the category, the headliner, and both genres persist.

   **Actual — Passed.** Basic info reopened with the saved images and wording. The square rendered in Basic info and the banner rendered in Preview.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/basic-info.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/basic-info.jpg" alt="Draft 651372 with its saved square image and overnight schedule" width="600" style="max-width: 100%; height: auto;"></a>

## TC-02 Verify the three ticket types

**Start here.** Open **Tickets** on Draft **651372**.

1. Add and save these three rows. Open each **Edit ticket type** and set **Box Office purchase limit** to **8**. Verify **Maximum purchase limit** is **8**. Under **Ticket timing**, set **Date and time TBD message** and **Time TBD message** to `Ticket date announcement soon` and `Ticket time announcement soon` for each General Admission row. Use `Second ticket date announcement soon` and `Second ticket time announcement soon` for VIP. Select **Continue** for each ticket, then **Save** on Tickets and reopen each editor.

   | Ticket type | New ID | CAD base price | Inventory | Visibility |
   | --- | ---: | ---: | ---: | --- |
   | General Admission | 1631860 | $60.00 | 1,000,000 | Public |
   | General Admission | 1631861 | $65.00 | 1,000,000 | Hidden |
   | VIP | 1631862 | $70.00 | 100,000 | Public |

   **Expected.** All three tiers persist with zero sold. Both limits and the announcements match, and the inherited sale end is **April 11, 2032 2:00 AM MT**.

   **Actual — Passed.** The table and all three reopened editors matched the expected values. [Saved Tickets](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-charge-api-2/ticket-types/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/tickets.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/tickets.jpg" alt="Saved ticket table with both General Admission rows and VIP" width="600" style="max-width: 100%; height: auto;"></a>

## TC-03 Verify terms and the Draft Preview

**Start here.** Open **Legal & important info** on Draft **651372**.

1. Enable **Require customers to accept terms & conditions before purchasing**, enter `https://www.showpass.com/sell/terms-of-service` in **Terms URL**, and add **Ages 18+** and **No Outside Food or Drink** separately. Save and reopen. Check **Order form** for **Standard Info**, all three collection switches off, and zero custom fields.

   **Expected.** Required terms, URL, both restrictions, and standard Order form settings match the source event.

   **Actual — Passed.** Terms, restrictions, and Order form defaults reopened with those values. The event refund policy inherits from the Organization, which has no default refund policy. [Saved Legal & important info](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-charge-api-2/legal/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/legal.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/legal.jpg" alt="Required Checkout terms and the two saved listing restrictions" width="600" style="max-width: 100%; height: auto;"></a>

2. Select **Preview** in the Draft header. Verify the banner, title, Organization, Toronto address, April 10 listing date, and 8:00 PM doors. Select **BUY TICKETS** and leave quantities at zero.

   **Expected.** Preview shows the saved Charge API listing, and the ticket picker lists public General Admission and VIP with their base prices.

   **Actual — Passed.** Preview showed the requested title and organization. General Admission showed **CAD $60.00 + $3.19 fees**, VIP showed **CAD $70.00 + $3.44 fees**, and the hidden tier was absent. The source displayed **$6.55** and **$7.12** in fees. Checkout and gateway routing were **Not run**.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/preview.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-charge-api-beta-2026-12-05/preview.jpg" alt="Beta Draft Preview for TA Event for Custom Gateway (Charge API)" width="600" style="max-width: 100%; height: auto;"></a>

## Continuation handoff

Draft **651372** and its new saved location **16175** were verified on December 5, 2026. The editor was left open. For the next replica, use the [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft#Continuation handoff|gateway replica recipe]] and start by verifying the selected Organization and any existing Draft. Checkout execution would require an authorized buyable Beta test state. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-charge-api-2/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-custom-gateway-charge-api-2/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save and reopen the listing](#tc-01-save-and-reopen-the-listing) | Passed | The new Draft, address, time zone, schedule, images, and display settings reopened. |
| [TC-02 Verify the three ticket types](#tc-02-verify-the-three-ticket-types) | Passed | Ticket IDs 1631860–1631862, inventory, visibility, prices, purchase limits, and announcement text. |
| [TC-03 Verify terms and the Draft Preview](#tc-03-verify-terms-and-the-draft-preview) | Passed | Saved terms, legal restrictions, standard Order form, and two public tiers in Preview. |
| Publication, checkout, and payment routing | Not run | Verification ended at the Draft Preview. |
