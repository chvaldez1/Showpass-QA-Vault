---
title: TA Event for Custom Gateway (Payment Intent) - Beta Draft
date: 2026-12-05
tags:
  - qa/browser-testing
  - events
  - payment-intents
aliases:
  - Payment Intent event replica
  - Gateway event replica setup
---

# TA Event for Custom Gateway (Payment Intent)

The Organizer Tester created **Beta Draft 651370** in **Organization For Custom Gateway Payment Intent** from the settings on system-gateway Event **651367**. The Draft reopened with the April 10–11, 2032 schedule, both supplied images, three ticket types, and required checkout terms. Preview showed the two public ticket types. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-payment-intent/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-custom-gateway-payment-intent/) · [Source event](https://beta.showpass.com/ta-event-for-system-gateway-payment-intent-2/)

## Confirmed bugs

No confirmed saved-setup failures. The first square crop reported **Unable to upload cropped image**. Retrying the crop succeeded and the square image loaded after reopening Basic info.

## Test index

- [TC-01 Create and reopen the Draft](#tc-01-create-and-reopen-the-draft)
- [TC-02 Match the three ticket types](#tc-02-match-the-three-ticket-types)
- [TC-03 Match checkout terms and Preview the listing](#tc-03-match-checkout-terms-and-preview-the-listing)

## Setup and scope

- **Environment and date** — Showpass Beta in the Codex in-app browser on December 5, 2026, America/Edmonton. The deployed build was unknown.
- **Owning role** — Organizer Tester. The Release Engineer completed a short review and the independent QA Lead approved Plan 2 for a read-only source inspection and one retained Draft.
- **Existing records** — System-gateway Event **651367** in **Organization For System Gateway Payment Intent** supplies the configuration. Older custom-gateway Event **581910** has the same title when compared case-insensitively and is a separate live fixture. Use the new Draft ID **651370** when resuming this work. [Source Basic info](https://beta.showpass.com/manage/events/ta-event-for-system-gateway-payment-intent-2/basic-info/) · [Older custom-gateway listing](https://beta.showpass.com/ta-event-for-custom-gateway-payment/)
- **Finish** — Reopen Basic info, Tickets, and Legal & important info. Confirm the matching Draft in Preview. The approved data changes were one Draft with its ticket types, a matching location if needed, and the two supplied images. Publication, basket changes, payment, and changes to shared gateway or fees were outside scope.

## TC-01 Create and reopen the Draft

**What this checks.** The named Draft belongs to the intended destination and retains the source schedule, category, display wording, and supplied images.

**Start here.** In Beta as an Organizer, use **Build → All events** in **Organization For System Gateway Payment Intent**. Find Event **651367** by its `-2` slug. Read **Basic info** and its saved settings. Select the destination Organization from the Organization avatar before opening [Create event](https://beta.showpass.com/manage/events/create/).

1. Confirm the destination is **Organization For Custom Gateway Payment Intent**. In **All events → Draft**, check for an existing copy before saving. In **Create event**, choose **One event**, enter **TA Event for Custom Gateway (Payment Intent)**, and select **Music**. For the physical location, look for **155 Wellington Street West**, **155 Wellington St W, Toronto, Ontario**. When the destination has no matching location, choose it using **Add location → Search address → Save location**. Keep **America/Edmonton**. Enter **Apr 10, 2032, 9:00 PM** to **Apr 11, 2032, 2:00 AM**. Use **Add Open Time** for **Apr 10, 8:00 PM**. Copy the source event description and select **Create event**.

   **Expected.** One Draft opens in the destination with the selected category, location, and overnight schedule.

   **Actual — Passed.** The destination had no Drafts before creation. The create form stayed on **Creating event** before it redirected. The Draft list confirmed the save before any retry. Fresh Basic info showed Draft **651370** and the new Toronto location **16174**. The address picker accepted postal code **M5V 0C3** for the matching street address and rejected the source listing’s **M5V 3L3**. The description wording was copied as plain text. Rich-text formatting, hyperlinks, and inline images from the source description are absent from this copy.

2. In **Basic info**, attach the two images using the image field's **Upload → Choose File → Finish Cropping** flow. Set **Advanced event date & time settings → Display time as “To Be Determined”**. Set **Date and time TBD message** to `Event date announcement soon` and **Time TBD message** to `Event time announcement soon`. Add **The Red Clay Strays** as headliner and **country** and **country rock** as genres. Clear any generated tags to match the source. Select **Save changes** and reopen Basic info.

   | Field | User-supplied file under `~/Downloads` | Saved image filename |
   | --- | --- | --- |
   | Banner Image | `glen-pearson-xMBpfTZ9OAs-unsplash.jpg` | `ef337474-c52.jpg` |
   | Square Image | `86b279ac-832.png` | `966f3d22-143.png` |

   **Expected.** The saved fields show both attached images, the headliner and genres, and the exact TBD wording while retaining the operating times.

   **Actual — Passed.** Basic info reopened with both image references, the square image loaded in its field, and the banner rendered in Preview. Both genres, the headliner, and the TBD wording persisted.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-payment-intent-beta-2026-12-05/images-and-timing.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-payment-intent-beta-2026-12-05/images-and-timing.jpg" alt="Saved square image and overnight schedule in Basic info" width="600" style="max-width: 100%; height: auto;"></a>

## TC-02 Match the three ticket types

**What this checks.** The two public tiers and one hidden tier have the correct prices, inventory, visibility, and transaction limits.

**Start here.** In Beta, open **Tickets** on source Event **651367** for the baseline. In the destination, open **Tickets** on Draft **651370**.

1. On **Tickets**, select **Add ticket type** for each row. Enter these values in this order and **Save**.

   | Ticket type | CAD base price | Inventory | Visibility | New ticket type ID |
   | --- | ---: | ---: | --- | ---: |
   | General Admission | $60.00 | 1,000,000 | Public | 1631854 |
   | General Admission | $65.00 | 1,000,000 | Hidden | 1631855 |
   | VIP | $70.00 | 100,000 | Public | 1631856 |

   **Expected.** Three tickets persist, each with zero sold. The `$65.00` ticket stays Hidden. The event inventory is derived from the three tiers, and **Default End Sale Time** is **End of the event**.

   **Actual — Passed.** The ticket table reopened with all three prices, quantities, visibility settings, and zero sold. Public Preview showed only the `$60.00` and `$70.00` tickets before fees.

2. Open **Edit ticket type** for each row. Set **Box Office purchase limit** to **8** and verify **Maximum purchase limit** is **8**. Under **Ticket timing**, set **Date and time TBD message** to `Ticket date announcement soon` and **Time TBD message** to `Ticket time announcement soon` for each General Admission tier. For VIP, use `Second ticket date announcement soon` and `Second ticket time announcement soon`. Choose **Continue** for each row, then **Save** on Tickets. Reopen each row.

   **Expected.** Both limits, the correct tier-specific wording, and the inherited Apr 11, 2:00 AM MT sale end persist.

   **Actual — Passed.** Both limits read 8 in all three reopened editors. The two General Admission tiers shared their source wording and VIP kept its distinct wording. The inherited sale end was Apr 11, 2032, 2:00 AM MT. [Saved Tickets](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-payment-intent/ticket-types/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-payment-intent-beta-2026-12-05/tickets.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-payment-intent-beta-2026-12-05/tickets.jpg" alt="Three saved ticket types in the Draft Tickets table" width="600" style="max-width: 100%; height: auto;"></a>

## TC-03 Match checkout terms and Preview the listing

**What this checks.** The Draft stores the source's acceptance requirement and restrictions. Preview opens the saved event in the destination Organization.

**Start here.** Open **Legal & important info** on Draft **651370**.

1. Turn on **Require customers to accept terms & conditions before purchasing** and enter `https://www.showpass.com/sell/terms-of-service` as **Terms URL**. Add `Ages 18+` and `No Outside Food or Drink` separately with Enter in **Important info & restrictions**. Select **Save changes** and reopen the page. Check **Order form** for **Standard Info**, all collection switches off, and zero custom fields.

   **Expected.** The acceptance setting, URL and separate restrictions reopen. The Order form matches the source defaults. The event refund policy remains blank so it inherits the destination Organization's policy.

   **Actual — Passed.** The terms, restriction labels, and Order form defaults reopened with the expected settings. The destination Organization has no default refund policy. The source listing shows its own Organization's default policy. [Saved Legal & important info](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-payment-intent/legal/)

2. In the Draft header, select **Preview**. Confirm the Preview notice, new title, destination Organization, Toronto address, Apr 10 date, 8:00 PM MT doors, and the event time announcement. Open **BUY TICKETS** and inspect the visible ticket names and price breakdowns. Leave quantities at zero.

   **Expected.** Preview opens the latest saved Draft. The two public tiers are visible with base prices of **CAD $60.00** and **CAD $70.00**. The hidden tier stays absent.

   **Actual — Passed.** Draft Preview showed the title, destination Organization, artwork, address, doors, and announcement. **BUY TICKETS** showed GA at `$60.00 + $3.19 fees` and VIP at `$70.00 + $3.44 fees`. The source showed `$60.00 + $6.55 fees` and `$70.00 + $7.12 fees`. The ticket picker displayed these base prices and fee amounts before checkout. Gateway routing and payment were **Not run**.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-payment-intent-beta-2026-12-05/preview.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-custom-gateway-payment-intent-beta-2026-12-05/preview.jpg" alt="Beta Draft Preview with the banner, event name, venue and doors time" width="600" style="max-width: 100%; height: auto;"></a>

## Continuation handoff

**Start-time display for future single-day replicas.** In **Basic info → Event Date & Time**, leave **Time TBD message** blank unless the user requests a time announcement. Under **Advanced event date & time settings**, keep **Display time as “To Be Determined”** off for a confirmed start time. Verify the saved start time in **Preview**.

Use this note as the recipe for the next Beta gateway replica. Start with source Event **651367** or reuse the verified source values above. Confirm each new destination in the Organization avatar, find any earlier same-name records under **Build → All events**, and use [Create event](https://beta.showpass.com/manage/events/create/) to create one Draft. In the new Draft, reopen **Basic info**, **Tickets**, and **Legal & important info**, then use **Preview** to compare the two visible tiers and the hidden-tier exclusion. Stop once the named Draft and saved settings are verified. If the venue differs, check its location options, fee display, and inherited refund policy independently.

Current fixture **651370** was last verified December 5, 2026. It remains Draft in **Organization For Custom Gateway Payment Intent**. The saved editor was left open. No cleanup is pending. Any checkout test requires an authorized buyable test state first. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-custom-gateway-payment-intent/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-custom-gateway-payment-intent/) · [[03 Test Cases/Events/00 Create and shared checks/Create event|Event creation coverage]]

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Create and reopen the Draft](#tc-01-create-and-reopen-the-draft) | Passed | Draft 651370, matching street address, overnight schedule, artwork, and the copy differences recorded above. |
| [TC-02 Match the three ticket types](#tc-02-match-the-three-ticket-types) | Passed | Reopened rows and editors for 1631854, 1631855, and 1631856. |
| [TC-03 Match checkout terms and Preview the listing](#tc-03-match-checkout-terms-and-preview-the-listing) | Passed | Reopened terms and restrictions, Order form defaults, and two public tiers in Preview. |
| Publication, checkout, and gateway routing | Not run | Verification ended at the read-only Draft Preview. |
