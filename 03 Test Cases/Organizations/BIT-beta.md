# Bandsintown integration handoff

Bandsintown (BIT) lists eligible Showpass Events and sends fans to Showpass to buy tickets. Cowboys Music Festival was noted as an interested client. [Bandsintown](https://www.bandsintown.com/)

**All three checks below must pass.** Use the same eligible Event to connect the API listing, real referral and paid order. Bandsintown has no Beta environment for this integration. Showpass Beta can verify our API output and simulate a tagged purchase with `?click_id=qa-bit-001`. The actual fee and referral need production evidence.

## 1. We collect the Bandsintown fee

**Pass when** the exact ticket line on a qualifying paid production order saves the expected positive BIT fee and the correct tax. Calculate both before paying using the live Organization’s rate card and applicable tax rate. Verify the Organizer’s earnings reflect the deduction and the buyer pays the usual total. Record the Order ID and saved amounts. [Checkout fee check · SPT-6042](https://app.qase.io/case/SPT-6042)

## 2. The Bandsintown API shows the right Events

**Pass when** the Showpass API that BIT pulls returns the eligible Event once, with the correct ID, date and ticket link. Follow `next` until it is empty to verify that a known ineligible Event, such as a Hidden Event, is absent. Expect the individual date’s ID and slug for recurring Events. The recurring parent and Attraction children should be absent. [Beta catalogue API](https://beta.showpass.com/api/public/events/bands-in-town/) · [Catalogue check · SPT-6046](https://app.qase.io/case/SPT-6046)

Start with **Integrations → Marketplace → Bandsintown** showing **Enabled** and a future, published **Music** or **Comedy** Event with public visibility, a named headliner and an eligible public Ticket Type. Check the production catalogue for the live Event used in checkout. Before paying, confirm its ID is also in the saved catalogue used for pricing, which can refresh at most once per hour when the API is requested.

## 3. The order actually came from Bandsintown

**Pass when** a real Bandsintown listing sends the buyer to the correct Showpass Event and the purchased ticket line saves `source = bandsintown` with the same `click_id` supplied by that link. Start in a fresh guest session and record the original listing, Showpass landing URL, click ID, Event ID and Order ID. [Referral capture check · SPT-6041](https://app.qase.io/case/SPT-6041)

Repeat from **Spotify** and **Apple Music** where ticket links are available. Keep each original listing and click path as proof of the starting provider. Expect BIT attribution when the route supplies a BIT click. A direct link without that click in a fresh session should leave the order without BIT attribution or a BIT fee.

## Quick fee lookup

Use the order environment’s approved read-only database. Replace `2023` with the Venue ID. Match `invoice_id` and `id` to the order’s numeric invoice and ticket line IDs. The `_stat` columns show the fee before tax, tax and total.

```sql
SELECT id,
       invoice_id,
       bit_charges,
       pre_tax_bit_charges_stat,
       bit_charges_tax_stat,
       bit_charges_stat
FROM financials_invoiceitem
WHERE venue_id = 2023
ORDER BY id DESC
LIMIT 10;
```

**Current evidence.** In Beta, Organization `1859` stayed enabled after reload. The tester’s SQL showed one order saved the simulated referral and a $0 BIT fee while its Event was absent from the saved catalogue. Full Qase runs and production checks are **Not run**. The Organizer Tester owns the catalogue and fee evidence. The Guest Tester owns the buyer journey.
