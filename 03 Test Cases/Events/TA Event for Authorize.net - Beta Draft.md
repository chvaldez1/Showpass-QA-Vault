---
title: TA Event for Authorize.net - Beta Draft
date: 2026-12-05
tags:
  - qa/browser-testing
  - events
  - authorize-net
---

# TA Event for Authorize.net

The Organizer Tester created **Beta Draft 651371** in **Organization For Authorized Payments**. It repeats the saved gateway replica setup from system-gateway Event **651367**, with the requested title, the two supplied images, three ticket types, and required checkout terms. **Preview** showed the two public ticket types. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-authorizenet/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-authorizenet/) · [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft|Gateway replica recipe]]

## Confirmed bugs

No confirmed saved-setup failures. The image picker returned to the crop controls on the first attempt for each image. Selecting **Finish Cropping** again attached both files. The saved banner rendered in Preview and the square loaded in its Basic info field.

## Test index

- [TC-01 Save and reopen the Draft](#tc-01-save-and-reopen-the-draft)
- [TC-02 Verify all three ticket types](#tc-02-verify-all-three-ticket-types)
- [TC-03 Verify checkout terms and Preview](#tc-03-verify-checkout-terms-and-preview)

## Setup and scope

The Organizer Tester worked in the Codex in-app browser on Showpass Beta on **December 5, 2026**. The Release Engineer and independent QA Lead reviewed and approved **Gateway replica follow-up / Plan 2** for one Draft under the confirmed destination Organization. The existing system-gateway Event **651367** supplied the configuration. Draft **651370** in the custom Payment Intent venue is the previous replica. Draft **651371** is the Authorize.net copy. [Original listing](https://beta.showpass.com/ta-event-for-system-gateway-payment-intent-2/)

## TC-01 Save and reopen the Draft

**Start here.** In Beta, select **Organization For Authorized Payments** and open **Build → All events → Draft**. Check for the exact intended name before creation.

1. Select **Create event → One event**. Enter **TA Event for Authorize.net**. Choose the saved **155 Wellington Street West – 155 Wellington St W – Toronto, Ontario** location. Set **America/Edmonton**, with doors at **8:00 PM** and start at **9:00 PM** on **April 10, 2032**, ending **April 11, 2032 at 2:00 AM**. Set category **Music**, copy the source description wording as plain text, and select **Create event**.

   **Expected.** The destination receives one Draft with the same street address and overnight schedule.

   **Actual — Passed.** The Draft list was empty before creation. Fresh Basic info opened for **651371** and confirmed saved location **10249** and all three operating times. The description wording persisted as plain text, with source formatting, inline images, and hyperlinks omitted.

2. In **Basic info**, use **Upload → Choose File → Finish Cropping** to attach both supplied files. Enter `Event date announcement soon` in **Date and time TBD message** and `Event time announcement soon` in **Time TBD message**. Under **Advanced event date & time settings**, select **Display time as “To Be Determined”**. Set headliner **The Red Clay Strays**, add **country** and **country rock**, and clear the generated tags. Select **Save changes** and reopen.

   | Field | Supplied file in `~/Downloads` | Saved filename |
   | --- | --- | --- |
   | Banner Image | `glen-pearson-xMBpfTZ9OAs-unsplash.jpg` | `362165ca-b64.jpg` |
   | Square Image | `86b279ac-832.png` | `c48ff74b-14e.png` |

   **Expected.** Both images are attached. The headliner, genres, and announcement values persist alongside the operating schedule.

   **Actual — Passed.** Basic info reopened with both saved attachments, the headliner, genres, and the announcement text. The banner rendered in Preview and the square rendered in Basic info.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/basic-info.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/basic-info.jpg" alt="Draft 651371 with its saved square image and overnight schedule" width="600" style="max-width: 100%; height: auto;"></a>

## TC-02 Verify all three ticket types

**Start here.** Open **Tickets** on Draft **651371**.

1. Use **Add ticket type** three times, enter the settings below, and select **Save**. Set **Box Office purchase limit** to **8** on each ticket and verify **Maximum purchase limit** is **8**. Under **Ticket timing**, set **Date and time TBD message** and **Time TBD message** using the General Admission and VIP values from the gateway replica recipe. Select **Continue** per editor and **Save** on Tickets. Reopen the table and all three editors.

   | Ticket type | New ID | CAD base price | Inventory | Visibility |
   | --- | ---: | ---: | ---: | --- |
   | General Admission | 1631857 | $60.00 | 1,000,000 | Public |
   | General Admission | 1631858 | $65.00 | 1,000,000 | Hidden |
   | VIP | 1631859 | $70.00 | 100,000 | Public |

   **Expected.** All three rows retain the table values, zero sold, both limits at 8, and their announcement text. The sale end inherits **April 11, 2:00 AM MT**.

   **Actual — Passed.** The table and editors reopened with the listed values. Both General Admission tiers retained `Ticket date announcement soon` and `Ticket time announcement soon`. VIP retained `Second ticket date announcement soon` and `Second ticket time announcement soon`. [Saved Tickets](https://beta.showpass.com/manage/events/ta-event-for-authorizenet/ticket-types/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/tickets.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/tickets.jpg" alt="Three saved ticket rows with the hidden General Admission tier" width="600" style="max-width: 100%; height: auto;"></a>

## TC-03 Verify checkout terms and Preview

**Start here.** Open **Legal & important info** on Draft **651371**.

1. Enable **Require customers to accept terms & conditions before purchasing**, enter `https://www.showpass.com/sell/terms-of-service` in **Terms URL**, and add `Ages 18+` and `No Outside Food or Drink` separately. Save and reopen. Open **Order form**.

   **Expected.** Terms and restrictions persist. The order form is **Standard Info**, with collection switches off and no custom fields.

   **Actual — Passed.** Both screens matched. The event refund policy inherits the venue’s settings. This venue has no default refund policy. [Saved Legal & important info](https://beta.showpass.com/manage/events/ta-event-for-authorizenet/legal/)

   <a href="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/legal.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/legal.jpg" alt="Saved terms acceptance requirement and both event restrictions" width="600" style="max-width: 100%; height: auto;"></a>

2. Select **Preview** in the Draft header, then **BUY TICKETS**. Keep quantities at zero. Check the title, Organizer, Toronto address, and the two public ticket names and base prices.

   **Expected.** Preview shows the saved **TA Event for Authorize.net** listing in **Organization For Authorized Payments**, and the picker shows public General Admission and VIP. The **$65.00** hidden tier stays absent.

   **Actual — Passed.** Preview showed the correct Draft listing and public General Admission at **CAD $60.00 + $3.19 fees** and VIP at **CAD $70.00 + $3.44 fees**. The source picker showed fee amounts **$6.55** and **$7.12**. Checkout, gateway routing, and payment were **Not run**.

   <a href="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/preview.jpg"><img src="../../99%20Archive/QA%20Evidence/events/ta-authorizenet-beta-2026-12-05/preview.jpg" alt="Draft Preview for TA Event for Authorize.net under Organization For Authorized Payments" width="600" style="max-width: 100%; height: auto;"></a>

## Continuation handoff

**651371** remains a verified Draft in **Organization For Authorized Payments**. The editor was left open, and no cleanup is pending. For another venue, confirm its selected Organization, find any existing Draft with the intended title, and reuse the [[03 Test Cases/Events/TA Event for Custom Gateway (Payment Intent) - Beta Draft#Continuation handoff|gateway replica recipe]]. For checkout testing on this fixture, first establish an authorized buyable test state. [Draft editor](https://beta.showpass.com/manage/events/ta-event-for-authorizenet/basic-info/) · [Draft Preview](https://beta.showpass.com/preview/ta-event-for-authorizenet/)

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| [TC-01 Save and reopen the Draft](#tc-01-save-and-reopen-the-draft) | Passed | Draft 651371, reused location 10249, both images, and matching overnight schedule. |
| [TC-02 Verify all three ticket types](#tc-02-verify-all-three-ticket-types) | Passed | Reopened 1631857, 1631858, and 1631859 with matching prices, inventory, visibility, limits, and wording. |
| [TC-03 Verify checkout terms and Preview](#tc-03-verify-checkout-terms-and-preview) | Passed | Reopened required terms and restrictions. Preview displayed the two public tiers. |
| Publication, checkout, and gateway routing | Not run | Verification ended with the read-only Draft Preview. |
