---
title: Venues QA Library
tags:
  - qa/test-cases
---

# Venues QA Library

Venue or Organization context sets the configuration and data boundary for Dashboard and public profile views. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Name the expected Venue and a contrasting Venue before switching, editing or checking a public page. Compare exact records and settings after reopening the intended context.

## How an Organization switch changes the records staff see

One employee can work for two Organizations. Switching the active Organization in Dashboard determines which Venue’s Spaces appear and which Venue owns a Space saved there. Record the two Venue IDs and each Space ID. Similar Space names make a useful test because a correct-looking page title can hide a stale list. [Help Centre guide to switching Organizations](https://help.showpass.com/hc/en-us/articles/360023664154)

**Worked example · Not run.** Use an employee with permission to manage Spaces in two test Organizations. Give each a dedicated Space called Main Hall. Start with its capacity counter off in each. In Organization A, open **Organization → Settings → Spaces** and record A’s Main Hall ID. Use the Dashboard Organization switcher to select B, reopen Spaces, and turn on **Use Capacity Counters** for B’s Main Hall. Refresh B and verify the saved setting. Switch back to A and confirm its own Main Hall still has the counter off. Restore the B fixture after the check.

At the integration layer, use the same employee throughout. Check the ordinary list in A and B against each Space’s owning Venue, then read back both saved settings by ID. The backend has a separate retrieval path for a seller with access to a particular seat map. An individually accessible map does not establish which Spaces belong in the Organization’s list.

**Source anchors.** In `web-app` at `ee602aa231cb`, `apps/venues/api/venue_based/viewsets/spaces.py:70` scopes the list. Lines 98 and 128 bind create and update to the session Venue. In `showpass-frontend` at `19ae62e87b5b`, `packages/core/src/app-contexts/dashboard/features/venue-spaces/ui/pages/VenueSpacesPage.web.tsx:138` connects the page to its Venue session and list.

## Connected features

- [[03 Test Cases/Organizations/organizer-profile-qase-test-cases]]
- [[03 Test Cases/Organizations/organization-settings-qase-test-cases]]
- [[03 Test Cases/Dashboard/dashboard-manage-page-coverage-gap-analysis#Dashboard → Organization → Settings → Spaces → List]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-5789](https://app.qase.io/case/SPT-5789) · Dashboard - Spaces - Save a space’s capacity-counter setting
- [SPT-5790](https://app.qase.io/case/SPT-5790) · Dashboard - Spaces - Keep space lists separate when switching venues

## Promoter verification

The promoter verification page opens from a verification invitation for that promoter and Organization. It shows **Verification complete**, **This verification link is invalid**, or a retry message after the attempt. Use a controlled invitation for the intended account and confirm the result against the Organizer's promoter record. Keep the invitation itself out of shared notes. The public UI is in `PromoterVerificationPage.web.tsx` and the backend exposes the promoter record in `apps/venues/api/serializers.py`. This is a source-backed entry for the library. An exact saved Qase case for this verification flow still needs to be identified.
