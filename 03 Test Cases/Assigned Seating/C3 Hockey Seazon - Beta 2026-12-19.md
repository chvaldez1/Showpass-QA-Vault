# C3 Hockey Seazon · Beta · December 19, 2026

**Failed** — [BUG-01](#bug-01-widget-map-disappears-in-landscape) prevents seat selection on short landscape screens. Canvas #8387 was unchecked. Beta build unknown. Guest, 1859-qa-cad, Hockey Seazon 1 (651814 per fixture note), Dec 22 at 7 PM PT. QA Lead approved the scoped guest checks. Canvas2D was visible on both maps. Screenshots are in the browser conversation only.

## TC-01 Seat selection and price

1. Open [Hockey Seazon](https://beta.showpass.com/hockey-seazon/) → Buy Tickets → Dec 22. Close the quantity picker. Zoom and pan. Select Centre Ice N/7/7 and Warm-Up G/2/7. Repeat in the [direct widget](https://beta.showpass.com/widget/tickets/events/purchase/hockey-seazon/).
   **Expected and actual** — Both selections showed the same section, row and seat numbers. Public showed $57.89 + $72.51 including fees. Widget selected seats showed $45 + $58 base. Zoom returned toward the initial view during some checks. Stable targeting after zoom remains inconclusive.
2. Remove G/2/7 and continue. Open the checkout summary, then reopen the public cart for each reservation.
   **Expected and actual** — Each saved cart showed one N/7/7. Both checkout summaries showed one item, $45 base, $12.89 fees and $7.70 tax, $65.59 CAD total. Seat labels at Review remain unverified beyond guest identification.

## TC-02 Responsive layout

1. Resize both surfaces with both selections. Check the map area, selection count or seat details, and subtotal at widths 320, 375, 390, 430, 575, 576, 767, 768, 820, 844, 1023, 1024, 1199, 1200, 1366, 1439, 1440, 1599, 1600, 1719, 1720, 1879, 1880 and 1920 px. These are layout samples. Checkout was exercised on representative sizes.
   **Expected** — The buyer can see the map and review the selection. **Actual** — Both subtotals persisted across the widths. At 844 × 390 the public details scroller measured 22 px. The widget map and seat detail scroller collapsed. Portrait recovered.

### BUG-01 Widget map disappears in landscape

**Title** — Buyers cannot choose assigned seats in the Beta ticket widget on short landscape screens

1. Open the [Beta widget](https://beta.showpass.com/widget/tickets/events/purchase/hockey-seazon/) at 844 × 390. Select Hockey Seazon 1 and close the ticket options overlay.
2. Compare with 390 × 844. Select two seats on a larger screen and resize to 844 × 390 or 812 × 375.

**Expected** — I can see the rink and review or change my seats.

**Actual** — I saw the header and footer with no usable map. The map measured 544 × 0 and 512 × 0 respectively. With seats already selected, Continue stayed enabled while the seat details were hidden. I reproduced the empty map on a fresh 844 × 390 launch. At 390 × 844 the map recovered to 390 × 361. Direct widget in the Codex browser with pointer input. Cause and affected release unverified.

## TC-03 Best available and cleanup

1. Choose one End Zone ticket in the widget list and select K/6/1. Continue to the summary and check the saved cart.
   **Expected and actual** — One K/6/1 at $29 base, $10.91 fees and $5.42 taxes, $45.33 CAD total. No GA option appeared among the four ticket types.
2. Remove each test reservation before starting the next. Reopen the map and check the released seats.
   **Actual** — N/7/7 and K/6/1 were selectable again. Checkout showed “Your cart is empty.” Viewport reset and original listing restored. No purchase.

## Results

| Check | Status | Evidence |
| --- | --- | --- |
| [Seat and price](#tc-01-seat-selection-and-price) | Partial | Cart identity and checkout totals matched. Review seat labels unverified. |
| [Responsive layout](#tc-02-responsive-layout) | Failed | [BUG-01](#bug-01-widget-map-disappears-in-landscape) |
| [Best available and release](#tc-03-best-available-and-cleanup) | Passed | Guest cart and re-selection verified. |
| Independent seller conflict | Blocked | Beta Sell required login. No separate authenticated seller session. |
| Touch gestures | Not run | Browser provided pointer and viewport controls only. |
