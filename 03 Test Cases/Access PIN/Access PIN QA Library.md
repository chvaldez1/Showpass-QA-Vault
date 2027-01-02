---
title: Access PIN QA Library
tags:
  - qa/test-cases
---

# Access PIN QA Library

A permitted employee creates an Access PIN. Box Office can use that PIN to temporarily apply the PIN owner's authorized permissions. [[03 Test Cases/Test Cases by Feature|Test library]]

## Setup and proof

Start with a controlled supervisor and a seller with limited base permissions in the same Venue. Verify the exact authorized action before, during and after the PIN session. Record the result and permission, never the PIN itself.

## Whose permission applies at the till?

The supervisor owns the PIN. The seller stays signed in under their own account. Entering the PIN creates a temporary authorization that identifies the seller, the seller’s employment, the supervisor’s employment and the Venue on the authorization. While it is active, permission checks for that employment use the PIN owner’s permissions. Ending the session closes the authorization. The grant is a staff record, independent of any ticket, payment or payout. [Help Centre guide to Access PIN](https://help.showpass.com/hc/en-us/articles/24012357762071)

**Worked example · Not run.** Use a Venue with Access PIN, the Events module and the Box Office subtotal override enabled. Give both employees Box Office access. Use a seller with restricted permissions who lacks **Override Box Office Subtotal**. Give the supervisor that additional permission. In **Operations → Box Office → Sell**, put one $40 ticket in a standard basket. Before authorization, the seller has no **Override subtotal** control. Apply the supervisor’s PIN, change the subtotal to $35 and reload the basket to verify the saved amount. End the PIN session. Start a fresh basket with the same ticket and verify the $40 subtotal and the absence of the override control. Stop before payment.

For integration proof, match the authorization to both employment IDs, read the seller’s effective permission during and after the session, and verify the saved subtotal on the first basket. A lock icon alone proves none of those outcomes.

**Source anchors.** In `web-app` at `ee602aa231cb`, see `apps/venues/services/access_pin/lifecycle.py:121` (authorize) and line 204 (revoke employment), `apps/venues/models/staff_management/venue_employment.py:255` (effective permissions), and `apps/tickets/api/venue_based/serializers/basket_checkout.py:447` (subtotal permission). In `showpass-frontend` at `19ae62e87b5b`, see `packages/core/src/app-contexts/dashboard/features/box-office/basket/hooks/useCanOverrideSubtotal.ts:19`. Group sales use a separate permission branch.

## Connected features

- [[03 Test Cases/Box Office/Box Office Test Cases]]
- [[03 Test Cases/Employees/employees-qa-test-cases]]

## Existing cases

These are saved Qase definitions. Open the case for its current prerequisites, parameters and expected results.

- [SPT-3406](https://app.qase.io/case/SPT-3406) · Manage - Access Pin - Generate Access PIN
- [SPT-1313](https://app.qase.io/case/SPT-1313) · Box Office - Access Pin - Verify access pin application on employee side

## Draft cases

### TC-1: A replaced Access PIN cannot be used for a new Box Office session

**Title:** Web Box Office - Access PIN - Accept only the replacement PIN after regeneration

**Description:** Replacing an Access PIN in an authorized supervisor's account affects the next authorization attempt on the same Venue's Web Box Office. The replacement must unlock the permitted session while the previous PIN stays invalid.

| Platform | View |
| --- | --- |
| Dashboard | Desktop |
| WebBoxOffice | Desktop |

**Preconditions:**

* Use a test Venue with Access PIN enabled. Have the setup owner confirm `show_access_pin` is on. Use a dedicated test supervisor with **Manage Access PIN** and a separate employee who can open **Operations → Box Office → Sell**. Use an existing active PIN for that dedicated supervisor and start with the seller's Access PIN session locked.
* Use separate controlled sessions. The supervisor enters or relays the test values through the approved secure channel. Keep the values out of screenshots and records.

**Tags:** box-office, employee-permissions

| Step Action | Data | Expected Result |
| --- | --- | --- |
| As the test supervisor, open **Account → Access PIN** and select **Regenerate pin**. | Dedicated Venue supervisor | The displayed active PIN is replaced with a different value. |
| As the seller, open **Operations → Box Office → Sell** and select the **Access pin** lock icon. | Same Venue | The Access PIN entry opens in the locked session. |
| Enter the supervisor's previous test PIN once and click **Enter**. | Previous value, provided securely | **Incorrect pin. Please try again** appears and the session remains locked. |
| Replace all four masked digits with the replacement PIN and click **Enter**. | New value, provided securely | The Access PIN control shows the authorized session is unlocked. |
| Select the unlocked **Access pin** control to end the temporary session. |  | The control returns to its locked state. |

**Postconditions:** Leave the seller out of the temporary session. Keep the replacement only on the dedicated supervisor account and record the approval/rejection result without any PIN values.

## Proof and sources

**Status:** Local draft. **Not run.** The Organizer Tester owns regeneration, with the Box Office Tester verifying the seller session. SPT-3406 checks initial generation. SPT-1313 checks use and exit of an active PIN. The draft pairs rejection of the replaced value with the accepted replacement from the same Venue.

Backend `apps/venues/services/access_pin/generate/generate.py:27` replaces the current value and retries if an attempted replacement is identical. Frontend `AccessPinCard.web.tsx:154` renders the regeneration action. The **Sell** entry in `Inventory.web.tsx:696` shows the Access pin control and handles the outcome.
