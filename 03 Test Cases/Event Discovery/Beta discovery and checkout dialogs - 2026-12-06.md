---
title: Beta discovery and checkout dialogs
date: 2026-12-06
tags:
  - qa/browser-run
  - qa/checkout
  - qa/discovery
---

# Beta discovery and checkout dialogs

## Overview

On December 6, 2026, I opened **TA Event for System Gateway (Payment Intent)** from **Popular in Toronto** on Beta. After closing **Add-ons**, **Buy Tickets** opened and its quantity input could receive focus at desktop and mobile widths. Keyboard search found the event. Saving it with Space kept the browser on discovery, and Enter restored the original unsaved state.

**Confirmed accessibility bug.** The **Add-ons** and **Tickets** popups display distinct titles, but neither title gives its dialog an accessible name. A screen reader user can enter either popup without a name identifying which dialog opened. [Jira draft](#bug-01-add-ons-and-tickets-dialogs-have-no-accessible-name)

**Open checks.** The event has three products with one selectable variant each. The quantity-switching race needs two selectable variants in a single product. The public event page exposed a popup and no embedded checkout host. Native touch, controlled request failures and delays, signed-out Save, and card-navigation tracking were unverified in the supplied session.

## Test index

- [TC-01 Event dialog transitions](#tc-01-event-dialog-transitions)
- [TC-02 Product variant quantity isolation](#tc-02-product-variant-quantity-isolation)
- [TC-03 Popup and embedded checkout](#tc-03-popup-and-embedded-checkout)
- [TC-04 Iframe resize after recovery](#tc-04-iframe-resize-after-recovery)
- [TC-05 Discovery search and Save](#tc-05-discovery-search-and-save)

## Setup and scope

- **Browser and role.** The Public Tester planned the public discovery and event checks. The Customer Tester ran the checks in the user’s existing signed-in Beta tab, including Save. The desktop account header verified the active user. The desktop viewport was 1440 × 900 and the mobile-width viewport was 390 × 844. Both used the same browser session with keyboard and pointer input.
- **Event.** From **Popular in Toronto**, open the card titled **TA Event for System Gateway (Payment Intent)** dated **April 10, 2032**, under **Organization For System Gateway Payment Intent**. The link goes to the slug ending `payment-intent-2`, associated with Event **651367** in the vault. Search also returned a separate, similarly named April 5, 2030 listing. [Toronto discovery](https://beta.showpass.com/discover/toronto/) · [Event opened from discovery](https://beta.showpass.com/ta-event-for-system-gateway-payment-intent-2/?source_channel=discovery)
- **Review and stopping point.** Release Engineer and independent QA Lead approved Plan v1 for the public event and pre-payment checks. Both reviewed Plan v2 for one reversible Save on the named event and active Beta account. The observed ticket and product quantities stayed at zero. The deployed frontend revision was unavailable.

## TC-01 Event dialog transitions

**What this tests.** A buyer can move between products and tickets and resume navigating the page after closing a dialog.

**Start here.** Open the April 10, 2032 event from Toronto discovery. Run at desktop width, then at mobile width.

1. Open **Add-ons** and verify **Products** and **T-shirt with logo** are present. Close with **X** and open **Buy Tickets** using the next input. Repeat with **Escape**. In **Tickets**, press Tab from **Close modal**. **Expected** · The product popup closes, the Tickets popup opens, and the **Enter a quantity** field accepts focus. **Actual — Passed for sequential browser inputs** · **Buy Tickets** opened after X and Escape actions. Tab focused **Enter a quantity** at both widths. The mobile-width X-to-Buy Tickets input sequence took about 533 ms to dispatch through the browser tool. Browser automation added timing overhead. See the Add-ons screenshot in TC-03. The mobile Tickets screenshot is available in the browser run only.
2. Open **Add-ons** by keyboard. Close with X and repeat with Escape. Close **Tickets** and scroll the underlying event page. **Expected** · Keyboard focus returns to the button that opened the popup and the page scrolls. **Actual — Passed for keyboard-opened dialogs and scroll** · Closing returned focus to **Add-ons** or **Buy Tickets** in the keyboard checks. Page scrolling resumed and moved 900 px on desktop and 844 px at mobile width. In some accessibility-driven pointer runs the page body held focus, so pointer focus restoration is inconclusive.
3. Close **Tickets**, reopen **Add-ons**, and use browser **Back** while it is open. **Expected** · The dialog opens again, Back returns to Toronto discovery, and discovery has no lingering dialog or scroll lock. **Actual — Passed for reopening, Back and removal of the scroll lock** · **Add-ons** reopened and Back returned to `/discover/toronto/` at both widths. There were no visible dialogs and the page’s scroll-lock style was cleared. The direct scroll test was performed after X or Escape in step 2. The mobile carousel initially showed the older similarly named listing, so I used the search results to verify the intended event when returning to it. Native touch and exact rapid-input timing remain unverified.

## TC-02 Product variant quantity isolation

**What this tests.** A pending quantity edit belongs to the variant the buyer edited, even when the selection changes, the popup closes, or a request is delayed or fails.

1. On the named event, open **Add-ons** and inspect the variant selector on each product. **Expected** · One product offers at least two selectable variants for a timed A-to-B switch. **Actual — Blocked** · **T-shirt with logo** offered **T-shirt one** only. **Brown Tote Bag** and **White Tote Bag** were separate products, each with one selectable variant. All displayed quantities were zero. I did not change them.
2. In an isolated test cart with a suitable product, set variant A to a known quantity and switch to B within 500 ms. After settling, reopen the cart and check A and B independently. Repeat with X before the debounce, a failed update followed by retry, and multiple changes while an earlier request is pending. **Expected** · A keeps its intended quantity, B keeps its own baseline, and a late response cannot overwrite the latest successful edit. **Actual — Not run on Beta** · This fixture lacked the required variant selector. Failure and overlap checks also need a controlled response delay or failure. The vault documents a two-variant product **2278** on the separate **Christmas Market 7** Beta fixture, with current sellability and the exact product entry point still to verify. [Previous two-variant verification](../Events/christmas-market-7-rich-configuration.md#tc-05--tote)

## TC-03 Popup and embedded checkout

**What this tests.** Each purchase surface has its own name, body and branding, and one embedded panel can process or restrict closing without blocking another panel.

1. From the named event, open **Add-ons** and read the visible heading. Close it, open **Buy Tickets**, and read the **Tickets** heading. Inspect each dialog with the browser accessibility tree. **Expected** · The dialog identifies itself by its own visible title. **Actual — Failed** · Both visible titles rendered. Both popup shells matched `role=dialog` with an empty accessible name and had no `aria-labelledby`, `aria-label`, or title attribute. The accessibility tree exposed **Close modal** without a name identifying the containing popup.

   <img src="../../99%20Archive/QA%20Evidence/Event%20Discovery/2026-12-06-beta-discovery-checkout/add-ons-title.jpg" alt="The Add-ons title rendered in the public event popup on Beta" width="315">

   Beta, December 6, 2026. The screenshot shows the visually rendered title. The empty name was verified through accessibility and DOM inspection. The Tickets title capture is available in the browser run only.

2. Open a popup beside two embedded purchase instances. Scroll the processing panel and use the neighbour. Check wallet and processing close restrictions and the accompanying message. **Expected** · Each panel keeps its own labels, body and branding. The processing overlay follows its own visible panel, its neighbour still accepts input, and attempts to close are explained and enforced while restricted. **Actual — Blocked** · The named event exposed the standalone popup. Its page frames were supporting service frames. No host with the two embedded checkout instances was available, and no wallet or processing state was entered on Beta.

### BUG-01 Add-ons and Tickets dialogs have no accessible name

**Draft only.**

**Title** · fix (public checkout) | Add-ons and Tickets popups have no accessible name

**GIVEN** I am on Beta and have opened the April 10, 2032 **TA Event for System Gateway (Payment Intent)** from **Popular in Toronto**.

**WHEN** I open **Add-ons**, then close it and open **Buy Tickets**, and inspect each popup in the browser accessibility tree.

**THEN** The visually titled **Add-ons** and **Tickets** popups both have an empty dialog name. Screen reader users need each popup’s dialog name to match its own visible heading so they can tell which popup opened.

## TC-04 Iframe resize after recovery

**What this tests.** Recovery and restart send new measurements to the host for the correct wizard when resizing is explicitly enabled.

1. In a checkout host with `enableIframeResize` enabled, open two wizards with distinguishable content. Run one with a custom recovery template. Start an eligible test basket, let it expire, restart, and vary the visible body height. Repeat with the default recovery template. **Expected** · The host receives the new height at expiry, restart and subsequent body changes, and each wizard keeps its own measurements. **Actual — Not run on Beta** · No resizing-enabled checkout host or recovery-template fixture was supplied. The standalone public Tickets popup offered no host-side evidence for these messages.

## TC-05 Discovery search and Save

**What this tests.** Search works from the form, and the event link and Save button act independently for keyboard users.

1. From Toronto discovery, open **Search location or event**, enter **TA Event for System Gateway (Payment Intent)**, and press Enter to apply the text. Activate the magnifying-glass **search** button with Enter. Return to discovery and repeat with a pointer at mobile width. **Expected** · The results page opens and includes the April 10, 2032 event. **Actual — Passed for keyboard and pointer** · Both reached `/s/events/toronto/` with the requested search term and the intended card. The keyboard submit briefly disabled the Search button. A genuine touch event and a cancelled or failed route followed by retry were not observed on Beta. [Search results](https://beta.showpass.com/s/events/toronto/?search_string=TA+Event+for+System+Gateway+%28Payment+Intent%29)
2. In **Popular in Toronto**, focus the April 10 event link. Tab once to **Save TA Event for System Gateway (Payment Intent) to saved events** and Shift+Tab back. Press Space on the link, then Enter. **Expected** · The native link and button are distinct tab stops. Space on the link does not open the event. Enter opens it. **Actual — Passed** · Focus moved between the link and Save button. Space left Toronto discovery open. Enter opened the exact `payment-intent-2` listing. Evidence is the live focus, DOM element types, and URLs captured during execution.
3. On Toronto discovery, verify the exact card starts unsaved. Tab to **Save** and press Space once. Check the state and page URL after the request settles. Press Enter on **Remove … from saved events**, allow the request to settle, then reload discovery and reread the same card. **Expected** · Save changes the button state without navigating to the event. Enter undoes it and the card is still unsaved after reload. **Actual — Passed** · Space changed `aria-pressed` from `false` to `true` and exposed a brief `aria-busy=true`. The URL stayed `/discover/toronto/`. Enter restored `aria-pressed=false` and the fresh card after reload still showed **Save**. Focus stayed with the same control. No rapid duplicate activation, failed Save, signed-out login or telemetry payload was directly observed on Beta.

## Local frontend verification

Seven existing Jest suites in the local frontend checkout at `661bb93ca7` passed all **122 tests**. Relevant assertions covered variant ownership across debounce and close, separately labelled wizard shells, scoped processing, iframe recovery and restart, cancelled and failed search navigation, and Save login, retry, pending state and card-navigation tracking with mocked dependencies. The Beta build revision was unavailable. The observed Beta popup name failure still stands.

## Cleanup

The Save was undone and the original unsaved state was verified after reloading the card. The requested event was reopened from Toronto discovery and left with all dialogs closed. The viewport override was reset. No quantity, order, payment, account sign-in, public settings, Jira or Qase changes were made.

## Results

| Check or scenario | Status | Observed result or exact gap | Go to test |
| --- | --- | --- | --- |
| Product dialog → Buy Tickets, close and Back | Passed in sampled browser sequences | Desktop and mobile-width layouts reopened the next dialog, accepted keyboard focus, and unlocked page scrolling. True touch, exact rapid timing and pointer focus return remain unverified. | [TC-01](#tc-01-event-dialog-transitions) |
| A-to-B quantities, X, failure, retry and pending edits | Blocked on Beta | Every selector on this event had one selectable variant. No A/B mutation was attempted. | [TC-02](#tc-02-product-variant-quantity-isolation) |
| Dialog names | Failed | Add-ons and Tickets had an empty accessible dialog name. | [TC-03](#tc-03-popup-and-embedded-checkout) · [BUG-01](#bug-01-add-ons-and-tickets-dialogs-have-no-accessible-name) |
| Popup and embedded isolation, branding, wallet and processing | Blocked on Beta | No authorized host with simultaneous embedded purchase instances in the supplied session. | [TC-03](#tc-03-popup-and-embedded-checkout) |
| Host iframe resize, custom and default recovery | Not run on Beta | A resizing-enabled host and observable messages for two wizards are required. | [TC-04](#tc-04-iframe-resize-after-recovery) |
| Discovery search, navigation and Save | Passed for sampled inputs | Keyboard and mobile-width pointer search reached the results. Separate tab stops, Space-to-save and Enter-to-restore passed. Signed-out login, real touch, request failure/retry, duplicate-submit protection and tracking are unverified on Beta. | [TC-05](#tc-05-discovery-search-and-save) |
