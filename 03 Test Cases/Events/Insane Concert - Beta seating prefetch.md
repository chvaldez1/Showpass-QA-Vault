# Insane Concert seating prefetch · Quick QA

December 30, 2026, 11:55–11:57 CST · Beta · Guest · deployed revision unknown · [Insane Concert](https://beta.showpass.com/insane-concert/seating/) · Organization For System Gateway Payment Intent · [Earlier 20,700-seat fixture check](Insane%20Concert%20-%20Beta%20Draft.md#tc-12-expand-and-space-the-seating-map)

**Plan v1** received Release Engineer clearance and independent QA Lead approval. Use the existing visible Browser tab, reload seating, sweep sections, click the last section and simulate a failed hover if available. Restore connectivity and stop before seat selection.

<a id="tc-01"></a>

**TC-01 · Two seating request waves · Passed.** Buy Tickets opened seating. Reload showed Tickets and Continue at zero quantities opened TA Event for Very Large Seat Map. In the Playwright log, spaces/2298/, seat-permissions/v2/ and location-permissions/v2/ all started at 201 ms and finished at 344, 825 and 344 ms respectively. The dependent segments/ request ran from 344 to 461 ms. All four returned HTTP 200. Space 2298 reported 20,700 seats.

<a id="tc-02"></a>

**TC-02 · Final section reveals seats · Passed.** Expected the last hovered section to open on click. Swept the first three rows of the 18-section overview in alternating directions. The bottom right section of that sweep opened and showed SECTION 9, Row 3 CO 9, Seat 12, Early Entry $54.91. Three adjacent grids each showed 23 rows of 50 seats, exceeding 3,000 combined. Section 7 returned to overview during cropped captures but stayed open on full viewport retest with Row 3 CO 4, Seat 12. Visual evidence appears in the Browser session.

<a id="tc-03"></a>

**TC-03 · Hover prefetch and cache reuse · Passed for seat data.** During the nine-section sweep, only Section 1 (11278) was in flight for 2,310 ms. Section 9 (11289) started when Section 1 finished and returned HTTP 200 in 378 ms. The locations/ count stayed at two through the click, seat reveal and final readback. The log filtered for location calls in this comparison, so total browser traffic is unverified.

![[insane-concert-prefetch-2026-12-30/sweep.png]]
![[insane-concert-prefetch-2026-12-30/reveal.png]]

<a id="tc-04"></a>

**TC-04 · Failed hover and visible click retry · Passed.** Section 5 (11282) returned a simulated HTTP 500 on hover with no toast. Clicking issued a separate request that returned 500 and showed “Internal Server Error.” After removing the fault, clicking again returned 200 and revealed seats.

![[insane-concert-prefetch-2026-12-30/hover500.png]]
![[insane-concert-prefetch-2026-12-30/click500.png]]
![[insane-concert-prefetch-2026-12-30/recovery.png]]

**Plan v2 · Completed.** The user authorized visible Playwright on the same Beta event. Release Engineer and QA Lead approved the timing, delayed sweep, click, HTTP 500 and recovery checks. After the initial Cloudflare sign-in prompt, the [showpass-test-automation session](codex://threads/01a2c81b-91bc-75d0-a0c2-177a59684a41) completed the guest run. The log and screenshots from that session supply the network and recovery evidence.

**Finish** — Removed the local fault, verified recovery and closed Chromium. Zero seats selected.
