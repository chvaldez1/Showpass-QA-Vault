# Package guest answers · Beta setup for #8575

**Checkout passed on retry · December 31, 2026, 14:57 CST.** Signed-in Beta Browser retained A1 and B2 after reload. Both remaining codes independently blocked progression when blank. QA Lead reviewed and accepted the v2 result. The earlier setup and first attempt are recorded below.

Verified December 31, 2026 in the visible Browser, 1786-Anime. Release Engineer and QA Lead approved setup v1. QA Lead accepted the saved configuration. Both Events were published with Hidden visibility and showed Selling now. Retain both for checkout. June 19, 2027, 5–7 PM Toronto time, Nathan Phillips Square.

| Record | Saved configuration |
| --- | --- |
| [Pair Pass 652390](https://beta.showpass.com/manage/events/qa-8575-pair-pass/ticket-types/) | 2-for-1 Pair Pass 1633715, 10 available, CAD 20 face value. Per-ticket collection off, no custom fields on parent. |
| [Preset 6655](https://beta.showpass.com/manage/events/qa-8575-pair-pass/packages/6655/) | Reopened with quantity 2 of the same GA ticket. Only collect attendee info for individual tickets on. Single barcode and redemption on any included item off. |
| [Guest Admission 652389](https://beta.showpass.com/manage/events/qa-8575-guest-admission/order-form/) | GA Guest Admission 1633714, inventory 20, CAD 20. Reopened after linking. Per-ticket collection on, package hiding and after-payment collection off. Required short text Guest code checked for GA Guest Admission. |

The signed-in Beta page showed CAD 30.31. Buy Tickets showed CAD 31.51 including CAD 11.51 fees before applicable taxes. Price difference unresolved. The quantity control showed 0, maximum 8. The existing cart showed 1 item before opening the picker. No items added or removed. Checkout **Not run**.

## Checkout run · December 31, 2026

**TC-01 · Blocked at selection, 14:49 CST.** Signed-in Beta Browser, 1786-Anime, Pair Pass 652390. Expected two packages. Buy Tickets reported incompatible cart items and kept the package quantity at zero. View Cart confirmed one pre-existing TA - FAN EXPO Cleveland Saturday Adult pass. The initial attempt preserved it. The Release Engineer and QA Lead approved v2 and conditional v3. Removal requires the user's explicit approval. Verify an empty cart before testing and after releasing test holds. No purchase.

**TC-01 retry · Passed.** On resuming, the cart was clear. The tester never removed the unrelated ticket. Buy Tickets showed quantity zero and Checkout disabled. Two Pair Passes produced four GA Guest Admission entries on Questions. Entered A1, B2, C3 and left Guest 4 blank. Review → Continue reopened the four entries in that order. Continue on Questions was disabled with other required contact fields also blank.

**TC-02 · Passed.** On Review, decreased the package quantity from two to one. Expected the first two guests to retain their answers. Review showed two GA admissions. Questions showed Guest 1 A1 and Guest 2 B2. Reload returned to Add-ons. Continued through Review and confirmed one package, two GA admissions and exactly the same two answers on Questions. Both inputs were required. Guest identity was checked by displayed order and distinct code.

**TC-03 · Passed.** Filled both guests' first name, last name, email and phone with fictional test values to enable Continue. Cleared A1 while B2 stayed filled. “This field is required” appeared under Guest 1 and Continue disabled. Restored A1 and Continue enabled. Repeated for Guest 2 with A1 intact and observed the same result. Restored B2.

**Cleanup · Passed.** Review → Remove confirmed one Pair Pass. A fresh checkout reload showed “Your cart is empty”. No payment or order. Evidence from visible Browser fields and controls. Beta build revision unverified.

## Original setup handoff

> For the authorized checkout run of [#8575](https://github.com/showpass/showpass-frontend/pull/8575), use signed-in Beta public checkout under 1786-Anime. Start with an isolated empty cart and preserve unrelated items. Open [QA 8575 – Pair Pass](https://beta.showpass.com/qa-8575-pair-pass/) → Buy Tickets. Select two 2-for-1 Pair Passes. Expect four GA Guest Admission guests with required Guest code fields. Record the guest order, enter distinct codes A1, B2 and C3 for the first three and leave the fourth blank. Return to Review, reduce two packages to one and reopen the questions. Compare the surviving two guests and their original answers before and after reload. Check that a blank required code prevents progression and restore it. Stop before payment. This setup request covered creation and publication only. Checkout needs its own run.
