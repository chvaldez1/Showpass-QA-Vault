---
title: Streaming QA Library
tags:
  - qa/test-cases
---

# Streaming QA Library

Event live-stream settings link a provider and selected Ticket Types to participant access. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Use the supported scoped Event, provider and controlled viewers with different ticket eligibility. Verify both the saved connection and who can reach the stream. The saved Dashboard cases below cover configuration and gates.

**Execution:** Not run. This guide uses a source-verified signed-in Web Public journey with two separate orders. The Organizer owns the Event setup. The Customer Tester verifies each order and view in its assigned account.

### Set up one Event and two different tickets

1. In an isolated test Organization, use **Manage Events** permission and ask the setup owner to confirm `is_virtual_experience_organizer` is on. Prepare a published, non-recurring General Admission Event that the test accounts can buy from its public page. Use a single Event with no assigned seating. Under **Build → Events → All events**, open the Event and record its name, public link, start and end times, and timezone from **Manage → Basic info**. Keep the sale and viewing times convenient for the three observations below.
2. Under **Manage → Tickets**, verify there are two regular Ticket Types on sale, each with at least one unit available. Use distinct names, such as `QA Stream Access` and `QA Admission Only`, and record them along with their prices. Ask the setup owner for an approved test video ID and confirmation that the provider allows embedding it on the approved test host. For this recipe use a prerecorded Vimeo clip with a recognizable title or card, restricted to approved test access. Use its recorded identifying text as the playback check. Keep any private video URLs out of the run evidence.
3. In the same Event, open **Settings → Live stream**. Use these values under **Live stream connection**.

   | Control | Value |
   | --- | --- |
   | **Provider** | **Vimeo - player.vimeo.com/video/ID** |
   | **Video ID** | ID for the approved clip from the setup owner |
   | **Allowed ticket types** | Select only `QA Stream Access`. Leave `QA Admission Only` unselected. |

4. Select **Save** and wait for **Live stream settings saved.** Leave and reopen **Live stream**. Verify the same provider, video ID and exact allowed ticket selection. The Event and Ticket Types already exist. Saving attaches the stream configuration to that Event. A later checkout creates each order. If the page is absent, check the Event and Organization setup with the setup owner. Use [SPT-5726](https://app.qase.io/case/SPT-5726) when intentionally testing the disabled Organization or recurring Event gate.

### Follow both orders to the Showpass viewer

1. Use two separate signed-in test browser sessions. As Customer A, buy exactly one `QA Stream Access` ticket from the Event’s public page. As Customer B, buy exactly one `QA Admission Only` ticket from the same page. Use the approved test payment method. Confirm each purchase once and record both order references and each issued Ticket Type. Complete any required post-purchase steps before testing playback.
2. In Customer A’s session, use **View order** from checkout confirmation or open **Orders → My Orders** and select A’s recorded order. Verify **Order Options → Watch livestream** is offered for the one eligible Event. Select it. The new Showpass tab uses the same Event’s slug in its `stream` parameter. Confirm the intended Event and the approved clip title or visible marker during the agreed viewing window. If the order contains several eligible events in a separate test, use **Watch livestreams**, then choose **Watch livestream** beside the exact Event in the chooser.
3. In Customer B’s separate session, reopen B’s purchase through **View order** or **Orders → My Orders**. Verify the Watch action is absent for the disallowed ticket. For the approved direct-entry check, use the Showpass `/sessions/join?stream=<event-slug>` address from A’s Watch action on the same test host. Keep only the Event slug in the query when opening it as B. Confirm Showpass denies entry before exposing the provider or the clip. Keep private receipt links, credentials, provider URLs and barcodes out of records. If the viewer only shows an error with no clear indication of denied access, record the direct-entry check as inconclusive and keep the separate Watch action result.

### Check the schedule and playback separately

Use the Event start and end times recorded in Dashboard and this fixture’s approved viewing window. Reopen the Showpass viewer for each check. Write down the check time, timezone, Event and account. Use an approved prerecorded clip throughout and leave broadcasting off.

| When | What to verify |
| --- | --- |
| At least 15 minutes before the Event starts | With A, check the Watch action and record the Showpass viewer’s actual pre-start state. Capture any message and whether the approved clip is already accessible. With B, verify the separate account still cannot see the provider content. |
| After the Event starts and before it ends | With A, open the exact Event from the paid order and play enough of the approved clip to identify its marker. With B, repeat the negative check in the same interval. |
| At least five minutes after the Event ends | Reopen rather than rely on an already-playing tab. With A, record whether the viewer closes, shows a finished state or permits replay. Check the result against a recorded test fixture policy if one exists. With B, confirm the provider content stays unavailable. |

Those offsets provide repeatable observation times. Neither the ticket authorization rule nor the order action defines an opening cutoff or a replay policy. If an entitled account reaches the correct Showpass viewer but the provider reports that the approved clip is unavailable, record the provider message and stop the playback check as blocked. Keep that evidence with the saved Event and order readback. After testing, close both viewer tabs and leave the isolated orders in place for the authorized cleanup. Restore settings only if the approved plan calls for it, then reopen **Live stream** to verify them.

## A guest connects the order before opening the livestream

A guest can pay for the stream-enabled ticket before linking the purchase to an account. The Showpass viewer checks for a paid eligible ticket owned by the signed-in user for the requested Event. Connecting the original purchase is the ownership change that lets the viewer find that ticket. [Buyer guide to livestream access](https://help.showpass.com/hc/en-us/articles/4412385657239-Ticket-Buyer-Guide-Accessing-a-Livestream-Event)

Use the two Ticket Types and approved provider clip from the setup above. Buy the stream-enabled ticket as a guest using Customer A’s controlled address. Keep its original transaction reference and issued ticket identity. In the purchase email, A selects **Connect Purchase**, signs in with the matching address and confirms the connection. Reopen **My Orders → Order Options → Watch livestream**. The order must have its original reference. A should now reach the approved clip. Confirm Customer B, who holds only regular admission for that Event, still has no Watch action.

For integration coverage, compare the same basket, invoice and issued ticket before and after the claim. The claiming account becomes their owner. A fresh stream-access lookup for A and the Event returns the configured provider and video ID. B’s lookup against that same Event returns HTTP 404. Also cover an eligible ticket with missing room configuration: the handler can return HTTP 200 with empty provider fields. The E2E playback assertion should require the intended clip marker. Opening a tab alone would miss this failure.

**Local evidence, not run.** At `web-app` `ee602aa231cb`, `TicketBasket._claim_once` in `apps/tickets/models/order_management/order_basket.py` associates the existing records with the account. `live_stream_access` in `apps/tickets/api/user_based/viewsets/ticket_items.py` checks owner, Event, paid state and the Ticket Type’s access setting before resolving the Room. At `showpass-frontend` `19ae62e87b5b`, `OrderOptionsList.web.tsx` supplies the Watch control and passes the Event slug into the viewer. [[03 Test Cases/Ticket Claims/Ticket Claims QA Library]]

## Connected features

- [[03 Test Cases/Events/05 Settings/04 Live stream]]
- [[03 Test Cases/Settings/Settings QA Library]]
- [[03 Test Cases/Ratings/Ratings QA Library]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-5724](https://app.qase.io/case/SPT-5724) · Dashboard - Events - Require connection details before saving a live stream
- [SPT-5725](https://app.qase.io/case/SPT-5725) · Dashboard - Events - Remove a live-stream connection by selecting None
- [SPT-5726](https://app.qase.io/case/SPT-5726) · Dashboard - Events - Block live-stream settings for unsupported organization or event
- [SPT-3291](https://app.qase.io/case/SPT-3291) · Core - Events - Purchase online event ticket and verify livestream access
- [SPT-4877](https://app.qase.io/case/SPT-4877) · Dashboard - Events - Configure one online event scenario

## Proof and sources

The read-only SPT snapshot retrieved 2,492 definitions on 2026-11-26. The five exact readbacks included setup, parameters and steps. SPT-5724 checks required input and saved baseline preservation, SPT-5725 checks clearing the connection, and SPT-5726 checks access to the configuration page. SPT-4877 checks online setup and the required room type. Its separate Session scenarios use an interactive room. SPT-3291 checks purchase, the visible access action and a permitted no-purchase comparison. Its saved rows cover WebPublic guest desktop and authenticated mobile, Widget guest desktop and mobile, and React Native Public authenticated mobile. The two independent paid orders, exact Event/clip playback and schedule observations above extend that baseline as guidance. Execution remains **Not run**.

- Backend `b8dcfa8726db12b759e7960f07455c2e7b8fa8b7` checks the signed-in owner, Event, paid ticket status and ticket-type access flag before returning the Event’s saved provider and video ID. The endpoint does not impose a showtime cutoff. The configuration requires a **Live Stream** room for a livestream Event. [Ticket access rule](<../../../web-app/apps/tickets/api/user_based/viewsets/ticket_items.py#L115>) · [Room validation](<../../../web-app/apps/tickets/api/venue_based/serializers/events.py#L1585>) · [Provider choices](<../../../web-app/apps/streaming/constants.py#L76>)
- Frontend `5867dd39dcde15e7424625faee03d583860ab437` saves the selected provider and video ID against the Event and marks only the selected Ticket Types. The signed-in **View order** opens the buyer’s order. The Watch action opens the Showpass viewer using that Event slug. The timing and playback behavior inside the viewer remains to be observed on the chosen test build. [Dashboard controls](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/live-stream/hooks/useEventLiveStreamFormFields.ts#L16>) · [Saved settings](<../../../showpass-frontend/packages/core/src/app-contexts/dashboard/features/events/live-stream/utils/event-live-stream.ts#L45>) · [View order](<../../../showpass-frontend/packages/core/src/app-contexts/public/shared/checkout/components/confirmation/OrderStatusButtons/ViewOrderButton/ViewOrderButton.web.tsx#L53>) · [Watch action and viewer handoff](<../../../showpass-frontend/packages/core/src/app-contexts/user/features/account/features/my-orders/ui/components/OrderOptionsList.web.tsx#L108>)
