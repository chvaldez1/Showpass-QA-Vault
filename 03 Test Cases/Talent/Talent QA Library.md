# Talent QA Library

An Organizer can prepare a Talent profile, a scheduled appearance, and an offering Event. The public Website can present an Experience that customers select and purchase from that relationship. Record the Talent, appearance, linked Event and issued order as distinct records. [[03 Test Cases/Test Cases by Feature|Test library]]

| Surface | Proof target | Saved Qase |
| --- | --- | --- |
| Organizer Talent catalog | A profile belongs to the intended catalog. Compare a permitted edit on an owned profile with a shared read-only profile. | [SPT-5875](https://app.qase.io/case/SPT-5875) · [SPT-5879](https://app.qase.io/case/SPT-5879) |
| Organizer Talent Appearance | The scheduled appearance belongs to the correct Talent and links the intended Event and Experiences. | [SPT-5880](https://app.qase.io/case/SPT-5880) · [SPT-5883](https://app.qase.io/case/SPT-5883) · [[03 Test Cases/Events/event-management-qase-test-cases|Events]] |
| Public Website and checkout | Select the intended Experience and compare the actual item in the basket and completed order. Check analytics against that transaction if licensed and scoped. | [SPT-5886](https://app.qase.io/case/SPT-5886) · [SPT-6016](https://app.qase.io/case/SPT-6016) · [[03 Test Cases/Websites/Websites QA Library|Websites]] |

Backend `apps/websites/api/venue_based/serializers/talents.py` and frontend Dashboard `features/talent` and public `features/talents` provide source anchors for a new check. These are saved definitions.

## A customer buys a Saturday autograph with an inscription

One guest can appear at a convention on both Saturday and Sunday. The Talent profile identifies the guest. The appearance connects that guest to the convention. The customer buys a ticket for a particular autograph session. If the Organizer offers a personalized inscription as an extra, checkout records it as a product attached to that ticket.

1. **Organizer.** Open the guest's appearance and choose **Experiences**. For a two-day autograph offering, record the Saturday and Sunday sessions and their ticket type IDs. Confirm which session offers the inscription. Use **Publishing** to check when the appearance will be published. Open the published appearance as a buyer and verify that the Saturday session is available.
2. **Customer.** On the public Website, choose the Saturday autograph and one inscription. Check the day, the quantities and the total in the basket. For an integration test, read back the Saturday ticket group and the inscription product group. The product's `product_for_ticket_item_group_id` should point to that Saturday group.
3. **After payment.** For an end-to-end test, reopen the customer's order. Look for one Saturday autograph and the purchased inscription. Compare the session and amount with the basket, and verify Sunday's inventory against its starting count. The inscription should not grant a second autograph admission.

The backend checkout example uses a $100 autograph and a $20 inscription. With its tax exemption and 6.5% processing fee, the buyer pays $7.80 in processing fees, bringing the basket to $127.80. The fixture also records a $4.80 company fee absorbed by the Organizer. That example stops before charging the card. Issuing the order and reconciling the Organizer's payout require a completed sale.

**Evidence.** Backend `apps/tickets/tests/services/talent_import/test_checkout.py`, especially `test_imported_addon__checkout_inherits_autograph_exemption`. Frontend `packages/core/src/app-contexts/dashboard/features/talent/README.md` describes the Organizer controls and session IDs. The public selection flow lives under `packages/core/src/app-contexts/public/features/talents`. This worked example has not been run.
