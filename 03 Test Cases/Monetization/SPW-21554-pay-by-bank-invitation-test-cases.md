---
title: Pay by Bank Invitation Test Cases
jira: SPW-21554
status: Draft
tags:
  - qa/test-cases
  - dashboard
  - payment
---

# Pay by Bank Invitation Test Cases

**Proposed new Qase suite** · Dashboard → Pay by Bank Invitation. Local draft. All cases are **Not run**.

[SPW-21554 — Show the Pay by Bank pop-up to eligible organizer admins](https://showpass.atlassian.net/browse/SPW-21554) · Beta QA · Medium · Jira returned zero comments at intake.

## Testing intent

An eligible Owner or All Access employee can turn on Pay by Bank for the selected Organization. Customers can then use the option at eligible checkouts. Staff without the required access and other Organizations should be unaffected. An Organizer who dismisses the pop-up gets up to four invitations on their own schedule, even if a reply is lost or they open it manually.

**Priority** · Payment option availability and Organizer permissions come first, followed by save recovery and reminder limits. The assigned Organizer Tester owns the Dashboard cases. The supporting Customer Tester receives the same existing Event and its Organization ID, then creates a fresh Customer basket after the Organization setting is saved. The check observes available payment methods before any purchase. Keep the Event ID, payment Organization ID and basket reference for each comparison.

**Surface** · English desktop Dashboard landing page, with the **Dashboard** navigation item available for each test employment. The checkout comparison uses public desktop web. The separate Domo banner placement, Payment methods page, bank authorization, and payment settlement are outside this ticket's draft. The manual pop-up behavior is in scope and requires an available entry point. [[03 Test Cases/Monetization/manage-dashboard-test-case|Related Dashboard landing page case]]

## Proof targets

| Jira behavior | Draft coverage | Required proof |
| --- | --- | --- |
| 1 · Owner, All Access, staff and selected Organization, including Domo | TC-1, TC-2, TC-3 | First eligible landing visit, matched denied controls, and role change using the Organization selector. |
| 2 · Enable for the Organization, downstream option, repeat and failure | TC-4, TC-5, TC-6 | Fresh saved ON and other Organization OFF, fresh eligible admin suppressed, current and newly created Event checkouts, an error before save followed by retry, and one committed transition after a stale second click. Showpass Admin reflection requires a user-supplied saved value. |
| 3 · Seven days, four openings, every named dismissal and lost reply | TC-7, TC-8, TC-9 | Server UTC boundary, successful fourth opening and suppressed fifth, independent user and Organization schedules, and same opening recovered on a new deadline. |
| 4 · Manual reopen without a reminder change | TC-10 | Pop-up opens during the wait and after the fourth opening. Attempt count and deadline are identical before and after. Blocked on the ordinary ticket build if the manual entry is absent. |
| 5 · Current Figma copy and layout | TC-1 | Capture the deployed pop-up and compare text, control wording and their placement with the linked design. |
| Conditional · Invitation withdrawn between opening and save | TC-11 | Setup already provisioned on an isolated fixture. Correct unavailable message and no opt-in. |
| Additional boundaries | Supporting evidence | Review backend authorization and command validation in source. A UI denial alone cannot establish server enforcement. Shared modal backdrop and keyboard behavior, responsive layout and broader PAD purchase coverage are deferred from this desktop draft. |

## Qase-ready cases

### TC-1: Dashboard - Pay by Bank - Show the invitation to an eligible admin

**Title:** Dashboard - Pay by Bank - Show the invitation to an eligible admin

**Description:** Verify an Owner or All Access employee sees the Pay by Bank pop-up on their first eligible Dashboard visit and that the pop-up wording and layout match the current design.

| AdminSetup | Assigned account and Organization |
| --- | --- |
| OwnerWithoutDomo | Owner on an Organization without a Domo dashboard. |
| OwnerWithDomo | Owner with access to **Advanced analytics dashboard**. |
| AllAccessWithDomo | All Access employee with access to **Advanced analytics dashboard**. |

Run all three setups.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use the assigned English Beta Dashboard and a fresh login. Get the assigned Organization name and ID, account, and role from the run owner. The Organization is in the invitation rollout, has never enabled Pay by Bank, and is eligible to turn it on. The account has zero automatic invitations for this Organization.
- For each Domo setup, the assigned account can already see **Advanced analytics dashboard** for its Organization. Use a distinct account and Organization pair for each setup.
- Use the [approved desktop pop-up design](https://www.figma.com/design/nVLWDddRozStD48zZn2ltD/PAD-gtm-drivers?node-id=12-963) for the comparison. If it is unavailable, record the opening and mark the design comparison blocked.

**Parameters:**
AdminSetup: OwnerWithoutDomo, OwnerWithDomo, AllAccessWithDomo

**Tags:** dashboard, payment, login

**Postconditions:**

Record the Organization ID, account reference, and screenshot. Close the pop-up with **Remind me later**. One invitation has been used for this account and Organization.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the assigned account. Use the Organization name in the sidebar to confirm the assigned Organization, then select **Dashboard** if the landing page has not opened. | Admin setup | After the page loads, the Pay by Bank pop-up opens without a click. |
| Compare the pop-up against the design. Check the heading, introductory paragraph, three benefits, artwork placement, close X, both buttons and Canada footnote. | Figma desktop frame | The title is “Give your customers another way to pay!” The introduction starts “Enable Pay by Bank at checkout for customers” and the first benefit uses “Nearly 30%”. Copy and buttons sit left, artwork sits right, and X is at the top right. The buttons read **Enable Pay by Bank** and **Remind me later**. Flag any copy or layout mismatch against the frame. |
| Select **Remind me later**. | | The pop-up closes and the Dashboard remains usable. In the Domo run, the **Advanced analytics dashboard** is available behind it. |

### TC-2: Dashboard - Pay by Bank - Check permissions at the selected Organization

**Title:** Dashboard - Pay by Bank - Check permissions at the selected Organization

**Description:** Verify the same employee receives the invitation where they have All Access and does not receive it where they are restricted staff. This checks that invitation authorization follows the selected Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use an assigned English Beta account with **All Access** at Organization A and a restricted staff role with access to the **Dashboard** page at Organization B. Start signed out with B selected for the next login, as confirmed by the run owner.
- Both Organizations are in the rollout, eligible to enable Pay by Bank, have never enabled it, and have zero invitations for this account. Confirm which is A and B by name and ID. Use an A/B pair with distinguishable names.

**Tags:** dashboard, employee-permissions, payment

**Postconditions:**

Save screenshots with the Organization names and pop-up state. Leave both Organizations off. The allowed invitation at A uses one attempt.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in and open **Dashboard** while B is selected. Wait for the page to finish loading. | Organization B | B is active and the Pay by Bank pop-up stays closed. |
| Click the current Organization name in the sidebar, choose A, and stay on **Dashboard**. | Organization A | A is active and the Pay by Bank pop-up opens. |
| Click the close X. Use the Organization selector to return to B and let **Dashboard** load. | Organization B | B is active and the pop-up stays closed. |

### TC-3: Dashboard - Pay by Bank - Suppress the invitation for an ineligible Organization

**Title:** Dashboard - Pay by Bank - Suppress the invitation for an ineligible Organization

**Description:** Verify an Owner does not receive the invitation when the Organization is outside the rollout, already enabled, or was enabled and then explicitly excluded upon disablement.

| OrganizationSetup | Target Organization |
| --- | --- |
| OutsideRollout | Outside the invitation rollout, never enabled. |
| AlreadyEnabled | In the rollout, Pay by Bank on. |
| PreviouslyDisabled | In the rollout, turned off with an explicit Organization exclusion. |

Run all three setups.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use an assigned Owner login for an eligible Control Organization in English Beta. Control is in rollout, Pay by Bank has never been enabled, and the Owner has zero previous openings.
- For the selected setup, get the exact Target Organization name and ID and have the run owner confirm its saved eligibility below. Use a Target Owner with zero previous openings and access to **Dashboard**. Use a fresh Control account/Organization pair for each run.
- **Outside rollout** · Target is outside the invitation rollout and has never been enabled.
- **Already enabled** · Target is in the rollout and Pay by Bank is on.
- **Previously disabled** · Target is in the rollout. Pay by Bank was enabled and later turned off, leaving an explicit Organization exclusion. Use an existing fixture. If unavailable, mark this run blocked.

**Parameters:**
OrganizationSetup: OutsideRollout, AlreadyEnabled, PreviouslyDisabled

**Tags:** dashboard, payment, login

**Postconditions:**

Record both Organizations' IDs, eligibility evidence and pop-up state. Dismiss the Control invitation. Retain the assigned settings.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Start a fresh Owner session on **Dashboard** for Control. Wait for the page to finish loading. Dismiss the pop-up using **Remind me later**. | Control Organization | The pop-up opens and can be dismissed. |
| Start a separate fresh Owner session on **Dashboard** for Target. Wait for the page to finish loading. | Selected Organization setup | The assigned Target is active and the Pay by Bank pop-up stays closed. |

### TC-4: Dashboard - Pay by Bank - Enable checkout for the selected Organization

**Title:** Dashboard - Pay by Bank - Enable checkout for the selected Organization

**Description:** Verify a clean enablement persists for the Organizer, stops invitations for another eligible admin, and makes Pre-Authorized Debit available on a current Event and a newly created Event. A separate Organization protects against an unintended rollout.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Preconditions:**

- Use the assigned isolated Beta Organization A. Confirm with the run owner that it is in the invitation rollout, has never enabled Pay by Bank, and can enable it. Use an eligible Owner with zero prior invitations and an All Access employee who has never opened this Organization's pop-up. The latter needs a fresh session after the save.
- Arrange with the run owner to create the approved new test Event **after** enablement. Get each Event ID and public link. Use approved test listings with the default **Find Tickets** button. Each Event has one on-sale **General Admission** Ticket Type at **CAD 80** with digital delivery. Use fixtures without required checkout questions, add-ons, custom terms, consents or Refund Protection. Use a CAD Stripe gateway with redirect payment methods available. All Event starts are more than **14 days** away at checkout. Obtain a saved OFF read for both Organizations before the first checkout.
- Use a signed-in public test Customer whose account has a valid name, email and phone, with no saved bank account or special payment flag. Start with an empty cart for each read and load each Event from its public link in a new page. For each captured Payment screen, record the Event name, Event ID and capture time. The run owner supplies a permitted checkout readback keyed to that Event, Customer and capture time, with its basket reference and payment Organization ID. Match the payment Organization to the fixture table before using the payment screen as proof. Record the comparison as blocked if that match cannot be established or **Payment** never shows the card option. Stop before submitting payment.

| Event | Organization | State |
| --- | --- | --- |
| Existing Event | A | On sale before the save. |
| New Event | A | Created after the save and made available through the approved test listing. |
| Control Event | B | On sale at a separate Organization confirmed Pay by Bank off. Match A's CAD Stripe and redirect setup, ticket quantity, price and Event-start window. Use B as the payment Organization. |

**Tags:** dashboard, payment, checkout

**Postconditions:**

Record the actor and Organization IDs, saved value, Event IDs, and payment screens with basket references. Leave the approved test Organization enabled for readback and let the fixture owner handle agreed cleanup. Leave the Customer cart empty. For the ticket's Showpass Admin reflection check, attach the user's saved ON readback for A, including Organization ID and UTC timestamp. Record that assertion as blocked if the user-supplied result is unavailable.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the test Customer, open the Existing Event's public link. Click **Find Tickets** if the ticket list is collapsed. Select one **General Admission** ticket and click **Checkout**. On **Review**, check the Event, quantity and CAD total, then click **Continue**. Check that **Your information** shows the assigned Customer's name, email and phone, then record **Payment** once the options load. | Existing Event | The basket has the intended Event, quantity of 1 and a total above CAD 60. A card option is available and **Pre-Authorized Debit** is absent. |
| In the checkout progress bar, choose **Review**, click **Remove** beside the test ticket, then click **Remove** in **Remove items from cart?**. | Cleanup after capturing each Payment screen | The test ticket is gone and the cart is empty. |
| Repeat the public checkout and cleanup for the Control Event. | Control Event | The separate B basket has one ticket for the Control Event, a total above CAD 60 and a card option. **Pre-Authorized Debit** is absent. The cart is empty after removal. |
| In the Beta Dashboard, sign in as the Owner, verify A in the sidebar and open **Dashboard**. Select **Enable Pay by Bank** in the pop-up. | Organization A | The pop-up closes and the Dashboard shows **Done** with “Pay by Bank is enabled for this organizer.” |
| Obtain the run owner's permitted fresh saved readback for A and B. Sign in to A's **Dashboard** as the assigned fresh All Access employee. | A and B IDs | A is enabled, B is off, and the pop-up stays closed on the fresh eligible admin's Dashboard. |
| After the run owner supplies the New Event's public link, repeat the public checkout path in fresh page loads for the Existing Event, New Event, and Control Event. Capture each **Payment** screen before repeating the **Review** and **Remove** cleanup. | One General Admission ticket per basket | **Pre-Authorized Debit** appears on both A baskets. Card remains available. B still offers card and does not offer **Pre-Authorized Debit**. The cart is empty after each removal. |

### TC-5: Dashboard - Pay by Bank - Retry after an enablement save fails

**Title:** Dashboard - Pay by Bank - Retry after an enablement save fails

**Description:** Verify a failed save leaves the Organization off, keeps the invitation open with an error and allows the same Organizer to retry successfully.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use an isolated Beta-equivalent test Organization in the rollout that has never enabled Pay by Bank and an assigned eligible Owner with zero previous openings. Record the Organization name and ID.
- Arrange a one-shot enablement failure with the run owner. It must return a transient server error **before the payment setting is saved**; arm it for the initial enable click and clear it before retry. The run owner can supply the fresh saved Pay by Bank value by Organization ID after each click. Mark this case blocked if the fault or readback is unavailable.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Attach the before/after saved values and screenshots. Leave the isolated fixture enabled for readback and use the run owner's agreed cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the Owner, confirm the assigned Organization, and open **Dashboard**. With the one-shot failure armed, click **Enable Pay by Bank**. | First enable attempt | The pop-up stays open and shows “Unable to enable Pay by Bank. Please try again.” The run owner's fresh readback shows off. |
| Have the run owner confirm the failure is cleared. Click **Enable Pay by Bank** again on the same pop-up. | Second enable attempt | The pop-up closes, the success toast appears, and the run owner's fresh readback shows on. |

### TC-6: Dashboard - Pay by Bank - Save once across two open invitations

**Title:** Dashboard - Pay by Bank - Save once across two open invitations

**Description:** Verify that two eligible admins acting on already-open invitations keep Pay by Bank enabled once for their shared Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use one isolated Beta Organization in rollout that has never enabled Pay by Bank. Assign an Owner and an All Access employee, each with zero prior openings. Use separate desktop browser profiles so both accounts stay signed in.
- The run owner can supply a fresh saved setting and fixture evidence for the Organization ID and both clicks. Start with zero committed transitions. Look for one committed enablement and one saved Organization enrollment after the second click. If the setting alone is available, record the once-only assertion as blocked.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Record the two actors and Organization ID, both responses, and the committed opt-in count. Retain the test setting for readback and use the agreed fixture cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in to the assigned Organization and open **Dashboard** in both profiles. Keep both pop-ups open before enabling. | Owner, All Access | Each eligible admin has an invitation for the same Organization. |
| In the Owner profile, click **Enable Pay by Bank** and obtain the run owner's fresh setting and opt-in count. | First request | The pop-up closes with confirmation, the Organization is on, and the recorded opt-in count is one. |
| In the All Access profile, click **Enable Pay by Bank** on the still-open pop-up. Obtain another fresh read for the same Organization. | Stale second invitation | The second pop-up closes without an error. The Organization is still on. The fixture evidence shows one saved enrollment for the Organization and one committed enablement across both clicks. |

### TC-7: Dashboard - Pay by Bank - Wait seven full days and stop after four invitations

**Title:** Dashboard - Pay by Bank - Wait seven full days and stop after four invitations

**Description:** Verify automatic reminders wait seven full days after each opening, count each opening once across three dismissal paths, and stop after the fourth.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use an English desktop account with Owner access at an isolated assigned Organizer in the rollout that has never enabled Pay by Bank. Confirm zero openings for this user and Organization. Use the same account throughout.
- Arrange a controllable server UTC clock with the run owner for the first deadline boundary. Hold the server at one second before due for the early fresh login and exactly at due for the eligible fresh login. For dated runs, use a server-timestamped login within five minutes after each due time for the reminder and cap checks. Mark the exact boundary blocked if either required instant cannot be verified. Obtain the server request UTC, opening time, automatic count and next automatic invitation time for this user and Organization at each checkpoint. Use fresh sign-ins.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Keep the Organization off. Record each opening, dismissal, next reminder UTC and the suppressed fifth opportunity. Keep the completed reminder history as evidence.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in and select **Dashboard** under the assigned Organization. When the invitation opens, click the X labelled **Close modal**. | Opening time T | The invitation closes. The count is 1 and the next invitation time is T + 7 days. |
| Use the Dashboard user menu and **Log Out**, then sign back in and load **Dashboard** at the early checkpoint. | First deadline minus one second, server UTC | The pop-up stays closed and the count stays at 1. |
| Start another fresh login at the deadline. On the opening, click **Remind me later**. | First deadline, server UTC | Opening 2 appears. After dismissing, the count stays at 2 and the saved next invitation date is seven days after opening 2. |
| Start a fresh login at or immediately after the second deadline. Once the pop-up is visible, close its browser tab. Within the wait, reopen the Dashboard, use the user menu and **Log Out**, then sign back in and open **Dashboard**. | Opening 3 | The pop-up was visible before closing. It stays closed on a fresh login within the wait. The count is 3, due seven days after opening 3. |
| Start a fresh login at or immediately after the third deadline and dismiss the next pop-up using **Remind me later**. | Opening 4 | A fourth pop-up appears. Dismissing leaves the count at 4, with the saved deadline seven days after opening 4 in UTC. |
| Start another fresh login at or after the deadline recorded from opening 4. | Fifth opportunity | The Dashboard loads without a pop-up. The count stays 4. |

### TC-8: Dashboard - Pay by Bank - Keep reminder history separate for each admin and Organization

**Title:** Dashboard - Pay by Bank - Keep reminder history separate for each admin and Organization

**Description:** Verify that an Owner waiting for a reminder does not suppress the invitation for another admin at the same Organization or for the same person at another Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use two English Beta Organizations, A and B, both in the rollout and never enabled. Employee 1 is an Owner or All Access employee in both. Employee 2 is an Owner or All Access employee in A. Use separate browser profiles for the employees.
- Get the names, IDs and fresh saved reminder evidence from the run owner. Employee 1 has one acknowledged opening in A and is still inside the seven-day wait. Employee 1 in B and Employee 2 in A have zero openings. Stay within Employee 1's wait in A for the entire check.

**Tags:** dashboard, payment, login

**Postconditions:**

Dismiss any pop-up with **Remind me later** and record the three user and Organization pairs. Leave both Organizations off.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as Employee 1 with A selected and open **Dashboard**. | Employee 1, Organization A | The Dashboard loads without a Pay by Bank pop-up. |
| Use A's Organization selector to switch to B on **Dashboard**. Dismiss the pop-up when it appears. | Employee 1, Organization B | B is selected and its first invitation appears. |
| In another profile, sign in as Employee 2 and open **Dashboard** at A. Dismiss the pop-up when it appears. | Employee 2, Organization A | A is selected and Employee 2's first invitation appears. |
| Start a fresh login as Employee 1 and open **Dashboard** at A while the original wait is active. Obtain the fresh count and deadline for this pair from the run owner. | Employee 1, Organization A | The pop-up still stays closed for this pair. Its count and saved deadline match the starting readback. |

### TC-9: Dashboard - Pay by Bank - Recover a lost automatic invitation without an extra attempt

**Title:** Dashboard - Pay by Bank - Recover a lost automatic invitation without an extra attempt

**Description:** Verify the browser can recover a claimed opening after its reply is lost and give the Organizer seven full days from recovery without spending another attempt.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use an isolated Beta-equivalent Organization in rollout with Pay by Bank never enabled, and an eligible Owner with no prior openings. Use an English desktop browser with writable storage.
- Arrange with the run owner for the first automatic request to reach and commit on the server while its original reply is dropped permanently before reaching the browser. Use a server UTC clock with distinct claim time T0 and recovery time T1, ideally one day apart. The run owner provides original and recovered opening references, saved counts and UTC deadlines. If this setup is unavailable, mark the recovery blocked.
- Keep the same browser profile and tab available for the reload. Keep its site storage intact.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Retain the reminder evidence and leave Pay by Bank off. Remove the test-only fault using the run owner's fixture procedure.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| With the fault armed, sign in as the Owner and open **Dashboard** at the assigned Organization. Ask the run owner to confirm the original opening and that its reply was discarded. | T0 | No invitation reaches the browser. The run owner confirms one committed opening and a deadline of T0 + 7 days. |
| After the run owner removes the one-shot fault and the server clock reaches T1, reload the same Dashboard tab. Ask the run owner to compare the recovered request with the first opening reference, then select **Remind me later**. | T1 later than T0 | The pop-up appears. The original opening reference and count of 1 are preserved. The deadline is now T1 + 7 days. |
| Start a fresh login at or after T0 + 7 days while still before T1 + 7 days. | Original deadline | The pop-up stays closed. The count remains 1. |
| Start a fresh login at or immediately after T1 + 7 days. | Recovered deadline | The pop-up opens as the second invitation. The run owner's fresh count is 2 with a new opening reference. |

### TC-10: Dashboard - Pay by Bank - Reopen manually without rescheduling automatic invitations

**Title:** Dashboard - Pay by Bank - Reopen manually without rescheduling automatic invitations

**Description:** Verify **Learn more** opens the existing Pay by Bank pop-up during the automatic wait and after the cap, without changing the count or reminder date.

| ReminderHistory | Starting state |
| --- | --- |
| Waiting | One prior opening and a future reminder date. |
| Capped | Four prior openings and the fourth reminder date has passed. |

Run both setups.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use an English Beta build that exposes **Learn more** on the Domo Dashboard banner, with an eligible Owner or All Access employee at an Organization in rollout that has never enabled Pay by Bank. If the banner link is unavailable, mark the manual Dashboard case blocked.
- Have the run owner supply the Organization ID, account reference, saved count and next automatic UTC date before the run. Use an assigned test pair for each start state. **Waiting** has one previous opening and a future reminder date. **Capped** has four openings and starts after the fourth reminder date.

**Parameters:**
ReminderHistory: Waiting, Capped

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Retain screenshots, the baseline and each saved read. Leave Pay by Bank off and keep the fixture's reminder history in place.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in and open **Dashboard** at the assigned Organization. Let the page finish loading. | Reminder history | The Pay by Bank pop-up stays closed. The Domo banner gives you **Learn more**. |
| Select **Learn more**. With the pop-up open, ask the run owner for a fresh reminder count and next automatic date for this account and Organization. | First manual opening | The pop-up shows **Enable Pay by Bank** and **Remind me later**. Both saved values match the starting read. |
| Click the close X and ask for the same read again. | After closing with X | The pop-up closes and both saved values still match. |
| Select **Learn more** again and ask for the same read while the pop-up remains open. | Second manual opening | The same pop-up reopens and both saved values still match. |
| Select **Remind me later** and ask for the same read again. | After choosing Remind me later | The pop-up closes and both saved values still match. |

### TC-11: Dashboard - Pay by Bank - Handle an invitation withdrawn before enablement

**Title:** Dashboard - Pay by Bank - Handle an invitation withdrawn before enablement

**Description:** Verify the Dashboard explains that an already-open invitation is unavailable when eligibility is withdrawn before the Organizer saves it.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- Use a dedicated approved Beta-equivalent fixture in rollout, Pay by Bank off and an eligible Owner with zero prior openings. The run owner needs an isolated fixture that can be withdrawn from the invitation rollout between opening and save. The employee stays Owner and Pay by Bank stays off. Have the run owner provide a fresh saved payment value for the Organization ID and the exact rollout state. Mark blocked if either proof is unavailable or if the fixture would require a shared rollout change.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Retain the message screenshot and saved off proof. The run owner handles the agreed isolated fixture cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the Owner, confirm the assigned Organization and open **Dashboard**. Leave the invitation open while the run owner confirms removal of this specific Organization from the invitation rollout with Owner access and Pay by Bank off. | Same Organization before and after withdrawal | The previously opened invitation is still visible in this session. |
| Click **Enable Pay by Bank** and obtain a fresh setting read from the run owner. | Withdrawn invitation | The modal closes and the Dashboard says “This Pay by Bank invitation is no longer available.” The saved setting remains off. |

## Sources and evidence limits

| Source | What changed in the draft |
| --- | --- |
| Backend `web-app` `81dbf90e5ea051f7e87a786cbda1235d69bed0d2`. `apps/venues/api/user_based/employment/viewsets.py:81–110`, `apps/venues/services/pay_by_bank/invitation.py:23–66`, `apps/venues/services/pay_by_bank/enablement.py:12–16,34–46` | The signed-in employee and selected Organization gate permissions. Rollout and payment availability gate opening. Saving enables the Organization once. Explicit exclusion suppresses invitations. Local source provides no standalone history lookup for an Organization whose exclusion has since been removed. |
| Backend `apps/venues/services/employment/campaign_reminder.py:12–31`, `apps/venues/tests/employment/test_pay_by_bank_invitation.py:42–72,100–219,221–302` | Count and deadline are keyed by admin, Organization and campaign. Seven days are measured from the successful claim or its recovery in server UTC. Existing assertions cover cooldown, recovery, permissions, repeat-safe enablement and conflicts. Test files were read as source evidence. |
| Frontend `showpass-frontend` `f43c49d0eab2fa3093ddbbd5738f2409dc73fc10`. Under `packages/core/src/app-contexts/dashboard/features/monetization/`, see `components/manage/ManageContent/ManageContent.web.tsx:142–158`, `ui/components/pay-by-bank/PayByBankInvitation.web.tsx:26–48,85–209`, `automatic-opening.ts:1–78`, and `PayByBankModal.web.tsx:207–307` in that pop-up directory. | The **Dashboard** mounts the invitation. The same modal supports manual opening through a caller, and this landing page does not supply the caller. A fresh login differs from reloading an acknowledged visit. The actual primary control is **Enable Pay by Bank**. Generic save failure and unavailable invitation have different outcomes. |
| Backend `apps/tickets/models/order_management/order_basket.py:726–739`, frontend `useAcssDebitEligibility.ts:19–72`, `usePaymentOptions.ts:131–147,323–340`, and `AcssDebitPaymentType.web.tsx:55–82` | The WebPublic proof uses the payment Organization, an eligible CAD Stripe basket, an Event more than ten days away and a new bank account option above the minimum total. The actual checkout method label is **Pre-Authorized Debit**. |
| Frontend `PayByBankInvitation.web.test.tsx:161–436` | Existing component cases assert per-login and cross-tab behavior, the late response during Organization switching, recovery, retry, dismissal and the manual opener via a harness. No CI or Beta execution result is established by the source. |
| [[02 Feature QA/Domain/Actors Channels and Controls|SP-ACTORS-CHANNELS-CONTROLS]] · [[02 Feature QA/Domain/Checkout and Payments|SP-CHECKOUT-PAYMENTS]] · [[00 Start Here/Showpass QA Handbook/Playbooks/12 Permissions Ownership and Authentication#Prepare a small permission scenario|Permissions setup]] · [[00 Start Here/Showpass QA Handbook/05 Failure and Recovery#Failure and recovery testing without unsafe experiments|Failure and recovery]] | Compare one person across Organizations, one fresh eligible admin after enablement, and control baskets. Distinguish failure before a commit from a reply lost after a commit. |
| [Jira-linked desktop Figma frame](https://www.figma.com/design/nVLWDddRozStD48zZn2ltD/PAD-gtm-drivers?node-id=12-963), node `12:963`, read through the Figma connector | The local modal intro begins “Enable Pay with your bank account” and uses “Nearly 3 in 10”. The Figma intro and statistic use the wording in TC-1. This is a design-to-source discrepancy. Beta copy and layout remain unobserved. |

## Minimum execution set and dependencies

Run all three TC-1 setups, TC-2, TC-3 for at least the already-enabled and outside-rollout controls, and TC-4 for clean permission and payment availability. Follow with TC-5–TC-9 for save, repeat, reminder isolation and lost reply. Run TC-10 when the manual link is available. TC-11 and the previously-disabled TC-3 branch need their specified isolated fixtures.

Ask the run owner for exact account and Organization IDs and any missing saved readings before the dependent steps. For invitation proof, the saved reminder record is the count plus `next_automatic_at` in UTC for the given user, Organization and `pay-by-bank-dashboard` campaign. For activation proof, capture the saved enabled value and, where required, committed opt-in count for the Organization. No one needs to change a shared flag to run these cases. Limit any Showpass Admin assertion to the user's supplied saved result.

Reuse backend and component coverage for server time and reply faults. A focused browser regression can assert the fresh second admin and public checkout handoff. Confirm product intent before expanding the prior-enablement case to Organizations whose explicit exclusion was removed.

## Draft review

**Owner** · Organizer Tester. **Supporting journey** · Customer checkout. **Execution** · Not run.

Backend and Frontend Master review led to separate proof for stale enablement, the withdrawn invitation, the original and recovered deadlines, a same-role Domo comparison and independent Customer baskets. The Release Engineer retained all five Jira criteria, with exact fixture dependencies for the manual link, fault injection, saved state and user-supplied Showpass Admin reflection.

Qase Police marked the revised fields ready after reviewing the design comparison, checkout readback and cleanup, server timing, and reminder readback during manual opening and dismissal. The maintained local Qase parser accepted 11 cases, 40 steps and three Single parameters.

**QA Lead · Ready to use as a written draft.** The independent sign-off covers the 11 cases and supporting evidence. The submitted note before this review entry had SHA-256 `e513f520ca52dad60e4cf80d46d0ab7f64d8442b221d9f7cd2a70a4f5a24f731`. The suite is proposed, Qase publication is pending, and every case remains **Not run**.
