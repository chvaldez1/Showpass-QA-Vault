---
title: Pay by Bank Invitation Test Cases
jira: SPW-21554
status: Manual candidates published
tags:
  - qa/test-cases
  - dashboard
  - payment
---

# Pay by Bank Invitation Test Cases

**Qase** · Seven manual cases published in [SPT → PAD, suite 1273](https://app.qase.io/project/SPT?suite=1273). All cases are **Not run**.

[SPW-21554 — Show the Pay by Bank pop-up to eligible organizer admins](https://showpass.atlassian.net/browse/SPW-21554) · Jira status **Beta QA**

## Test setup

Use an approved environment where the employee can open **Dashboard**. Select the **Organization** in the sidebar. Record its name, Venue ID, employee role, effective invitation flag and saved Pay by Bank state. Get missing values from the run owner’s permitted readback by Venue ID. Mark the affected run blocked if a required value is unknown. Use isolated test Venues for saves and faults.

The invitation flag is `pay_by_bank_dashboard_invitation` at Venue scope. An **Owner** or **All Access** employee at the selected Venue can see the automatic modal when the flag is ON, Pay by Bank has never been enabled there, and the employee is due an invitation. Pay by Bank must be available to activate through `enable_acss_debit`, with no global block or Venue exclusion. Restricted staff, an active seven-day wait, or four prior automatic openings suppress the modal.

## Proof targets

| Jira behavior | Draft coverage | Required proof |
| --- | --- | --- |
| 1 · Visibility and permissions | TC-1–TC-3, TC-13 | Owner, All Access and restricted staff at the selected Venue, including Domo and a late reply during a Venue switch. |
| 2 · Enablement and retry | TC-4–TC-6, TC-14, TC-15 | Saved Venue state, eligible and ineligible checkouts, a fresh admin login, and retry before or after a committed save. |
| 3 · Automatic reminders | TC-7–TC-9 | Seven-day boundary, four openings, dismissal, employee–Venue isolation and lost reply recovery. |
| 4 · Manual reopen | TC-10 | Same count and deadline during the wait and after the cap. Requires **Learn more**. |
| 5 · Design | TC-1, TC-12 | Compare the English desktop modal with Figma. Check controls and artwork at desktop and phone widths. |
| Withdrawn invitation | TC-11 | Unavailable message and saved OFF state. |

Server authorization has source assertions. Purchase completion and a full keyboard or backdrop audit are outside these cases.

## Qase candidates

| Recommendation | Cases | Setup that affects execution |
| --- | --- | --- |
| Published manual cases | **TC-1–TC-4, TC-8, TC-12, TC-15** | TC-3’s previously disabled variant requires a saved Venue exclusion. TC-4 needs a permitted enablement readback and the user-supplied Showpass Admin result for that assertion. |
| Conditional manual Qase candidates | **TC-5, TC-10, TC-11** | Require a repeatable pre-save fault, the separate **Learn more** link with reminder evidence, or controlled Venue rollout withdrawal, respectively. |
| Automation or engineering-assisted proof first | **TC-6, TC-7, TC-9, TC-13, TC-14** | Require committed-save evidence, a controlled reminder clock, verified delayed delivery, or deliberate response loss. TC-7’s individual dismissal checks can run with saved early-wait evidence. |

### Saved Qase cases

Suite **1273** contained zero cases before creation and seven after. Readback matched the approved titles, descriptions, Platform/View tables, preconditions, postconditions, tags, 26 steps and both Single parameters.

The approved descriptive wording was saved and verified in SPT-6110, SPT-6111, SPT-6112, SPT-6113 and SPT-6115. Readback matched all 19 steps and the Single `OrganizationSetup` parameter in SPT-6111.

| Local case | Saved Qase case | Steps | Single parameter |
| --- | --- | ---: | --- |
| TC-1 | [SPT-6109](https://app.qase.io/case/SPT-6109) | 3 | `AdminSetup` |
| TC-2 | [SPT-6110](https://app.qase.io/case/SPT-6110) | 3 | — |
| TC-3 | [SPT-6111](https://app.qase.io/case/SPT-6111) | 2 | `OrganizationSetup` |
| TC-4 | [SPT-6112](https://app.qase.io/case/SPT-6112) | 6 | — |
| TC-8 | [SPT-6113](https://app.qase.io/case/SPT-6113) | 4 | — |
| TC-12 | [SPT-6114](https://app.qase.io/case/SPT-6114) | 4 | — |
| TC-15 | [SPT-6115](https://app.qase.io/case/SPT-6115) | 4 | — |

## Qase-ready cases

### TC-1: Dashboard - Pay by Bank - Show the invitation to an eligible admin

**Title:** Dashboard - Pay by Bank - Show the invitation to an eligible admin

**Description:** Verify an Owner or All Access employee sees the Pay by Bank pop-up on their first eligible Dashboard visit and that the pop-up wording and layout match the current design.

| AdminSetup | Employee and Venue |
| --- | --- |
| OwnerWithoutDomo | Owner at a Venue without a Domo dashboard. |
| OwnerWithDomo | Owner at a Venue with access to **Advanced analytics dashboard**. |
| AllAccessWithDomo | All Access employee at a Venue with access to **Advanced analytics dashboard**. |

Run all three setups.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use the Owner or All Access setup in `AdminSetup`, with a fresh Dashboard login and zero prior automatic openings at the selected Venue.
- **Venue** · Use an active test Venue. Get the saved `pay_by_bank_dashboard_invitation` ON value from the run owner for its Venue ID. Pay by Bank has never been enabled, and activation is available with no global block or Venue exclusion.
- **Design** · Use English Dashboard and confirm the [Jira-linked desktop frame](https://www.figma.com/design/nVLWDddRozStD48zZn2ltD/PAD-gtm-drivers?node-id=12-963) is the approved reference for the candidate build. If the approved copy or English locale is unavailable, record visibility and mark copy comparison blocked. Use a fresh employee–Venue pair per setup.

**Parameters:**
AdminSetup: OwnerWithoutDomo, OwnerWithDomo, AllAccessWithDomo

**Tags:** dashboard, payment, login

**Postconditions:**

Record the Venue ID, employee reference and modal screenshot.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the test employee, confirm the selected Venue in the sidebar and open **Dashboard**. | Admin setup | After the page loads, the Pay by Bank pop-up opens without a click. |
| Compare the heading, intro, three benefits, artwork, buttons, close X and Canada footnote with the approved English Figma frame for the build. | Figma desktop frame | The copy, button labels and layout match the approved frame. Record the exact wording and location of any difference. |
| Select **Remind me later**. | | The pop-up closes and the Dashboard remains usable. In the Domo run, the **Advanced analytics dashboard** is available behind it. |

### TC-2: Dashboard - Pay by Bank - Check permissions at the selected Organization

**Title:** Dashboard - Pay by Bank - Check permissions at the selected Organization

**Description:** Verify the same employee receives the invitation where they have All Access and does not receive it where they are restricted staff. This checks that invitation authorization follows the selected Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use one employee account with **All Access** at one Venue and restricted staff access at another. Confirm the employee can open **Dashboard** at both. Start signed out with the restricted-access Venue selected for the next login.
- **Venues** · Both Venues must be active, with `pay_by_bank_dashboard_invitation` ON and Pay by Bank never enabled. Get a saved readback for each Venue ID confirming activation is available, with no global block or Venue exclusion. Confirm zero prior invitations for this employee at both.

**Tags:** dashboard, employee-permissions, payment

**Postconditions:**

Record each Venue’s name and ID, the employee’s role there, and whether the pop-up appeared. Capture the selected Venue name and open pop-up together. Leave Pay by Bank off at both Venues.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the employee and open **Dashboard** at the Venue where they have restricted staff access. Wait for the page to load. | | The restricted-access Venue is selected and the Pay by Bank pop-up stays hidden. |
| In the sidebar, click the current Organization name and select the Venue where the same employee has **All Access**. Stay on **Dashboard**. | Same signed-in employee | The Venue where the employee has **All Access** is selected and the Pay by Bank pop-up opens automatically. |
| Close the pop-up with X. Use the Organization selector to return to the Venue where the employee has restricted staff access. Wait for **Dashboard** to load. | Same signed-in employee | The restricted-access Venue is selected and the pop-up stays hidden. |

### TC-3: Dashboard - Pay by Bank - Suppress the invitation for an ineligible Organization

**Title:** Dashboard - Pay by Bank - Suppress the invitation for an ineligible Organization

**Description:** Verify an Owner does not receive the invitation when the Organization is outside the rollout, already enabled, or was enabled and then explicitly excluded upon disablement.

| OrganizationSetup | Invitation flag for the Venue under test | Saved Pay by Bank state for the Venue under test |
| --- | --- | --- |
| OutsideRollout | OFF | Never enabled and otherwise available to enable. |
| AlreadyEnabled | ON | Enabled. |
| PreviouslyDisabled | ON | Disabled with an explicit Venue exclusion. |

Run all three setups.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employees** · Use an Owner at each Venue. Start each check with a fresh Dashboard login and zero prior automatic openings for the Owner at that Venue.
- **Venue eligible for the invitation** · Use an active Venue with `pay_by_bank_dashboard_invitation` ON and Pay by Bank never enabled. Confirm activation is available, with no global block or Venue exclusion. Use a fresh Owner and eligible Venue pair for each run.
- **Venue expected to hide the invitation** · Use an active Venue with the saved flag and payment values for the selected `OrganizationSetup`. Get the invitation flag and payment state for both Venue IDs. Mark the run blocked if the required setup cannot be confirmed.

**Parameters:**
OrganizationSetup: OutsideRollout, AlreadyEnabled, PreviouslyDisabled

**Tags:** dashboard, payment, login

**Postconditions:**

Record both Venue IDs, saved eligibility and modal state.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the Owner at the Venue eligible for the invitation and open **Dashboard**. When the pop-up opens, select **Remind me later**. | Rollout flag ON, activation available, Pay by Bank never enabled | The pop-up opens automatically and closes when dismissed. |
| Start a separate fresh login as the Owner at the Venue that matches the selected `OrganizationSetup`. Open **Dashboard**. | Selected saved flag and Pay by Bank state | The selected Venue loads and the Pay by Bank pop-up stays hidden. |

### TC-4: Dashboard - Pay by Bank - Enable checkout for the selected Organization

**Title:** Dashboard - Pay by Bank - Enable checkout for the selected Organization

**Description:** Verify a clean enablement persists for the Organizer, stops invitations for another eligible admin, and makes Pre-Authorized Debit available on a current Event and a newly created Event. A separate Organization protects against an unintended rollout.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebPublic | Desktop |

**Preconditions:**

- **Employees** · At the Venue where you will enable Pay by Bank, use an Owner and a separate **All Access** employee. Both must have zero prior openings there. The Owner enables Pay by Bank. The All Access employee signs in after the save.
- **Venue where the Owner will enable Pay by Bank** · Use an approved isolated Venue with `pay_by_bank_dashboard_invitation` ON. Pay by Bank has never been enabled there, and activation is available with no global block or Venue exclusion.
- **Venue where Pay by Bank will stay off** · Use a separate Venue with comparable checkout settings. Get a saved OFF value for both Venue IDs before checkout.
- **Events** · Use the three Events below. Record each public link, purchase button and on-sale paid ticket type. Each checkout has one digital ticket, a total of **CAD 60 or more**, and an Event start **more than ten full days** away. Use the Venue’s CAD Stripe gateway and redirect-capable public checkout. Select Events without extra checkout questions, custom terms or consent steps, or Refund Protection.
- **Customer** · Use a test account with valid name, email and phone, no saved bank account and no payment override. Start each checkout on a fresh page with an empty cart.
- **Evidence** · Match each checkout capture to the run owner's permitted readback with basket reference, Event ID and payment Venue ID. Mark that comparison blocked if the match is unavailable or **Payment** never shows the card option. Stop before submitting payment.

| Event | Payment Venue | State |
| --- | --- | --- |
| Event already on sale | Venue where the Owner will enable Pay by Bank | On sale before the save. Check the same Event again after the save. |
| Event created after enablement | Venue where the Owner will enable Pay by Bank | Create after the save and make available on its approved public test listing. |
| Event at the Venue where Pay by Bank stays off | Separate Venue where Pay by Bank stays off | On sale and meets the same checkout eligibility conditions. |

**Tags:** dashboard, payment, checkout

**Postconditions:**

Keep the saved values, Event IDs and checkout captures. Leave the cart empty and retain the enabled Venue’s ON state for the agreed readback and cleanup. Attach the user-supplied Showpass Admin result for the Venue the Owner enabled, with its Venue ID, saved ON value and UTC timestamp. Mark that assertion blocked if the result is unavailable.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in on the public site as the Customer with no saved bank account. Open the public link for the Event already on sale at the Venue where the Owner will enable Pay by Bank. Use the purchase button if needed and select one ticket. Select **Checkout**. Check the ticket and total on **Review**, select **Continue**, and complete **Your information** if prompted. Capture **Payment** after the options load. | One paid ticket, before enablement | The basket shows the intended Event, one ticket and a total of CAD 60 or more. Card is available and **Pre-Authorized Debit** is absent. |
| In the checkout progress bar, choose **Review**, click **Remove** beside the test ticket, then click **Remove** in **Remove items from cart?**. | Cleanup after capturing each Payment screen | The test ticket is gone and the cart is empty. |
| Repeat the public checkout and cart cleanup for the Event at the Venue where Pay by Bank will stay off. | One paid ticket at the separate Venue | The basket shows that Venue’s Event, one ticket, a total of CAD 60 or more and a card option. **Pre-Authorized Debit** is absent. The cart is empty after removal. |
| Sign in to **Dashboard** as the Owner at the Venue where you will enable Pay by Bank. Select **Enable** in the invitation. | | The pop-up closes and Dashboard confirms Pay by Bank is enabled for that Venue. |
| Get fresh saved Pay by Bank values by Venue ID. With the newly enabled Venue selected, open **Dashboard** in a fresh session as the separate **All Access** employee. | Enabled Venue and separate Venue where Pay by Bank stays off | Pay by Bank is on at the Venue the Owner enabled and off at the separate Venue. The fresh **All Access** employee sees no invitation at the enabled Venue. |
| Get the new Event’s public link and ID from the run owner after they create it at the enabled Venue. As the same Customer, repeat public checkout in fresh pages for the Event already on sale, the Event created after enablement, and the Event at the Venue where Pay by Bank stays off. Capture **Payment** and empty the cart after each checkout. | One paid ticket per basket | At the enabled Venue, the earlier and newly created Events both offer card and **Pre-Authorized Debit**. At the Venue where Pay by Bank stays off, card is still available and **Pre-Authorized Debit** stays hidden. The cart is empty after each removal. |

### TC-5: Dashboard - Pay by Bank - Retry after an enablement save fails

**Title:** Dashboard - Pay by Bank - Retry after an enablement save fails

**Description:** Verify a failed save leaves the Organization off, keeps the invitation open with an error and allows the same Organizer to retry successfully.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use an Owner at the selected Venue with zero prior openings.
- **Venue** · Use an approved isolated test Venue. Get the run owner’s `pay_by_bank_dashboard_invitation` ON value by Venue ID. Pay by Bank has never been enabled, with activation available and no global block or Venue exclusion.
- **Failure setup** · Use a one-time transient server error before the first enable request saves. Keep the Venue eligible and have the run owner clear the failure before retry. Obtain a fresh saved Pay by Bank value by Venue ID after each click. Mark blocked if the fault or readback is unavailable.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Attach the saved values and screenshots. Retain the test Venue’s ON state for the agreed readback and cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the Owner at the selected Venue and open **Dashboard**. With the failure armed, select **Enable**. | First enable attempt | The pop-up stays open with a save error. **Enable** becomes available to select again. Fresh readback shows Pay by Bank off for the Venue. |
| Have the run owner confirm the failure is cleared. Click **Enable** again on the same pop-up. | Second enable attempt | The pop-up closes, an enablement confirmation appears, and fresh readback shows Pay by Bank on. |

### TC-6: Dashboard - Pay by Bank - Save once across two open invitations

**Title:** Dashboard - Pay by Bank - Save once across two open invitations

**Description:** Verify that two eligible admins acting on already-open invitations keep Pay by Bank enabled once for their shared Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employees** · Use an Owner and an All Access employee at the same selected Venue, each with zero prior openings. Sign in using separate browser profiles.
- **Venue** · Use an approved isolated test Venue. Get the run owner’s `pay_by_bank_dashboard_invitation` ON value by Venue ID. Pay by Bank has never been enabled, with activation available and no global block or Venue exclusion.
- **Evidence** · Get the saved setting and count of committed enablements in the run window by Venue ID. Start with zero. After both clicks, verify one committed enablement and one entry for the Venue ID in the saved Pay by Bank enabled list. Mark once-only proof blocked if only ON can be verified.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Record both employee references, Venue ID, responses and committed count. Retain the test setting for readback and use the agreed fixture cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in to the selected Venue and open **Dashboard** in both profiles. Keep both pop-ups open before enabling. | Owner, All Access | Each eligible admin has an invitation for the same Organization. |
| In the Owner profile, click **Enable** and obtain the run owner's fresh setting and opt-in count. | First request | The pop-up closes with confirmation, the Organization is on, and the recorded opt-in count is one. |
| In the All Access profile, click **Enable** on the still-open pop-up. Obtain another fresh read for the same Organization. | Stale second invitation | The second pop-up closes without an error. Pay by Bank stays on. The Venue ID appears once in the saved enabled list, and the two clicks produce one committed enablement. |

### TC-7: Dashboard - Pay by Bank - Wait seven full days and stop after four invitations

**Title:** Dashboard - Pay by Bank - Wait seven full days and stop after four invitations

**Description:** Verify automatic reminders wait seven full days after each opening, count each opening once across three dismissal paths, and stop after the fourth.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use the same Owner throughout. Confirm zero automatic openings for this user at the selected Venue.
- **Venue** · Use an active test Venue. Get the run owner’s `pay_by_bank_dashboard_invitation` ON value by Venue ID. Pay by Bank has never been enabled, with activation available and no global block or Venue exclusion.
- **Timing evidence** · After each opening renders and before dismissing it, get the server opening time, saved count, next reminder time and Pay by Bank state by employee and Venue ID. Get fresh values after each early login. Use the server UTC time of the automatic invitation check to judge timing. For the exact boundary, hold the server at one second before due and then exactly at due. With real elapsed time, record the actual check times and mark the exact boundary blocked if either instant cannot be verified.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Leave Pay by Bank off. Record each opening, dismissal, next reminder UTC and suppressed fifth opportunity.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in and open **Dashboard** at the selected Venue. Wait for the invitation to finish opening, record the saved values, then click X (**Close modal**). | Opening 1 | The invitation closes. The saved count is 1, the deadline is seven days after opening, and Pay by Bank is off. |
| Use the user menu and **Log Out**, then sign back in and open **Dashboard** before the first deadline. Get fresh saved values. | For the exact check, one second before due in server UTC. | The pop-up stays hidden. The count is 1, the deadline is unchanged, and Pay by Bank is off. |
| Sign in again at the first deadline or the first opportunity after it. When the invitation finishes opening, record the saved values and select **Remind me later**. | Opening 2. For the exact check, use the first deadline in server UTC. | Opening 2 appears and closes on dismissal. The saved count is 2, the deadline is seven days after opening, and Pay by Bank is off. |
| Use **Log Out**, sign back in and open **Dashboard** before the second deadline. Get fresh saved values. | Early login after **Remind me later** | The pop-up stays hidden. The count is 2, the deadline is unchanged, and Pay by Bank is off. |
| Sign in at or after the second deadline. Wait for the third invitation to finish opening, record the saved values, then close its tab. During the wait, reopen Dashboard, use **Log Out**, sign back in and get fresh saved values. | Opening 3 and early login after closing the tab | Opening 3 appears and sets a deadline seven days later. The pop-up stays hidden on the fresh early login. The count is 3, the deadline is unchanged, and Pay by Bank is off. |
| Sign in at or after the third deadline. Record the fourth opening's saved values and select **Remind me later**. | Opening 4 | The fourth pop-up appears and closes on dismissal. The count is 4, the deadline is seven days after opening, and Pay by Bank is off. |
| Use **Log Out**, sign back in and open **Dashboard** before the fourth deadline. Get fresh saved values. | Early login after the fourth dismissal | The pop-up stays hidden. The count is 4, the deadline is unchanged, and Pay by Bank is off. |
| Start another fresh login at or after the fourth deadline. Get fresh saved values. | Fifth opportunity | The pop-up stays hidden. The count is 4, the deadline is unchanged, and Pay by Bank is off. |

### TC-8: Dashboard - Pay by Bank - Keep reminder history separate for each admin and Organization

**Title:** Dashboard - Pay by Bank - Keep reminder history separate for each admin and Organization

**Description:** Verify that an eligible admin waiting for a reminder does not suppress the invitation for another admin at the same Organization or for the same person at another Organization.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Admin waiting for a reminder** · Use an Owner or **All Access** employee who has seen one invitation at one Venue and is still within the seven-day wait there. The same employee is an Owner or has All Access at another Venue and has never seen an invitation there. Finish the check before their original reminder comes due.
- **Second admin at the Venue with the pending reminder** · Use an Owner or **All Access** employee with zero prior openings there. Use a separate browser profile so both employees can stay signed in.
- **Venues** · Use two active test Venues with `pay_by_bank_dashboard_invitation` ON. Both have never enabled Pay by Bank, with activation available and no global block or Venue exclusion. Get the saved flag values by Venue ID.
- **Reminder history** · Get the saved count and next reminder time for all three employee and Venue pairs. The waiting admin has one saved opening at the Venue where they saw the pop-up, and the deadline is still ahead. They have zero saved openings at their other Venue. The second admin has zero saved openings at the Venue where the first admin is waiting.

**Tags:** dashboard, payment, login

**Postconditions:**

Record the three employee–Venue pairs and their reminder results. Leave Pay by Bank off at both Venues.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the admin waiting for a reminder. Open **Dashboard** at the Venue where that admin already saw an invitation. | Inside the original seven-day wait | Dashboard loads and the Pay by Bank pop-up stays hidden. |
| In the sidebar, select the other Venue where the same admin has never seen an invitation. Dismiss the pop-up when it opens. | Same employee at their other Venue | The other Venue is selected and the admin’s first invitation for that Venue opens. |
| In the separate browser profile, sign in as the second admin. Open **Dashboard** at the Venue where the first admin is still waiting. Dismiss the pop-up when it opens. | Different employee at the Venue where the first admin is waiting | The second admin’s first invitation opens. |
| Start a fresh login as the admin waiting for a reminder and open **Dashboard** at the Venue where they first saw the invitation. Get that employee’s fresh count and deadline for this Venue. | Inside the original seven-day wait | The pop-up stays hidden. The saved count of one and the deadline match the starting readback. |

### TC-9: Dashboard - Pay by Bank - Recover a lost automatic invitation without an extra attempt

**Title:** Dashboard - Pay by Bank - Recover a lost automatic invitation without an extra attempt

**Description:** Verify the browser can recover a claimed opening after its reply is lost and give the Organizer seven full days from recovery without spending another attempt.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use an Owner at the selected Venue with zero prior openings. Recover in the same browser profile and tab with writable site storage.
- **Venue** · Use an approved isolated test Venue. Get the run owner’s `pay_by_bank_dashboard_invitation` ON value by Venue ID. Pay by Bank has never been enabled, with activation available and no global block or Venue exclusion.
- **Lost reply** · The run owner can let the first opening save and permanently drop its reply. Recover it later, leaving enough time between the original opening and recovery to test between their two seven-day deadlines. Get both server UTC times, opening references, counts and deadlines from the run owner. Mark blocked if this setup is unavailable.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Retain the reminder evidence and leave Pay by Bank off. Confirm the run owner has cleared the test-only fault.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| With the fault armed, sign in as the Owner and open **Dashboard** at the selected Venue. Confirm the original opening saved and its reply was discarded. | Original server opening time | No invitation reaches the browser. The saved count is one and the deadline is seven days after the original opening. |
| After the run owner removes the one-shot fault, reload the same Dashboard tab at the later recovery time. Use the run owner’s readback to compare the recovered request with the original opening reference, then select **Remind me later**. | Later server recovery time | The pop-up appears. The saved readback shows the same opening reference, a count of one and a deadline seven days after recovery. |
| Start a fresh login at or after the original deadline and before the deadline set by recovery. | Between the two deadlines | The pop-up stays hidden and the count stays at one. |
| Start a fresh login at or immediately after the deadline set by recovery. | Seven days after recovery | The pop-up opens as the second invitation. Fresh readback shows a count of two and a new opening reference. |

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

- **Employee** · Use an Owner or All Access employee for each `ReminderHistory` setup at the selected Venue.
- **Venue** · Use an active test Venue. Get the run owner’s `pay_by_bank_dashboard_invitation` ON value by Venue ID. Pay by Bank has never been enabled, with activation available and no global block or Venue exclusion. Mark blocked if the Pay by Bank **Learn more** link is unavailable.
- **Evidence** · Get the saved automatic count and next reminder UTC for the employee–Venue pair before signing in. Match the values to `ReminderHistory`. For `Waiting`, finish before the saved reminder is due.

**Parameters:**
ReminderHistory: Waiting, Capped

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Retain screenshots, the baseline and each saved read. Leave Pay by Bank off and keep the fixture's reminder history in place.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in and open **Dashboard** at the selected Venue. Find the banner that offers Pay by Bank. | Reminder history | The pop-up stays closed and the banner shows **Learn more**. |
| Select **Learn more** on the Pay by Bank banner. With the pop-up open, get the fresh reminder count and next automatic date for this employee and Venue. | First manual opening | The pop-up shows **Enable** and **Remind me later**. Both saved values match the starting read. |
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

- **Employee** · Use an Owner at the selected Venue with zero prior openings. Keep Owner access through the save attempt.
- **Venue** · Use an approved isolated test Venue. Get the run owner’s `pay_by_bank_dashboard_invitation` ON value by Venue ID. Pay by Bank has never been enabled, with activation available and no global block or Venue exclusion.
- **Withdrawal** · The run owner can withdraw just this Venue from the invitation rollout while the modal is open. Get the rollout state and fresh saved Pay by Bank value for its Venue ID. Mark blocked if evidence is unavailable or withdrawal would require changing a shared setting.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Retain the message screenshot and saved off proof. The run owner handles the agreed isolated fixture cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in as the Owner, confirm the selected Venue and open **Dashboard**. Leave the invitation open while the run owner confirms removal of this Venue from the invitation rollout with Owner access and Pay by Bank off. | Same Venue before and after withdrawal | The previously opened invitation is still visible in this session. |
| Click **Enable** and obtain a fresh setting read from the run owner. | Withdrawn invitation | The modal closes and the Dashboard reports that the Pay by Bank invitation is no longer available. The saved setting remains off. |

### TC-12: Dashboard - Pay by Bank - Keep the pop-up usable at desktop and phone widths

**Title:** Dashboard - Pay by Bank - Keep the pop-up usable at desktop and phone widths

**Description:** Verify the Dashboard pop-up fits the viewport, plays its artwork with normal motion, and shows static artwork with reduced motion. Both layouts keep the pop-up controls reachable.

| Viewport | Setup | Expected layout |
| --- | --- | --- |
| Desktop | Desktop-sized web viewport, for example 1280 × 800 CSS pixels. | Copy and buttons on the left, artwork on the right, buttons side by side. |
| MobileWeb | Phone-sized web viewport in portrait, for example 390 × 844 CSS pixels. | Artwork above the copy, buttons stacked, and the footer stays reachable when the modal content scrolls. |

Repeat the steps at both widths. Record the viewport width and height for each run.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| Dashboard | Mobile |

**Preconditions:**

- **Employee** · Use an Owner or All Access employee with a fresh Dashboard login and zero prior openings at the selected Venue. Use a fresh employee–Venue pair for each viewport.
- **Venue** · Confirm `pay_by_bank_dashboard_invitation` is ON for the test Venue ID. Pay by Bank has never been enabled there, and activation is available. The run owner can supply the saved values.
- **Browser** · Use Dashboard in a supported web browser. Use its viewport controls or a phone-sized web browser. Use browser media emulation or the device’s accessibility setting to change reduced motion while the modal stays open. Start with reduced motion off. Use a test session where the artwork can load.

**Tags:** dashboard, payment, mobile-view

**Postconditions:**

Record the viewport dimensions and a short capture of each motion state. Restore the original motion preference. Leave Pay by Bank off.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Set the selected viewport, sign in to the selected Venue and open **Dashboard**. | Desktop or MobileWeb | The modal opens and uses the expected layout for that viewport. |
| Read the bank-account payment copy and scroll within the modal if needed. Locate **Enable**, **Remind me later** and X (**Close modal**). Watch the loaded artwork for five seconds. | Normal motion | The bank-account payment message is readable. All three controls are reachable and available without horizontal scrolling. The artwork visibly advances through different frames. |
| Turn on reduced motion while the modal is open. Observe the loaded artwork for another five seconds. | Reduced motion | The artwork shows a static frame. The modal content and all three controls remain reachable. |
| On desktop select X. On mobile select **Remind me later**. | Desktop or MobileWeb | The modal closes and Dashboard remains usable. |

### TC-13: Dashboard - Pay by Bank - Discard a late invitation after switching Venues

**Title:** Dashboard - Pay by Bank - Discard a late invitation after switching Venues

**Description:** Verify an automatic invitation requested at a Venue where the employee has All Access cannot appear at a different Venue where the same employee is restricted.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use one account with **All Access** at one Venue and restricted staff access at another. Confirm the employee can open **Dashboard** at both. Start at the Venue where the employee has All Access, with zero prior automatic openings at both Venues.
- **Venues** · Get the saved `pay_by_bank_dashboard_invitation` ON values for both Venue IDs. Both have never enabled Pay by Bank and can activate it. Capture the starting reminder count and deadline for each employee–Venue pair.
- **Delayed reply** · The run owner must be able to hold the successful reply for the Venue where the employee has All Access after the first opening is saved. Release it once the Venue where the employee is restricted is selected. Record whether the reply reaches the browser. If navigation cancels it, record the cancellation and mark live late-delivery proof blocked. A controlled component result can be recorded separately.

**Tags:** dashboard, employee-permissions, edge-case

**Postconditions:**

Keep the Venue switch capture, reply outcome and saved values. Leave the Venue where the employee is restricted selected and Pay by Bank off at both Venues. Have the run owner remove the test delay.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| With the delay active, sign in and open **Dashboard** at the Venue where the employee has **All Access**. Get the saved opening count and deadline for that Venue. | Successful reply held by the run owner | The All Access Venue has one saved opening and a deadline seven days after it. The pop-up has yet to appear. |
| Start capturing Dashboard, then use the Organization selector to choose the Venue where the employee has restricted staff access. Wait for its Dashboard to load. | Same signed-in employee | The restricted-access Venue is selected and its Dashboard shows no Pay by Bank pop-up. |
| Have the run owner release the reply for the All Access Venue and confirm whether the browser received or canceled it. Watch Dashboard through the release and get fresh payment and reminder values for both Venue IDs. | Reply released after the restricted-access Venue is selected | The invitation from the All Access Venue never appears on the restricted-access Venue’s Dashboard. The All Access Venue still has its first opening and original deadline. The restricted-access Venue’s count and deadline match the starting readback. Pay by Bank stays off at both. |

### TC-14: Dashboard - Pay by Bank - Retry after the enablement reply is lost

**Title:** Dashboard - Pay by Bank - Retry after the enablement reply is lost

**Description:** Verify an Owner can retry from the open pop-up when the first enablement succeeded on the server but its reply never reached the browser. Both attempts leave one saved enablement for the Venue.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |

**Preconditions:**

- **Employee** · Use an Owner at the selected Venue with zero automatic openings. Keep the same Dashboard session and open modal for the retry.
- **Venue** · Use an approved isolated test Venue with `pay_by_bank_dashboard_invitation` ON, Pay by Bank never enabled and activation available. Get its saved OFF value and confirm zero committed enablements for this Venue in the run window.
- **Lost reply** · The run owner can let the first enable request commit, then discard only its reply so the browser request ends in a network error or timeout. The run owner can supply fresh ON/OFF readback, the count of this Venue ID in the saved enabled list and the committed enablement count for both attempts. Mark blocked if the first commit, lost reply or repeat proof cannot be established.

**Tags:** dashboard, payment, edge-case

**Postconditions:**

Record the two attempts, Venue ID, browser result and permitted saved evidence. Clear the test failure and retain the Venue ON for the agreed readback and cleanup.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in to **Dashboard** at the selected Venue. In the modal, select **Enable** with the one-time reply failure set up. | Original enable request | The browser finishes with a save error and the modal stays open. **Enable** becomes available again. |
| Before retrying, obtain the saved value and commit evidence for the selected Venue ID. Have the run owner confirm the original successful reply was discarded. | First request reconciliation | Pay by Bank is on, the Venue ID appears once in the saved enabled list, and the run shows one committed enablement. |
| After the run owner clears the failure, select **Enable** again in the same modal. Get the retry response and fresh saved readback for the same Venue ID. | Same Venue and modal | The retry reaches Django and returns the existing enabled state. The modal closes with confirmation. The Venue stays on, with one saved entry and one committed enablement across both attempts. |

### TC-15: Public Checkout - Pay by Bank - Hide Pre-Authorized Debit for a near-start Event

**Title:** Public Checkout - Pay by Bank - Hide Pre-Authorized Debit for a near-start Event

**Description:** Verify an enabled Venue offers Pre-Authorized Debit for an otherwise eligible order only when the Event starts more than ten full days away.

| Platform | View |
| --- | --- |
| WebPublic | Desktop |

**Preconditions:**

- **Venue** · Use one test Venue with saved Pay by Bank ON via `enable_acss_debit`. Get the saved value by Venue ID. Both Events and both baskets use this same payment Venue, a CAD Stripe gateway and redirect-capable checkout.
- **Events** · Use two on-sale public test Events with matching checkout requirements. Use one paid ticket per basket and totals of CAD 60 or more. Record each public link, purchase button, paid ticket, Event ID and start time in UTC. Leave enough margin for both Events to stay in their assigned windows when checkout loads. Use Events that reach regular **Payment** without additional shipping, questions, custom terms, consents or Refund Protection steps.
- **Customer** · Use the same signed-in test Customer with valid name, email and phone, no saved bank or payment override. Start each Event in a fresh page with an empty cart. Match each Payment screenshot and capture time to the run owner's permitted readback of basket reference, Event ID and payment Venue ID. Mark the comparison blocked if either basket’s Venue cannot be verified or its card option fails to load. Stop before submitting payment on both Events.

| Event | Starts at checkout time | Expected on Payment |
| --- | --- | --- |
| Event starting more than ten full days after checkout | In the future, beyond the ten-day window. | Card and **Pre-Authorized Debit**. |
| Event starting within ten full days of checkout | In the future, ten full days away or less. | Card. **Pre-Authorized Debit** is absent. |

**Tags:** public, checkout, payment

**Postconditions:**

Record the two Event start times in UTC, checkout capture times, basket references and payment screens. Leave the Customer cart empty and keep the existing Venue setting.

**Steps:**

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Sign in on the public site as the Customer with no saved bank account. Open the Event starting more than ten full days away. Use the recorded purchase button if the ticket list is closed. Select one paid ticket and click **Checkout**. On **Review**, check the Event and total, then click **Continue**. Complete **Your information** if prompted and capture **Payment** when the options load. Stop before submitting. | One paid ticket, Event starts more than ten full days away | The basket holds one ticket and the total is CAD 60 or more. Card and **Pre-Authorized Debit** are available. |
| In the checkout progress bar, choose **Review**. Next to the ticket for the Event starting more than ten full days away, click **Remove**, then confirm **Remove** in **Remove items from cart?**. | | The cart is empty. |
| As the same Customer, repeat checkout in a fresh page for the Event starting within ten full days. Capture **Payment** without submitting. | One paid ticket at the same enabled payment Venue | The basket holds one ticket and the total is CAD 60 or more. Card is available and **Pre-Authorized Debit** is absent. |
| Return to **Review** and remove the ticket for the Event starting within ten full days. Confirm **Remove** when prompted. | | The cart is empty. |

## Sources and evidence limits

| Source | What changed in the draft |
| --- | --- |
| Backend `web-app` `81dbf90e5ea051f7e87a786cbda1235d69bed0d2`. `apps/venues/api/user_based/employment/viewsets.py:81–110`, `apps/venues/services/pay_by_bank/invitation.py:23–66`, `apps/venues/services/pay_by_bank/enablement.py:12–16,34–46` | The signed-in employee and selected Organization gate permissions. Rollout and payment availability gate opening. Saving enables the Organization once. Explicit exclusion suppresses invitations. Local source provides no standalone history lookup for an Organization whose exclusion has since been removed. |
| Backend `apps/venues/services/employment/campaign_reminder.py:12–31`, `apps/venues/tests/employment/test_pay_by_bank_invitation.py:42–72,100–219,221–302` | Count and deadline are keyed by admin, Organization and campaign. Seven days are measured from the successful claim or its recovery in server UTC. Existing assertions cover cooldown, recovery, permissions, repeat-safe enablement and conflicts. Test files were read as source evidence. |
| Frontend `showpass-frontend` `f43c49d0eab2fa3093ddbbd5738f2409dc73fc10`, with the changed case sources rechecked at `8094a26c37e1060aada2f0252bb98ae1e6d4e53e`. Under `packages/core/src/app-contexts/dashboard/features/monetization/`, see `components/manage/ManageContent/ManageContent.web.tsx:142–158` and the `ui/components/pay-by-bank/` files `PayByBankInvitation.web.tsx:26–48,98–183`, `automatic-opening.ts:1–78` and `PayByBankModal.web.tsx:56–137,182–308`. | Dashboard mounts the invitation. Manual opening needs a caller. Fresh login differs from reloading an acknowledged visit. Current source uses **Enable** and **Pay from your bank account** and selects responsive artwork. Reduced motion stops playback on the first frame. The enable request can show a retry error when its reply is lost. |
| Backend `apps/tickets/models/order_management/order_basket.py:726–739`, frontend `useAcssDebitEligibility.ts:19–72`, `usePaymentOptions.ts:131–147,323–340`, and `AcssDebitPaymentType.web.tsx:55–82` | The WebPublic proof uses the payment Organization, an eligible CAD Stripe basket, an Event more than ten days away and a new bank account option at a total of CAD 60 or more. The actual checkout method label is **Pre-Authorized Debit**. |
| Frontend `PayByBankInvitation.web.test.tsx:97–105,411–436` at `8094a26c37e1060aada2f0252bb98ae1e6d4e53e`, and `components/DashboardOrganizationSelectDrawer/useOrganizationSwitchNavigation.ts:5–12` in the Dashboard context | The component test resolves a positive reply after the employee becomes restricted at the same mocked Venue. TC-13 exercises two Venue IDs. The real selector can navigate the whole page and cancel the old request, so TC-13 records delivery or cancellation. The tests were read as source. |
| Backend `web-app` `defb365c45f1e4355f7bb72a7bdcc899bdedc264`, `apps/venues/services/pay_by_bank/invitation.py:23–49`, `apps/venues/services/employment/campaign_reminder.py:15–31`, `apps/tickets/models/order_management/order_basket.py:724–737`. Frontend at `8094a26c37e1060aada2f0252bb98ae1e6d4e53e`, `acss-debit-eligibility.ts:14–20` and `usePaymentOptions.ts:131–147,323–340`. | Dismissal proof uses the saved reminder and payment state from the same employee and Venue. A retry after a committed enablement returns the existing ON state. A near-start Event makes PAD absent at checkout even when the payment Venue is ON. |
| [[02 Feature QA/Domain/Actors Channels and Controls|SP-ACTORS-CHANNELS-CONTROLS]] · [[02 Feature QA/Domain/Checkout and Payments|SP-CHECKOUT-PAYMENTS]] · [[00 Start Here/Showpass QA Handbook/Playbooks/12 Permissions Ownership and Authentication#Prepare a small permission scenario|Permissions setup]] · [[00 Start Here/Showpass QA Handbook/05 Failure and Recovery#Failure and recovery testing without unsafe experiments|Failure and recovery]] | Compare one person across Organizations, one fresh eligible admin after enablement, and control baskets. Distinguish failure before a commit from a reply lost after a commit. |
| [Jira-linked desktop Figma frame](https://www.figma.com/design/nVLWDddRozStD48zZn2ltD/PAD-gtm-drivers?node-id=12-963), node `12:963`, read through the Figma connector on the prior review | The prior frame showed **Enable Pay by Bank**. The current local frontend uses **Enable** and **Pay from your bank account**. TC-1 requires the approved design for the candidate build. Deployed copy and layout remain unobserved. |

### What Django saves when Pay by Bank is enabled

The first successful click on **Enable** in the Pay by Bank pop-up updates the Django `main.FeatureFlag` record named `enable_acss_debit`. Django appends the selected `Venue.id` to `included_venue_ids` and refreshes the `modified` timestamp. A repeat enable request returns the existing enabled state. TC-6 checks that the Venue ID appears once in `included_venue_ids` after both clicks. The `pay_by_bank_dashboard_invitation` flag controls invitation visibility. [Django save logic](../../../web-app/apps/venues/services/pay_by_bank/invitation.py) · [FeatureFlag model](../../../web-app/apps/main/models/feature_flags.py)

## Run order and dependencies

Start with TC-1–TC-4, TC-8, TC-12 and TC-15. Run the fault, timing and manual-link cases when their evidence is available. Use the saved reminder count and UTC deadline for the same employee, Venue and `pay-by-bank-dashboard` campaign. Use the user's saved result for the Showpass Admin assertion.

## Draft review

**Owner** · Organizer Tester. **Supporting journey** · Customer checkout. **Execution** · Not run.

The prior written draft passed the Qase format check and independent QA Lead review at SHA-256 `e513f520ca52dad60e4cf80d46d0ab7f64d8442b221d9f7cd2a70a4f5a24f731`.

**Revised draft · Ready to use.** Backend and Frontend review verified which role, Venue settings and checkout conditions affect the result. Qase Police reviewed the standalone case fields. The local parser accepted 11 cases, 40 steps and three Single parameters. The QA Lead approved the written revision at SHA-256 `4099f2d0746ba1353b7237ad23418067b45f2733602b0c14838c16f7d5e227c2`. All cases remain **Not run**.

**Responsive and edge-case revision · Ready to use.** Backend and Frontend review verified the request timing, saved-state and checkout gates. Qase Police reviewed the standalone fields, and the local parser accepted 15 cases, 56 steps and three Single parameters. The QA Lead approved the written revision at SHA-256 `87d918ee4b197801820a950839d5f7985a450f2e671f9e13a708a7ab63e4aaee`. All cases remain **Not run**.

**Descriptive wording revision · Published and verified.** The QA Lead approved the wording at SHA-256 `6074a25766a96db46bf46183c8429a7ee62bf068cfc7f28db912c3d3c99acac5`. With the user’s approval, the Qase batch updated Preconditions, Postconditions and Steps in SPT-6110 and SPT-6112, Description, Preconditions and Steps in SPT-6111, and Preconditions and Steps in SPT-6113 and SPT-6115. Readback verified the updated fields and their Platform/View tables, titles, tags, parameters and step counts in suite 1273. Execution remains **Not run**.
