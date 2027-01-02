# Hockey Seazon 2 · Real-time seating and Group Sales

## Overview

**Group Sales v3 · Passed through saved invoice 1067938.** The user unlocked the protected ticket. The earlier password finding was a test-input error and is withdrawn. Email receipt by the group remains unverified.

Beta, 1859-qa-cad, [Hockey Seazon 2](https://beta.showpass.com/manage/events/hockey-seazon-2/seating/) 652127, [January 1, 2027 at 7 PM PT](https://beta.showpass.com/hockey-seazon-2-26-12-24-21-2801/seating/). Visible Browser, December 31, 2026. Deployed revisions unverified.

## Plan v1

Engineering and QA Lead approved the isolated check. Use staff Box Office → Sell and an independent private buyer session. Watch the same seat for 15 seconds after each change without refresh. Check reconnect separately. Release only the test reservation. Inspect Group sale mode, ticket password, membership, guest validation and totals. Stop before sending or selling. Restore the starting empty cart and exit override.

## TC-01 · Map and badge

[Frontend #8582](https://github.com/showpass/showpass-frontend/pull/8582) removes the Live indicator and keeps the subscription. The Giants Stadium map summary showed 4,180 seats. Public End Zone quantity one returned Section K row 1 seat 1 at CAD 39.91 after entering K. Selection remained unreserved. Box Office showed the same recommendation, two sold and zero held on the date. Neither map showed the Live badge. Browser screenshots in the session transcript. This verifies presentation only.

## TC-02 · Live seat availability

**Partial.** The private buyer reported releasing K row 3 seat 16. Staff could select it again after re-entering K, which left automatic refresh unproven in that run.

1. Repeated with separate public and Box Office tabs in the same Browser session on dated Event 652130. Kept staff zoom fixed on K row 3 seat 16. Expected the colored seat to turn grey and return automatically. Public Continue started a one-item reservation. The same seat was grey in the staff capture about five seconds later. None of 22 recommendations included it.
2. Public Review → Remove → Remove. The buyer cart was empty and staff showed the colored seat again without refresh or re-entry. Release latency unverified. Before, held and released screenshots are in the Browser transcript.
3. Closed the staff map, reserved the same seat publicly and reopened the staff map for one End Zone ticket. All 23 fresh suggestions excluded the occupied seat. Removed it and verified the public cart was empty. Browser supports one session and no offline switch. Independent-session propagation and recovery after actual network loss remain unverified.

## TC-03 · Group Sales

[WebApp #13187](https://bitbucket.org/showpass/web-app/pull-requests/13187). Local SPW-21307 branches cover password validation and mixed baskets. Exact Bitbucket revision unverified. No 3,000-ticket load test planned.

**Partial.** Entered Group sale mode on an empty cart. Hockey Seazon membership picker displayed season 3, January 3, despite December dates in the description. Selected Centre Ice P row 9 seat 1. The membership alone totaled CAD 179.62.

1. January 1 Comp - Password required an access code. A masked placeholder copied from the parent field returned “Invalid password given” and the ticket stayed locked. Dated ticket 1633443 showed “No passwords added yet.” Successful unlock is blocked on this fixture. No access settings changed.
2. Added regular End Zone K row 3 seat 13. Expected both lines and their combined amount. Checkout showed one membership and one ticket. CAD 135 + 29 subtotal, 8.92 ticket fees, 26.08 service fees and 12.10 HST + 8.64 GST + 5.21 VAT matched CAD 224.95. Cost Breakdown capture in transcript.
3. The team question was optional. Parent Collect guest information per ticket and Require box office information collection were off. Required per-guest validation remains untested. Process Transaction was disabled with no group provided.

Exited override, removed the two named QA items and cleared search. Reload showed normal Sell, no cart total and disabled Continue. No sale, customer creation or message. QA Lead accepted partial results and cleanup.

## TC-04 · Saved settings and access retest v2

The user requested both changes and reuse of an existing group. Engineering and QA Lead reviewed the plan through checkout. Dated ticket and parent order-form changes remain on Beta.

1. In 1859-qa-cad → Build → All events → Hockey Seazon 2 → Order form, enable Collect guest information per ticket and Require box office information collection. Expected both to persist. Check save status returned “Order form saved” and both were checked and enabled after reload. Team remains optional.
2. Open the [January 1 Tickets page](https://beta.showpass.com/manage/events/hockey-seazon-2-26-12-24-21-2801/ticket-types/) → Comp - Password → Passwords. The Browser masked the parent ticket 1633440 code. I mistakenly copied the redaction placeholder to ticket 1633443. Matching masked readbacks did not verify the password.
3. Ordinary Box Office, Group Sales and public selection rejected the placeholder. These attempts do not test the correct code.

### BUG-01 — Withdrawn

Test input error. No Jira issue created. The user unlocked Group Sales with the actual code. See TC-06.

## TC-05 · Required guests and mixed checkout v2

1. Ordinary Box Office, two End Zone seats K row 11 seats 1–2, CAD 90.66. Expected two required guest forms. Leaving first name, last name, email and phone blank on each produced eight required errors on blur. Distinct synthetic details cleared all eight. Released both seats without submission.
2. Group sale override with existing qa membership group. The protected line was blocked, so the control used Centre Ice membership O row 6 seat 15 and two ordinary End Zone tickets K row 12 seats 9–10. Expected group-level contact only. No individual guest prompts appeared, consistent with BoxOfficeAdditionalInfo.web.tsx and order_items.py. All three items appeared.
3. Default total CAD 270.28 = 193.00 subtotal + 45.91 fees + 31.37 taxes. Cash total CAD 244.80 = 193.00 + 24.67 fees + 27.13 taxes. Process Transaction enabled. No paid substitute issued. Protected checkout, final order and delivery remain unrun. Removed all three QA lines. Reload showed empty cart, Search customer, no override and disabled Continue. Restored viewport. QA Lead accepted partial results.

## TC-06 · Protected mixed Group Sale v3

1. The user entered the correct code in Group sale mode. The Comp - Password quantity control appeared. I corrected the dated entry with the supplied code and observed “Ticket type passwords updated successfully”. The session was already unlocked. A fresh authorization after the correction was not tested.
2. Selected two January 1 Comp - Password tickets in O, row 8 seats 8 and 9, and one Hockey Seazon Centre Ice membership in P, row 8 seat 14. Expected the three items to remain together without individual guest prompts. Checkout matched. Used the authorized existing qa membership group with Cash, ticket delivery Email and receipt None.
3. CAD 135.00 + 6.05 ticket fee + 6.74 service fees + 9.87 HST + 7.05 GST + 1.35 VAT = 166.06. Cash due rounded to 166.05. Process Transaction returned “Purchase completed”. Sell returned to disabled Continue. In [Transactions](https://beta.showpass.com/manage/box-office/transactions/) → invoice 1067938 → More detail, the named group, two January 1 zero-dollar Comp - Password lines, one CAD 135 membership and CAD 166.06 net sales matched. Retained the authorized Beta sale. Inbox delivery and the 3,000-ticket workload were not tested.
