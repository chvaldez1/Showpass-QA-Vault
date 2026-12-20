# Regular hold links · #8382

On December 19, 2026 all three regular hold states passed in the signed-in public Beta checkout. Only the active link allowed checkout. No buyer links or customer identifiers are stored in this report.

## TC-01 · Active hold

In Beta Box Office for 1859-qa-cad, Sell showed QA Online Room Check Verified, December 27 at 9 PM EST. Online Admission was $0 with 2 sold, 0 held and 10 available. The cart was empty. The local component test opened checkout from an active regular hold.

Created QA Hold 8382 for one Online Admission without the complimentary override. Chose Not now for link delivery. The public link opened the matching ticket and enabled Checkout. Skipped add-ons and promotional subscriptions. The approved CA$0.00 order reached Order confirmed. Confirmation email delivery was not independently checked.

## TC-02 · Used hold

After checkout, returning to the original link should display “This hold link has already been used.” The local test simulated returning by remounting the component. It verified a fresh lookup, no restored basket and no checkout button. A separate test checked the same message with a simulated HTTP 410 response.

In the public Beta browser, Back returned to the hold page. Opening the original short link again in a fresh tab within five minutes produced the same already-used message. Neither view had a Checkout button. The seller's active hold search returned no match. Sell showed 3 sold, 0 held and 9 available. Exactly one new sale remained.

<a id="tc-03"></a>

## TC-03 · Expired hold

The local component displayed “This hold link has expired.” and omitted checkout for a simulated HTTP 410 response. The [prior expiry run](<Hold jobs 13062 - Beta 2026-12-19.md#tc-04>) verified inventory release but did not establish the buyer-facing response.

In this run, the original QA Hold 13062 link opened successfully on Beta. It showed “This hold link has expired.” and directed the buyer to contact the organizer. No Checkout button appeared.

## Results

Frontend revision 2717a7ffdf includes ac10ea45d6. Ran CheckoutHoldLinkReview.test.tsx and usePurchaseFlow.test.ts with Jest in band. All 41 tests across both suites passed. The backend responses were mocked.

| Link | Local frontend | Live Beta |
| --- | --- | --- |
| Active | Passed | Passed |
| Used | Passed | Passed on Back and in a fresh tab |
| Expired | Passed | Passed |
