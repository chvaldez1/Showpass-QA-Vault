---
title: Customer Network QA Library
tags:
  - qa/test-cases
---

# Customer Network QA Library

The Organizer's Customer Network groups Venue customer information, credits, holds, and segments. A Venue customer record and a Showpass account can differ. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Use two Customers with distinct records in the same Venue. Compare the selected person's orders and credits, then follow the matching hold or staff sale without switching the linked Customer.

## From saved filters to the people a campaign can reach

A saved segment belongs to one Organization. It stores the filter definition and a list of matching Venue customer records from its last refresh. The same person can have records with several Organizations. When an Organizer edits the filters, refresh completion and the resulting customer identities are the useful handoff to a campaign. [Customer segmentation guide](https://help.showpass.com/hc/en-us/articles/37999040356503-Organizer-guide-2025-updated-Customer-segmentation-tool)

**Example.** Save a segment using **Events attended** for a Saturday Event. Use four test customers with purchases for Saturday at the selected Venue. Give three of them a Sunday purchase as well. The filter uses the Event on the purchased items. Three have opted in to SMS and have phone numbers. Two of those three share the same stored number, while the third has a different number. The fourth has opted out. Make one of the shared-number customers the Saturday-only attendee. Keep an additional customer in another Venue as a control.

| Screen or boundary | What to verify |
| --- | --- |
| **Customers → Segments** | A permitted employee opens the intended segment, selects **Refresh** and reopens it after completion. Match the four Venue customer identities. Check the other Venue’s record is absent. Use **Download CSV** with controlled data when individual matches need verification. |
| Saved rule → refreshed audience | Change **Events attended** from Saturday to Sunday. After refresh, membership must contain the other three intended records. A name-only edit has no filter change to trigger a new refresh. In an integration failure fixture, a failed refresh clears membership and records failed status. |
| **Customers → SMS campaign** | In the SMS-enabled Organization, select the saved segment. Before the filter change, expect 4 selected customers, 3 SMS-subscribed customers with numbers and 2 eligible recipients. Afterward the counts are 3, 2 and 2. Identical recipient totals can hide a stale audience, so compare all three counts. This walkthrough ends at the audience summary. |

**Local evidence, not run.** At `web-app` `ee602aa231cb`, `apps/venues/services/venue_user/segments/revise_user_segment.py` checks for changed filters, and `user_segment_membership_refresh.py` rebuilds membership for the saved Venue. `apps/campaigns/queries/sms_campaign_audience.py` counts distinct customer IDs and distinct eligible phone numbers separately. At `showpass-frontend` `19ae62e87b5b`, `SegmentDetailHeaderActions.web.tsx` supplies refresh and export, and `SMSAudienceSummary.web.tsx` renders the three counts. Sending and provider delivery require their own evidence. [Organizer SMS guide](https://help.showpass.com/hc/en-us/articles/360039425014-Organizer-guide-Sending-SMS-messages-to-ticket-buyers)

## Connected features

- [[03 Test Cases/Dashboard/dashboard-manage-page-coverage-gap-analysis#Dashboard → Customers → Customers → Manage customers → Credits]]
- [[03 Test Cases/Customers/Customers QA Library]]
- [[03 Test Cases/Box Office/Box Office Test Cases]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-3145](https://app.qase.io/case/SPT-3145) · Web Dashboard - CRM - Verify Main Network Page Appearance and Navigation Elements
- [SPT-5755](https://app.qase.io/case/SPT-5755) · Box Office — email-less customer creation, phone-only matching and switch behavior
- [SPT-5767](https://app.qase.io/case/SPT-5767) · Dashboard - Customers - Limit Holds to the selected customer
- [SPT-5768](https://app.qase.io/case/SPT-5768) · Dashboard - Customers - Open a customer hold in Box Office
