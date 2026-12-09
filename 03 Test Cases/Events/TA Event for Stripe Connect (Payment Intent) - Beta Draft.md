---
title: TA Event for Stripe Connect (Payment Intent) - Beta Draft
date: 2026-12-05
tags:
  - qa/browser-testing
  - events
  - stripe-connect
  - payment-intents
---

# TA Event for Stripe Connect (Payment Intent)

The Organizer Tester created and verified **Beta Draft 651374** in **Organization For Stripe Connect Payment Intent**. Preview shows the saved **9:00 PM MT** start on April 10, 2032 and the two public ticket tiers. The Draft reuses the gateway replica configuration from Event **651367** and follows the saved preference to display the scheduled time. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-stripe-connect-payment-intent/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-stripe-connect-payment-intent/) · [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft#Continuation handoff|Gateway replica recipe]]

## Confirmed bugs

No confirmed saved-setup failures. The first crop attempt for the banner reported **Unable to upload cropped image**. The crops were completed on retry, and both saved images loaded.

## Test index

- [TC-01 Save and reopen the listing](#tc-01-save-and-reopen-the-listing)
- [TC-02 Verify the three ticket types](#tc-02-verify-the-three-ticket-types)
- [TC-03 Verify terms and the Draft Preview](#tc-03-verify-terms-and-the-draft-preview)

## Setup and scope

The Organizer Tester worked in the Codex in-app browser on Showpass Beta on **December 5, 2026**. The Release Engineer and independent QA Lead approved **Stripe Connect PI replica / Plan 1** for one Draft. **Organization settings → General** showed **Canadian Dollars**. The preexisting system-gateway Payment Intent Event **651367** supplied the configuration. This run created Draft **651374** and its Toronto location **16176**. [Source listing](https://beta.showpass.com/ta-event-for-system-gateway-payment-intent-2/)

## TC-01 Save and reopen the listing

**Start here.** In Beta, select **Organization For Stripe Connect Payment Intent** and open **Build → All events → Draft**.

1. Check for the exact title before creating. In **Create event → One event**, enter **TA Event for Stripe Connect (Payment Intent)**. Select the Toronto address **155 Wellington Street West, 155 Wellington St W**. If the venue has no saved match, use **Add location → Search address → Save location**. Set **America/Edmonton**, with doors at **8:00 PM** and start at **9:00 PM** on **April 10, 2032**, ending **April 11 at 2:00 AM**. Set category **Music**, paste the original event's description wording as plain text, and select **Create event**.

   **Expected.** One Draft opens with the exact title, Toronto street address, and the separate overnight Edmonton schedule.

   **Actual — Passed.** The Draft list was empty before creation. Draft **651374** reopened with new matching location **16176** and the three operating times. The destination's existing event location was in Cleveland. The description uses plain text, with the source formatting, hyperlinks, and inline images omitted.

2. In **Basic info**, attach the supplied artwork through **Upload → Choose File → Finish Cropping**. Add **The Red Clay Strays**, verify **country** and **country rock**, and clear generated tags. Keep both TBD checkboxes off under **Event Date & Time → Advanced event date & time settings**. Leave **Date and time TBD message** and **Time TBD message** blank. Save and reopen.

   | Field | File supplied under `~/Downloads` | Saved image |
   | --- | --- | --- |
   | Banner Image | `glen-pearson-xMBpfTZ9OAs-unsplash.jpg` | `28e831ba-52c.jpg` |
   | Square Image | `86b279ac-832.png` | `8bac5429-642.png` |

   **Expected.** Both images, the headliner and genres persist. Both TBD checkboxes stay off and both message fields are blank.

   **Actual — Passed.** Both images loaded from their saved attachments. Basic info reopened with the headliner and genres, unchecked TBD controls, blank message fields, and the saved start and end times.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/basic-info.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/basic-info.jpg" alt="Saved artwork and date and time on Stripe Connect Draft 651374" width="600" style="max-width: 100%; height: auto;"></a>

## TC-02 Verify the three ticket types

**Start here.** Open **Tickets** on Draft **651374**.

1. Add the three rows, save, then open **Edit ticket type** for each row. Set **Box Office purchase limit** to **8** and verify **Maximum purchase limit** is **8**. Leave both ticket TBD message fields blank and the **Display time as “To Be Determined”** checkbox off. Select **Continue** per row and **Save** on Tickets, then reopen each editor.

   | Ticket type | New ID | CAD base price | Inventory | Visibility |
   | --- | ---: | ---: | ---: | --- |
   | General Admission | 1631866 | $60.00 | 1,000,000 | Public |
   | General Admission | 1631867 | $65.00 | 1,000,000 | Hidden |
   | VIP | 1631868 | $70.00 | 100,000 | Public |

   **Expected.** All three rows persist with zero sold, both limits at 8, blank message fields, and the inherited sale end **April 11, 2032 2:00 AM MT**.

   **Actual — Passed.** The table and all three reopened editors matched the expected values. [Saved Tickets](https://beta.showpass.com/manage/events/ta-event-for-stripe-connect-payment-intent/ticket-types/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/tickets.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/tickets.jpg" alt="The three saved ticket types on Stripe Connect Draft 651374" width="600" style="max-width: 100%; height: auto;"></a>

## TC-03 Verify terms and the Draft Preview

**Start here.** Open **Legal & important info** on Draft **651374**.

1. Enable **Require customers to accept terms & conditions before purchasing**, enter `https://www.showpass.com/sell/terms-of-service` in **Terms URL**, and add **Ages 18+** and **No Outside Food or Drink** separately. Save and reopen. In **Order form**, verify **Standard Info**, the three collection switches off, and zero custom fields.

   **Expected.** The terms acceptance setting, URL and restrictions persist. The event inherits the Organization refund policy.

   **Actual — Passed.** The terms, restrictions and Order form matched. The venue has no default refund policy. [Saved Legal & important info](https://beta.showpass.com/manage/events/ta-event-for-stripe-connect-payment-intent/legal/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/legal.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/legal.jpg" alt="Saved terms requirement and restrictions for the Stripe Connect Draft" width="600" style="max-width: 100%; height: auto;"></a>

2. Select **Preview** and check the title, destination Organization, banner, Toronto address, and scheduled start. Select **BUY TICKETS** and leave quantities at zero.

   **Expected.** Preview visibly shows **April 10, 2032 at 9:00 PM MT** with doors at **8:00 PM**. The public ticket picker shows the $60.00 General Admission and $70.00 VIP tiers.

   **Actual — Passed.** Preview showed **9:00 PM–2:00 AM MT** and **8:00 PM** doors. The picker showed **CAD $60.00 + $3.19 fees** for General Admission and **$70.00 + $3.44 fees** for VIP. The **$65.00** hidden tier was absent. Checkout and Stripe Connect routing were **Not run**.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/preview.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-stripe-connect-payment-intent-beta-2026-12-05/preview.jpg" alt="Stripe Connect Draft Preview showing the saved start time and banner" width="600" style="max-width: 100%; height: auto;"></a>

## Continuation handoff

Draft **651374** and location **16176** were verified on December 5, 2026. The Basic info editor was left open. For subsequent copies, use the [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft#Continuation handoff|gateway replica recipe]] and verify the actual start in Preview. Checkout on this fixture requires a separately authorized buyable test state. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-stripe-connect-payment-intent/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-stripe-connect-payment-intent/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save and reopen the listing](#tc-01-save-and-reopen-the-listing) | Passed | Draft 651374, location 16176, both images, and saved overnight schedule with default time display. |
| [TC-02 Verify the three ticket types](#tc-02-verify-the-three-ticket-types) | Passed | Ticket IDs 1631866–1631868 with matching inventory, prices, visibility, and limits. |
| [TC-03 Verify terms and the Draft Preview](#tc-03-verify-terms-and-the-draft-preview) | Passed | Required terms, restrictions, standard Order form, actual start time and two public tiers in Preview. |
| Publication, checkout, and payment routing | Not run | Verification ended at the read-only Draft Preview. |
