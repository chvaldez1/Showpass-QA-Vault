# Showpass Help Centre article guide

Use this reference to find a public product rule before drafting a case. Each entry points to its article and summarizes one behavior, prerequisite or limitation. The linked domain notes explain what evidence a tester should collect. Article guidance is **Documented**. Execution and source verification are recorded separately in the owning notes.

For a cross-feature test, use the [[02 Feature QA/Domain/Showpass Product Domain#From Organizer setup to Organizer payout|Organizer-to-payout guide]]. Each stage pairs the Help Centre rules with the records, integration assertions and end-to-end observations that connect it to the next stage.

## Scope and refresh

On 2026-12-31 the public English Help Centre API returned 219 distinct article IDs with bodies across 53 populated sections. The section directory listed 58 sections in four categories. The three article-list responses contained the article text, so the review did not require 219 page requests. The homepage itself returned HTTP 403. This inventory covers published articles exposed by the public API. Linked vendor manuals, newsletters, downloads and videos are outside the article inventory. [Public Help Centre](https://help.showpass.com/hc/en-us) · [English article list](https://help.showpass.com/api/v2/help_center/en-us/articles.json?per_page=100)

For a refresh, page through the public article list at 100 per request. Match by article ID and compare the returned update timestamp with this inventory. Review additions, edits and removals against the owning domain or case. If the service returns HTTP 429, retain this snapshot and respect its retry interval.

## Where the guides disagree

- **Who can set an Event transfer limit?** One guide routes the Organizer to Support. Another shows a self-service override. The pinned Event editor contains the override. Check the saved value and actual Dashboard access before relying on it. [[02 Feature QA/Domain/Actors Channels and Controls#Transfer settings and phone Box Office seating]]
- **Can phone Box Office sell assigned seats?** The comparison table and phone guide give different answers. The mobile source gates Best Available on two flags. The supported phone workflow still needs a device check. [[02 Feature QA/Domain/Actors Channels and Controls#Transfer settings and phone Box Office seating]]
- **Can a seller withdraw a resale?** A buyer guide directs the seller to Support. My Orders source offers withdrawal for a pending submission, and the backend distinguishes an unallocated listing from a ticket held in another buyer’s basket. [[02 Feature QA/Domain/Orders and Ticket Lifecycle#Withdrawing a ticket from resale]]
- **Season renewal reference unavailable.** Two public guides link to article 39132504214679. It was absent from the list and the individual public API read returned HTTP 401. Use the published renewal guides for the rules they describe. The linked article’s contents remain unknown. [Set up renewals](https://help.showpass.com/hc/en-us/articles/39132191264279-Organizer-guide-Setting-up-season-pass-renewals) · [Renewal quick guide](https://help.showpass.com/hc/en-us/articles/39132928061335-Organizer-guide-Quick-guide-to-season-renewals)

## Draft cases

The [[03 Test Cases/Customer Accounts/Customer Accounts QA Library#Shipping address corrections|Customer shipping cases]] cover correcting one order, restricting destinations, and locking edits once fulfillment begins.

## Candidate cases across roles

These are nine proposed outcomes, ordered by the harm a false pass could hide. Each row identifies the existing case library to compare before drafting. Execution is **Not run**. The article links support the setup or documented behavior. The downstream checks describe evidence a future run should collect.

| Priority and journey | Starting records and action | Evidence that distinguishes success from a false pass | Case library and article |
| --- | --- | --- | --- |
| 1 · Member exchanges one game at the same level | Use a seasonally renewing membership with the issue-tickets benefit and revenue realization enabled before issuing game tickets. Record the original seat, its realized value and another game ticket. Exchange the original for a differently priced seat at the same level in the same season. | The replacement order shows zero due and the original price and fees. The old game ticket is void, the new seat belongs to the member, and the other game ticket stays valid. Have the Organizer reconcile the realized revenue for both games. | [[03 Test Cases/Memberships/membership-invoice-void-realization-test-cases]] · [Single-game exchange](https://help.showpass.com/hc/en-us/articles/39132644401559) |
| 2 · Buyer returns one of two free tickets | Use an Event and Ticket Type allowing free returns. Record two free tickets and available inventory before the return. In **My Orders**, return just one ticket. | Match the new return receipt to the original order. The Organizer sees exactly one place restored. At check-in the returned ticket is rejected and the retained one admits its holder. | [[03 Test Cases/Events/02 Manage/02 Tickets]] · [Buyer return](https://help.showpass.com/hc/en-us/articles/26407193601175) · [Organizer settings and inventory](https://help.showpass.com/hc/en-us/articles/26407134574743) |
| 3 · Distributor recovers an already claimed ticket | Use a Group Sale allocation with a transfer accepted by a controlled recipient. Record the available quantity. In Distribution Portal **History**, choose **Return Tickets** on the claimed transfer and confirm **Return Transfer**. | The same transfer becomes **Returned**, the distributor regains the exact quantity, and the recipient receives the cancellation email. Have the entry employee check that the returned ticket can no longer admit its former holder. | [[03 Test Cases/Group Sales and Transfers/Transfer Group Sales]] · [Return a claimed transfer](https://help.showpass.com/hc/en-us/articles/13009213790103) |
| 4 · Box Office employee splits a hold between buyers | Start with one three-ticket hold for buyer A. Record the Ticket Type and available stock. Split one ticket to buyer B using **Split Hold**. | Reopen both holds. A has two tickets and B has one. Have each buyer open their corresponding hold link and verify the assigned quantity. The split alone must leave sellable stock unchanged. | [[03 Test Cases/Holds/Holds QA Library]] · [Split a hold](https://help.showpass.com/hc/en-us/articles/24013431475991) |
| 5 · Buyer accepts an upgrade or an upsell | Configure separate offers for two clean baskets. Use a non-mapped ticket with a VIP replacement for one and an eligible ticket with a Fast Pass add-on for the other. Record the configured prices. | For the upgrade, match the order and issued tickets to the VIP replacement only. For the upsell, match them to the original ticket plus the Fast Pass. Reconcile both receipts against their distinct expected totals. | [[03 Test Cases/Checkout/ticket-upsells-qase-suite-1255-review]] · [Upgrade and upsell rules](https://help.showpass.com/hc/en-us/articles/45899086659479) |
| 6 · Organizer collects a required answer after payment | Set a required terms checkbox to require acknowledgement before payment. Enable per-ticket information collection. Set a separate required shirt-size question to collect after payment for one Ticket Type. Have the buyer leave terms blank, then acknowledge and buy one applicable ticket. | The first attempt cannot pay. The successful attempt creates one order. Supply the size after payment and compare it with the answer on that attendee's row in the Organizer's Will Call export. | [[03 Test Cases/Custom Questions/custom-questions-qase-gap-analysis]] · [Post-payment questions](https://help.showpass.com/hc/en-us/articles/45986772273687) |
| 7 · Customer redeems a flex-pack credit for admission | Use an issuing Ticket Type excluded from the purchase confirmation email and a separate eligible game. The Customer buys the pack, records the credit balance after issuance and redeems one credit for one eligible ticket. | The issuing confirmation contains no scannable issuing-event ticket PDF. The Customer receives a code, the eligible ticket price is credited in the redemption order, and exactly one credit is consumed. Match the issued game ticket to the correct game at check-in. | [[03 Test Cases/Ticket Credits/SPD-2383-ticket-credit-flex-pass-per-event-limit]] · [Issue and redeem ticket credits](https://help.showpass.com/hc/en-us/articles/44548445306775) |
| 8 · Member renews into the next season | Use an open renewal window with an existing assigned-seat member and the issue-tickets benefit attached to the new season before renewal. Record the member's seat and both season dates. Renew at the same level. | Reopen the new-season membership and match tier and seat to the original. Verify the tickets issued against the new season's games and compare the member's renewal status in the Organizer's membership report. | [[03 Test Cases/Memberships/SPD-2461-manage-membership-renewal-entry-points-qase-case]] · [Season pass renewals](https://help.showpass.com/hc/en-us/articles/39132191264279) |
| 9 · Customer recovers an expired cart after stock changes | Use an eligible general admission Event at least a day ahead, with recovery email enabled and a subscribed Customer. Abandon a basket with two Ticket Types. After the recovery email arrives and before opening its link, make only one selection unavailable while the Event still has stock. | The recovery link rebuilds only the available selection. Complete its purchase, then compare the order receipt to the Organizer's **Recovered Amount** on the original abandoned basket row. The missing item must not contribute to that amount. | [[03 Test Cases/Abandoned Carts/legacy-abandoned-carts-qase-test-cases]] · [Abandoned cart recovery and reporting](https://help.showpass.com/hc/en-us/articles/44548497066647) |

## Find articles by audience

- [[#Attending an Event|Attending an Event]] (33 articles)
- [[#Hosting an Event|Hosting an Event]] (160 articles)
- [[#Hardware & Apps|Hardware & Apps]] (25 articles)
- [[#Technical Documentation|Technical Documentation]] (1 article)

## Attending an Event

### FAQ

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Ticket buyer guide: Frequently asked questions on using Showpass](https://help.showpass.com/hc/en-us/articles/4406958444439-Ticket-buyer-guide-Frequently-asked-questions-on-using-Showpass) | A transfer recipient claims the item through the emailed link. The FAQ describes a possible delivery delay of up to an hour, which is distinct from acceptance. | 2026-06-23T15:54:02Z |

### My Account

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Ticket Buyer Guide: Activating Your Gift Card](https://help.showpass.com/hc/en-us/articles/19103062770455-Ticket-Buyer-Guide-Activating-Your-Gift-Card) | Gift-card activation requires a signed-in buyer and a case-sensitive redemption code. Organizer gift cards apply to that organizer’s eligible items; Showpass gift cards require a participating organizer. | 2026-12-21T20:38:57Z |
| [Ticket buyer guide: Creating a Showpass account and when it's required](https://help.showpass.com/hc/en-us/articles/360039898093-Ticket-buyer-guide-Creating-a-Showpass-account-and-when-it-s-required) | Organizers may require a login for checkout. The guide also describes membership purchases and ticket-credit redemption as account-dependent paths. | 2026-09-28T18:43:03Z |
| [Ticket buyer guide: How to activate barcodes for your tickets](https://help.showpass.com/hc/en-us/articles/6928619253271-Ticket-buyer-guide-How-to-activate-barcodes-for-your-tickets) | For an order requiring manual barcode activation, the buyer chooses individual barcodes and confirms delivery. The activated tickets are then available in Orders and sent by email. | 2026-09-28T18:43:02Z |
| [Ticket buyer guide: How to connect guest checkout or box office tickets to your Showpass account](https://help.showpass.com/hc/en-us/articles/4409371837207-Ticket-buyer-guide-How-to-connect-guest-checkout-or-box-office-tickets-to-your-Showpass-account) | A guest or Box Office purchase can be connected using its email invitation. If the addressed account already exists, the buyer must sign in to it to access those tickets. | 2026-10-26T14:16:39Z |
| [Ticket buyer guide: How to reset your password](https://help.showpass.com/hc/en-us/articles/360023833033-Ticket-buyer-guide-How-to-reset-your-password) | A reset link goes to the account email and opens in a mobile browser when used on a phone. Replacing an inaccessible account email requires support verification. | 2026-09-28T18:43:03Z |
| [Ticket buyer guide: How to update your profile and account settings](https://help.showpass.com/hc/en-us/articles/360023663554-Ticket-buyer-guide-How-to-update-your-profile-and-account-settings) | Email and password changes require the current password. The account’s Payment page separately supports adding a method or deleting a specific saved card. | 2026-12-21T20:38:41Z |
| [Ticket buyer guide: How to update your shipping address](https://help.showpass.com/hc/en-us/articles/25027152745751-Ticket-buyer-guide-How-to-update-your-shipping-address) | For an order requiring shipping, the buyer can edit its shipping address from order detail. Guest buyers must first connect that purchase; the guide refers already-shipped changes to the organizer. | 2026-12-21T20:39:28Z |
| [Ticket buyer guide: How to view and use your Showpass credits](https://help.showpass.com/hc/en-us/articles/6928544010775-Ticket-buyer-guide-How-to-view-and-use-your-Showpass-credits) | Universal, organizer and ticket credits have different scopes. An exchange creates a separate, hour-limited credit that applies to eligible replacements from the same organizer. | 2026-12-21T20:38:53Z |

### My Tickets

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Customer FAQ: Refund Protection](https://help.showpass.com/hc/en-us/articles/35741840723223-Customer-FAQ-Refund-Protection) | Only orders purchased with Refund Protection use this claim flow. The confirmation email or order provides a claim link, and eligibility depends on the terms shown at checkout. | 2026-03-05T19:03:41Z |
| [Ticket Buyer Guide: Accessing a Livestream Event](https://help.showpass.com/hc/en-us/articles/4412385657239-Ticket-Buyer-Guide-Accessing-a-Livestream-Event) | A buyer with a linked livestream order opens Watch Livestream from My Orders. A guest purchase must first be connected to the buyer’s account. | 2025-10-20T00:58:19Z |
| [Ticket buyer guide: How to access your Universal QR Code](https://help.showpass.com/hc/en-us/articles/360023832133-Ticket-buyer-guide-How-to-access-your-Universal-QR-Code) | The account’s Universal QR Code covers attached tickets, products and memberships. The buyer can retrieve it from My Orders on mobile or My Showpass under Orders on web. | 2026-12-21T20:38:43Z |
| [Ticket buyer guide: How to add your tickets to Apple Wallet or Google Wallet](https://help.showpass.com/hc/en-us/articles/6955702144663-Ticket-buyer-guide-How-to-add-your-tickets-to-Apple-Wallet-or-Google-Wallet) | The guide specifies Safari on an Apple device for Apple Wallet and Google Wallet on Android. For multi-ticket orders, Add Entire Order can add multiple passes together. | 2025-10-20T00:58:19Z |
| [Ticket buyer guide: How to apply a discount or promo code](https://help.showpass.com/hc/en-us/articles/360023663514-Ticket-buyer-guide-How-to-apply-a-discount-or-promo-code) | The buyer guide describes one manually entered code alongside an automatic discount. Confirm any venue-specific multiple-code configuration before treating the limit as universal. | 2026-06-22T19:09:17Z |
| [Ticket buyer guide: How to find and download your tickets](https://help.showpass.com/hc/en-us/articles/360023662834-Ticket-buyer-guide-How-to-find-and-download-your-tickets) | A signed-in buyer can open an order to download its ticket PDF. A guest purchase missing from Orders can be linked through the purchase email. | 2026-09-02T16:54:09Z |
| [Ticket buyer guide: How to resell your tickets](https://help.showpass.com/hc/en-us/articles/20631252201623-Ticket-buyer-guide-How-to-resell-your-tickets) | Resale requires organizer enablement and eligible paid tickets. Listing creates a pending resale; after a sale, a failed original-payment refund triggers an email to update the payment method. | 2026-12-21T20:36:44Z |
| [Ticket buyer guide: How to return free tickets](https://help.showpass.com/hc/en-us/articles/26407193601175-Ticket-buyer-guide-How-to-return-free-tickets) | Where free returns are enabled, the buyer selects eligible free tickets in My Orders. A confirmed return produces a receipt, invalidates those tickets and returns inventory to the event. | 2026-12-21T20:37:34Z |
| [Ticket buyer guide: How to use your Ticket Credits](https://help.showpass.com/hc/en-us/articles/4416294309143-Ticket-buyer-guide-How-to-use-your-Ticket-Credits) | A buyer can redeem a ticket credit on an eligible event using an automatically offered credit, a selection prompt or the code from the confirmation email. Guest orders must be connected first. | 2026-03-30T19:45:27Z |
| [Ticket Buyer Guide: NFC Tickets: Customer Guide](https://help.showpass.com/hc/en-us/articles/27552439294487-Ticket-Buyer-Guide-NFC-Tickets-Customer-Guide) | NFC passes require a signed-in account to add tickets to Apple or Google Wallet. Entry uses the digital pass, and the changing code in My Orders makes a captured screenshot unsuitable. | 2026-12-21T20:37:36Z |
| [Ticket buyer guide: Requesting a refund](https://help.showpass.com/hc/en-us/articles/32560959492631-Ticket-buyer-guide-Requesting-a-refund) | The buyer guide directs refund requests to the organizer under the event’s policy and points protected purchases to a separate claim process. Check eligibility for any self-service refund flow separately. | 2025-11-04T21:02:00Z |
| [Ticket Buyer Guide: Showpass Official Resale](https://help.showpass.com/hc/en-us/articles/18150792867479-Ticket-Buyer-Guide-Showpass-Official-Resale) | The buyer selects tickets and reviews the refund before listing. This guide sends sellers to Support to cancel. The other resale guide describes withdrawal from My Orders. | 2025-10-20T00:58:19Z |

### New Buyer App

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Ticket buyer guide: Showpass Mobile App Guide](https://help.showpass.com/hc/en-us/articles/40754833403543-Ticket-buyer-guide-Showpass-Mobile-App-Guide) | Explore is the mobile buyer’s starting screen. Guest checkout is available, but saved events, upcoming tickets and in-app order management require an account. | 2026-12-21T20:38:27Z |

### Event Information

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Ticket buyer guide: How to contact an event organizer](https://help.showpass.com/hc/en-us/articles/360023663034-Ticket-buyer-guide-How-to-contact-an-event-organizer) | When organizer contact is enabled, buyers can message from their order or from Help & Info on the organizer profile. The order form fills the buyer identity and asks for the event, reason and message. | 2025-07-04T17:50:52Z |
| [Ticket buyer guide: How to join a waitlist for a sold-out event](https://help.showpass.com/hc/en-us/articles/17968932822039-Ticket-buyer-guide-How-to-join-a-waitlist-for-a-sold-out-event) | With waitlists enabled, a fully sold-out event can show Join Waitlist on its detail page. For a partially sold-out event, buyers join beside the affected ticket type. | 2026-12-21T20:38:00Z |
| [Ticket buyer guide: How to purchase and send a gift card](https://help.showpass.com/hc/en-us/articles/19103042194967-Ticket-buyer-guide-How-to-purchase-and-send-a-gift-card) | Gift-card checkout can include several recipients for one organizer. Scheduled delivery is described as noon local time on the chosen date. A mixed-organizer basket is ineligible. | 2026-12-21T20:39:04Z |
| [Ticket buyer guide: Pay over time with Affirm](https://help.showpass.com/hc/en-us/articles/33256018712215-Ticket-buyer-guide-Pay-over-time-with-Affirm) | The buyer guide identifies Affirm as the replacement for Showpass payment plans and Afterpay. It directs buyers to Affirm for financing terms. | 2026-10-07T18:53:34Z |
| [Ticket buyer guide: Upgrading your ticket at checkout](https://help.showpass.com/hc/en-us/articles/44076442972311-Ticket-buyer-guide-Upgrading-your-ticket-at-checkout) | An accepted upgrade replaces the original cart ticket before payment and shows the price difference. The buyer may keep the original or complete required details for extras on the replacement. | 2026-10-07T20:15:49Z |

### Ticket Transfers & Exchanges

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Ticket Buyer Guide: Donate Tickets to Kids Up Front Canada](https://help.showpass.com/hc/en-us/articles/4414533780759-Ticket-Buyer-Guide-Donate-Tickets-to-Kids-Up-Front-Canada) | This program accepts at least a pair of tickets from Canadian buyers. The documented buyer route is to transfer existing tickets to the applicable regional chapter. | 2026-09-28T18:43:04Z |
| [Ticket buyer guide: How to accept a ticket or product transfer](https://help.showpass.com/hc/en-us/articles/360023663894-Ticket-buyer-guide-How-to-accept-a-ticket-or-product-transfer) | The transfer recipient must sign in with the invited address and confirm the transfer. The accepted ticket or product then appears under that recipient’s Orders. | 2025-09-29T22:11:53Z |
| [Ticket buyer guide: How to exchange tickets for another event or date](https://help.showpass.com/hc/en-us/articles/360059361813-Ticket-buyer-guide-How-to-exchange-tickets-for-another-event-or-date) | For eligible exchanges, one temporary exchange can be active per buyer, with one hour to select a replacement from the same organizer. Same-level season-pass exchanges have a documented price-matching exception. | 2026-12-21T20:37:23Z |
| [Ticket buyer guide: How to make a charitable donation during checkout](https://help.showpass.com/hc/en-us/articles/360043062454-Ticket-buyer-guide-How-to-make-a-charitable-donation-during-checkout) | At review, a buyer can change the suggested donation, enter a custom amount or remove it before paying. The guide describes donations as non-refundable. | 2025-05-28T22:43:40Z |
| [Ticket buyer guide: How to transfer tickets or products](https://help.showpass.com/hc/en-us/articles/360023831873-Ticket-buyer-guide-How-to-transfer-tickets-or-products) | When transfers are enabled, a signed-in buyer selects items from an order; the guide describes phone verification on the first transfer and organizer-defined transfer limits. | 2026-12-21T20:37:41Z |
| [Ticket buyer guide: How to transfer, cancel, or return tickets and products](https://help.showpass.com/hc/en-us/articles/16818017606551-Ticket-buyer-guide-How-to-transfer-cancel-or-return-tickets-and-products) | A sender can correct the email on a pending transfer from its order details. Cancelling a pending transfer and returning a received item are separate actions. | 2026-12-21T20:36:49Z |

## Hosting an Event

### Advanced analytics

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How to cancel the Advanced Analytics Dashboard add-on](https://help.showpass.com/hc/en-us/articles/26842428142103-Organizer-guide-How-to-cancel-the-Advanced-Analytics-Dashboard-add-on) | Removing the Advanced Analytics add-on under Plan & Pricing ends access immediately and stops future charges for the add-on. | 2026-12-21T20:38:20Z |
| [Organizer guide: Understanding and activating Advanced Analytics](https://help.showpass.com/hc/en-us/articles/28344812312855-Organizer-guide-Understanding-and-activating-Advanced-Analytics) | Advanced Analytics is an add-on. The guide distinguishes immediately available industry dashboards from custom dashboards requiring setup, so entitlement and provisioning affect what an organizer can open. | 2026-12-21T20:37:37Z |

### All Access | Archive

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [All Access Act 1 \| February, 2026](https://help.showpass.com/hc/en-us/articles/39636251179159-All-Access-Act-1-February-2026) | February 2026 newsletter. It announces iPad kiosk sales and Web Box Office gift-card sales and redemptions. Consult the feature guides for setup and current availability. | 2026-09-18T16:57:21Z |
| [All Access Act 2 \| April, 2026](https://help.showpass.com/hc/en-us/articles/39636078078487-All-Access-Act-2-April-2026) | April 2026 newsletter. It introduces branding for emails and wallets and solicits beta participation for branded event pages. Treat it as an announcement. | 2026-09-18T16:57:21Z |
| [All Access Act 3 \| May, 2026](https://help.showpass.com/hc/en-us/articles/41071120126359-All-Access-Act-3-May-2026) | May 2026 newsletter pointer. The article body contains only an outbound link and provides no product behavior to test. | 2026-09-18T16:57:21Z |
| [All Access Act 4](https://help.showpass.com/hc/en-us/articles/43593110292631-All-Access-Act-4) | Archive pointer to All Access Act 4. The article body contains only a link and supplies no product behavior. | 2026-09-18T16:57:21Z |
| [All Access Act 5](https://help.showpass.com/hc/en-us/articles/43593116330391-All-Access-Act-5) | Archive pointer to All Access Act 5. The article body contains only a link and supplies no product behavior. | 2026-09-18T16:57:21Z |

### Box office (legacy)

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How to add and track seller commissions](https://help.showpass.com/hc/en-us/articles/360023663934-Organizer-guide-How-to-add-and-track-seller-commissions) | Seller commissions apply to Box Office sales. The guide directs organizers to configure cash and credit commission amounts at the event or ticket type before sales begin. | 2025-09-03T18:42:57Z |
| [Organizer guide: How to add external organizations as ticket sellers for your event](https://help.showpass.com/hc/en-us/articles/360023832913-Organizer-guide-How-to-add-external-organizations-as-ticket-sellers-for-your-event) | An organizer grants external seller access per ticket type. Allowed payment methods and visibility of full event statistics are separately configurable; restricted sellers see their own sales. | 2026-11-19T08:31:45Z |
| [Organizer guide: Selling custom ticket packages at the box office](https://help.showpass.com/hc/en-us/articles/4411313006871-Organizer-guide-Selling-custom-ticket-packages-at-the-box-office) | Box Office staff select an existing custom package and then choose its component tickets. The remaining-selection counter must reach the required quantity before continuing to cart. | 2026-11-19T05:50:06Z |
| [Organizer guide: Using Branded Sponsorship Portals (Dynamic Hold Links)](https://help.showpass.com/hc/en-us/articles/16057146161175-Organizer-guide-Using-Branded-Sponsorship-Portals-Dynamic-Hold-Links) | A branded hold lets recipients buy a subset of reserved offerings. Its maximum starts at one and applies across the offerings; the complimentary basic hold option precludes a branded hold. | 2026-10-14T18:14:52Z |

### Communicating with ticket buyers

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Basic email customizations](https://help.showpass.com/hc/en-us/articles/34023107321623-Organizer-guide-Basic-email-customizations) | Child-event email content overrides parent-event and venue defaults. Membership-group customization applies to membership mail, and the system template covers gaps. | 2026-12-21T20:39:02Z |
| [Organizer guide: Sending SMS messages to ticket buyers](https://help.showpass.com/hc/en-us/articles/360039425014-Organizer-guide-Sending-SMS-messages-to-ticket-buyers) | An SMS-enabled Organization chooses a saved customer segment and reviews message count and cost before sending. The guide limits SMS to operational Event updates. | 2026-03-30T20:25:56Z |

### Creating a venue map

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Seating maps and assigned seating](https://help.showpass.com/hc/en-us/articles/44546809508887-Organizer-guide-Seating-maps-and-assigned-seating) | Reusable seating maps belong to organization Spaces. Assign event ticket types to seats or GA areas on the event; building the space and managing the event require separate permissions. | 2026-11-20T17:03:33Z |

### Creating and editing events

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Cloning or duplicating an event](https://help.showpass.com/hc/en-us/articles/360023664234-Organizer-guide-Cloning-or-duplicating-an-event) | Clone creates a new draft from the selected event. The organizer updates the name, schedule and inventory as needed and publishes the copy separately. | 2026-11-19T00:02:09Z |
| [Organizer guide: Collect custom questions after payment](https://help.showpass.com/hc/en-us/articles/45986772273687-Organizer-guide-Collect-custom-questions-after-payment) | When an event collects questions after payment, a required checkbox explicitly set to require pre-payment acknowledgement stays in checkout. Other applicable answers are collected after purchase and appear in Will Call. | 2026-12-22T06:05:54Z |
| [Organizer guide: Creating an event - advanced settings](https://help.showpass.com/hc/en-us/articles/4409224366231-Organizer-guide-Creating-an-event-advanced-settings) | After creating a draft, organizers open Tickets to edit each ticket type’s settings. An event-level no-ticket message can explain a sold-out event or the absence of public ticket types. | 2026-11-20T20:01:12Z |
| [Organizer guide: Creating an event - basic settings](https://help.showpass.com/hc/en-us/articles/4409215871255-Organizer-guide-Creating-an-event-basic-settings) | Create the event draft before editing its link, banner and discovery visibility under Basic info. Publishing is a separate decision after saving the draft. | 2026-11-18T22:51:55Z |
| [Organizer guide: Event and ticket type passwords](https://help.showpass.com/hc/en-us/articles/4563790120983-Organizer-guide-Event-and-ticket-type-passwords) | Event passwords can be bounded by dates, kept active throughout sales or scoped to specific ticket types. Leaving the type selection blank grants access to all types covered by the event password. | 2026-12-21T20:38:48Z |
| [Organizer guide: Recurring events and time slot bookings](https://help.showpass.com/hc/en-us/articles/360058323834-Organizer-guide-Recurring-events-and-time-slot-bookings) | Recurring schedules support up to 36 generated entries in the listed interval modes. Inventory applies per occurrence, and editing an individual date scopes the change to that occurrence. | 2026-11-19T04:16:35Z |

### Custom organizer fees

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Custom fees and taxes](https://help.showpass.com/hc/en-us/articles/44546809413143-Organizer-guide-Custom-fees-and-taxes) | Rate cards distinguish channel, payment method, payer and item. The guide notes child ticket fees and taxes do not apply inside a package; check the package’s own fee configuration. | 2026-11-20T17:03:27Z |

### Facebook integration

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Enable hotel booking links for your events](https://help.showpass.com/hc/en-us/articles/26659711561239-Organizer-guide-Enable-hotel-booking-links-for-your-events) | Selecting HotelPlanner on an event controls its public accommodation link. The guide says the link in post-purchase email follows the organization accommodation setting. | 2026-11-19T00:04:57Z |
| [Organizer guide: Publishing your Showpass event to Facebook](https://help.showpass.com/hc/en-us/articles/360023832453-Organizer-guide-Publishing-your-Showpass-event-to-Facebook) | A Facebook page administrator can create a Facebook event from Showpass or link tickets to an existing one. For a new event, the organizer can edit the imported name and description. | 2025-09-03T18:45:25Z |

**Getting started as an organizer.** The public inventory contained no articles in this section.

### Google events integration

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer FAQ: How Google Events integration works with Showpass](https://help.showpass.com/hc/en-us/articles/28098585208599-Organizer-FAQ-How-Google-Events-integration-works-with-Showpass) | Google Events eligibility depends on a public, active event with a future end time and suitable category and venue data. Eligible records enter a nightly sync. Google display can vary by region. | 2026-12-21T20:38:43Z |
| [Organizer guide: Increasing visibility with Google Things to Do integration](https://help.showpass.com/hc/en-us/articles/11907067581463-Organizer-guide-Increasing-visibility-with-Google-Things-to-Do-integration) | Google Things to Do eligibility depends on the address, matching prices and event setup. Assigned seating, all-free inventory, custom questions and durations over 24 hours are among the documented exclusions. | 2026-10-07T18:34:37Z |
| [Organizer guide: Setting up events for Google Events integration](https://help.showpass.com/hc/en-us/articles/28119062252311-Organizer-guide-Setting-up-events-for-Google-Events-integration) | Google Events setup depends on a complete address and category-specific records, such as a MusicBrainz artist or home and away teams. Eligible events enter a nightly feed. | 2026-11-19T03:29:29Z |

### Mailing integrations

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Campaign Monitor Integration](https://help.showpass.com/hc/en-us/articles/11906992516247-Organizer-guide-Campaign-Monitor-Integration) | Campaign Monitor authorization enables list creation and adding filtered customers to a list. Campaign design, delivery and analysis open in Campaign Monitor. | 2026-12-21T20:39:01Z |
| [Organizer integration guide: Syncing ticket buyer emails to Mailchimp](https://help.showpass.com/hc/en-us/articles/6501056838423-Organizer-integration-guide-Syncing-ticket-buyer-emails-to-Mailchimp) | Mailchimp sync sends first name, last name and email to one list. A required custom field on that list can prevent sync. Marketing email is sent from Mailchimp. | 2025-09-03T18:44:48Z |

### NEW Dashboard pages

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Abandoned carts](https://help.showpass.com/hc/en-us/articles/44548497066647-Organizer-guide-Abandoned-carts) | An expired basket with tickets and a known customer email can trigger one recovery email for that basket. A sold-out event or one without available ticket types suppresses the email. | 2026-11-20T17:03:21Z |
| [Organizer guide: Check-in](https://help.showpass.com/hc/en-us/articles/44548335493143-Organizer-guide-Check-in) | Dashboard Check In can reverse a ticket scan so it is usable again. Scan the child tickets for a package. The mobile app supplies the offline scanning workflow. | 2026-11-20T20:02:03Z |
| [Organizer guide: Creating and editing products](https://help.showpass.com/hc/en-us/articles/44548399042071-Organizer-guide-Creating-and-editing-products) | Create a category before creating a product. Each variant has its own inventory, price, status and purchase limit. Save each editor tab separately. | 2026-11-20T17:03:50Z |
| [Organizer guide: Custom fees and taxes](https://help.showpass.com/hc/en-us/articles/44548381984279-Organizer-guide-Custom-fees-and-taxes) | An organization rate can be overridden lower down for an event, ticket type, product or variant. A package does not collect the separate fees on its child ticket types. | 2026-11-20T17:03:27Z |
| [Organizer guide: Organization settings](https://help.showpass.com/hc/en-us/articles/44548416916887-Organizer-guide-Organization-settings) | Organization settings supply defaults such as address, terms and branding to new events. Editing organization information and managing employees require distinct permissions. | 2026-11-20T20:01:17Z |
| [Organizer guide: Payouts](https://help.showpass.com/hc/en-us/articles/44548302723223-Organizer-guide-Payouts) | Payouts settle eligible sales for a period into the authorized bank account. Report Breakdown controls grouping. Use the Payout ID to investigate a specific settlement. | 2026-11-20T20:01:58Z |
| [Organizer guide: Product availability and checkout add-ons](https://help.showpass.com/hc/en-us/articles/44548408290071-Organizer-guide-Product-availability-and-checkout-add-ons) | New products start with sales channels disabled. Venue page visibility, staff Box Office visibility and checkout add-ons each control a different way to buy. | 2026-11-20T17:04:02Z |
| [Organizer guide: Product categories and sorting](https://help.showpass.com/hc/en-us/articles/44548364282647-Organizer-guide-Product-categories-and-sorting) | The category name and sort order determine the tabs on the organizer’s public page. The organizer can also set the order of products inside each category. | 2026-11-20T17:03:55Z |
| [Organizer guide: Products](https://help.showpass.com/hc/en-us/articles/44548337148439-Organizer-guide-Products) | Each product belongs to one category and can have multiple independently priced variants. Shipping and pickup require fulfillment features to be enabled. | 2026-11-20T17:03:44Z |
| [Organizer guide: Reports](https://help.showpass.com/hc/en-us/articles/44548469245975-Organizer-guide-Reports) | A saved report retains its scope, columns and delivery settings. Check recurring recipients before saving, especially for Will Call and other exports containing customer details. | 2026-11-20T17:03:14Z |
| [Organizer guide: Seating maps and assigned seating](https://help.showpass.com/hc/en-us/articles/44548476314775-Organizer-guide-Seating-maps-and-assigned-seating) | A venue space can be reused across events. Seat and GA-area ticket assignments belong to each event. Create season-pass ticket batches before the individual events have sales. | 2026-11-20T17:03:33Z |
| [Organizer guide: Ticket credits](https://help.showpass.com/hc/en-us/articles/44548445306775-Organizer-guide-Ticket-credits) | Buying the issuing ticket type provides a code. Each credit covers one eligible redeemable ticket. Excluding the issuing ticket from the confirmation email suppresses its ticket PDF while allowing the credit email. | 2026-11-20T17:03:38Z |
| [Organizer guide: Upselling events](https://help.showpass.com/hc/en-us/articles/44548447165847-Organizer-guide-Upselling-events) | The event upsell list is organization-wide. Selecting a seated upsell opens its map. Password-protected events and custom packages are excluded. | 2026-11-20T17:03:08Z |

### NEW Transactions page

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Actions within an order](https://help.showpass.com/hc/en-us/articles/42607994681239-Actions-within-an-order) | Ticket actions in an expanded order require selecting at least one item. Undo check-in makes the selected ticket scannable again. Membership check-in uses the dedicated page. | 2026-12-21T20:38:15Z |
| [Finding and reading transactions](https://help.showpass.com/hc/en-us/articles/42607912017303-Finding-and-reading-transactions) | Selection totals follow the active transaction filters and display refunds as negative amounts. An exchange adjustment and the new exchange-credit purchase are separate records. | 2026-10-14T18:15:06Z |
| [Refunds and voids](https://help.showpass.com/hc/en-us/articles/42608093612695-Refunds-and-voids) | The refund destination is either the original payment source or organizer credit. Base refund excludes organizer and Showpass service fees; refunding Showpass fees with the invoiced option charges those fees back to the organizer. | 2026-12-21T20:38:42Z |
| [Transactions page FAQ](https://help.showpass.com/hc/en-us/articles/42608113720215-Transactions-page-FAQ) | An exchange can produce an Exchange adjustment and a sale tagged Exchange Credit. For check-in, transaction breakdown supports ticket check-in and undo; membership check-in uses its own page. | 2026-08-10T15:39:32Z |
| [Transactions page overview](https://help.showpass.com/hc/en-us/articles/42607823779735-Transactions-page-overview) | The existing Transactions address and the Box Office Transactions tab give staff access to the same order-management surface. | 2026-08-10T15:39:32Z |
| [Your Transactions page is changing on August 17](https://help.showpass.com/hc/en-us/articles/42651910092439-Your-Transactions-page-is-changing-on-August-17) | Migration notice. The updated Transactions action menu houses voids and name changes. Selected tickets can be reprinted from an expanded invoice. The dated rollout instructions need separate confirmation. | 2026-12-21T20:36:46Z |

### Refunding, exchanging & voiding tickets

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Event organizer FAQ: Refund Protection](https://help.showpass.com/hc/en-us/articles/35742138028695-Event-organizer-FAQ-Refund-Protection) | For an approved protection claim, Teak pays the buyer outside organizer settlement and Showpass voids the ticket. A seller-issued refund follows a different process. | 2026-02-24T21:54:54Z |
| [Organizer guide: How to enable and configure ticket exchanges](https://help.showpass.com/hc/en-us/articles/15277304630551-Organizer-guide-How-to-enable-and-configure-ticket-exchanges) | A buyer account enables eligible item-level exchanges. Box Office exchanges for buyers without accounts use the full-order flow. Packages, group sales and discounts can also affect eligibility. | 2026-11-18T23:45:24Z |
| [Organizer guide: How to manage free ticket returns](https://help.showpass.com/hc/en-us/articles/26407134574743-Organizer-guide-How-to-manage-free-ticket-returns) | The guide includes complimentary, zero-price and fully discounted tickets in free returns. Organization enablement is required, and an organizer can disallow free returns for a specific ticket type. | 2026-12-21T20:37:53Z |
| [Organizer guide: How to send refund request emails](https://help.showpass.com/hc/en-us/articles/4577712809495-Organizer-guide-How-to-send-refund-request-emails) | The Organizer selects recipients, expiry and refund type in Email guests. For a transferred ticket, the refund goes to the original purchaser. The exchange button is optional alongside the refund request. | 2026-11-19T06:00:33Z |

### Registering your account

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Multi-factor authentication (MFA)](https://help.showpass.com/hc/en-us/articles/26847107728407-Organizer-guide-Multi-factor-authentication-MFA) | The guide describes an emailed six-digit login code for accounts with sensitive financial or reporting access. Accounts used only for scanning or selling are described as outside this requirement. | 2026-01-22T19:09:34Z |
| [Organizer guide: Registering an organization](https://help.showpass.com/hc/en-us/articles/27451733492119-Organizer-guide-Registering-an-organization) | A signed-in account can register an organization, choose its plan and reach its Dashboard. For an existing organization, the documented route is to request access from its owner. | 2026-01-22T19:09:34Z |
| [Organizer guide: Verifying your organization](https://help.showpass.com/hc/en-us/articles/37866549744791-Organizer-guide-Verifying-your-organization) | Before payout, the organizer supplies its business and event description, public presence and responsible contact for verification and review. | 2026-01-22T19:14:31Z |

### Running & understanding reports

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Abandoned carts](https://help.showpass.com/hc/en-us/articles/44546823236887-Organizer-guide-Abandoned-carts) | An identifiable, expired basket can trigger one recovery email. Recovery rebuilds the items still available. The recovered amount reflects the completed purchase through the link. | 2026-11-20T17:03:21Z |
| [Organizer guide: Financial terms glossary](https://help.showpass.com/hc/en-us/articles/5553242669335-Organizer-guide-Financial-terms-glossary) | The glossary defines service fees as Showpass plus processing fees. Net sales accounts for refunds and discounts, while net revenue also deducts applicable charges identified in the glossary. | 2026-10-07T20:14:55Z |
| [Organizer guide: Reports](https://help.showpass.com/hc/en-us/articles/44546776946199-Organizer-guide-Reports) | Reports are saved configurations with a type, scope, columns and delivery method. Users need Manage Reports; generating a file and scheduling future email deliveries are separate actions. | 2026-11-20T17:03:14Z |
| [Organizer guide: Understanding gift card fees, payouts, and reporting](https://help.showpass.com/hc/en-us/articles/19240001345815-Organizer-guide-Understanding-gift-card-fees-payouts-and-reporting) | Eligible unredeemed gift cards can receive a monthly advance of up to half their value less fees. Remaining value settles as cards are redeemed. | 2026-10-07T20:14:56Z |

### Tax collection configuration

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How to apply taxes to fees (requires setup by Showpass)](https://help.showpass.com/hc/en-us/articles/13425240966423-Organizer-guide-How-to-apply-taxes-to-fees-requires-setup-by-Showpass) | After Showpass enables tax on fees, a custom fee can reference tax rate cards whose item scope includes Fee. The tax is added to the fee and follows its payer setting. | 2026-11-19T03:01:39Z |
| [Tax & fees variances](https://help.showpass.com/hc/en-us/articles/36817929927191-Tax-fees-variances) | For tax reconciliation, sum the rounded taxes charged on individual lines. Applying the rate once to aggregate revenue can produce a different cent total. | 2025-12-05T21:23:50Z |

### Tracking links

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Creating and using custom tracking links](https://help.showpass.com/hc/en-us/articles/360023663874-Organizer-guide-Creating-and-using-custom-tracking-links) | A custom tracking link can reveal selected Sellers Only ticket types to people using that link. A checkout link instead supplies a starting ticket quantity. | 2026-11-19T03:43:17Z |
| [Organizer guide: Creating checkout links for faster ticket sales](https://help.showpass.com/hc/en-us/articles/360025504993-Organizer-guide-Creating-checkout-links-for-faster-ticket-sales) | A checkout link opens checkout with an editable starting quantity. The guide excludes assigned-seating events and directs staff to Tracking links to see visits and conversions. | 2026-11-19T03:43:45Z |
| [Organizer guide: Creating employee tracking links for event sales](https://help.showpass.com/hc/en-us/articles/360023664054-Organizer-guide-Creating-employee-tracking-links-for-event-sales) | The Box Office event’s shareable employee link attributes sales to that employee for that event. Separate events require separate links; tracking stats appear under Promote. | 2026-11-19T03:56:04Z |
| [Organizer guide: How to create and use affiliate tracking links](https://help.showpass.com/hc/en-us/articles/360023664114-Organizer-guide-How-to-create-and-use-affiliate-tracking-links) | An affiliate link can redirect to the organizer page or another configured destination and attribute sales across multiple events or products. | 2026-11-19T03:44:08Z |
| [Organizer guide: Quick Purchase Links](https://help.showpass.com/hc/en-us/articles/31730776398487-Organizer-guide-Quick-Purchase-Links) | Quick Purchase links target an event and ticket type and can hide other types. A successful purchase offers immediate ticket download with the barcode on the order screen. | 2026-12-21T20:39:02Z |
| [Organizer guide: Understanding and using tracking links](https://help.showpass.com/hc/en-us/articles/360023663754-Organizer-guide-Understanding-and-using-tracking-links) | Custom tracking links can expose event ticket types restricted to sellers. Employee and affiliate links track different sources of sales. | 2026-11-19T03:46:04Z |

### Transactions

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How to change the names on guest tickets](https://help.showpass.com/hc/en-us/articles/360039422774-Organizer-guide-How-to-change-the-names-on-guest-tickets) | In Transactions, staff can change the name for an entire order, a ticket grouping or a specific ticket. Open ticket details to target one named ticket. | 2026-11-19T05:19:51Z |

### Understanding Showpass & payment processing fees

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Fee calculation update (effective February 17, 2026)](https://help.showpass.com/hc/en-us/articles/38384868289431-Organizer-guide-Fee-calculation-update-effective-February-17-2026) | The February 2026 update describes rounding fees and taxes for each purchased item before summing them. Identically priced tickets can therefore total differently from a single grouped calculation. | 2026-02-13T16:37:27Z |
| [Organizer guide: How to absorb Showpass fees into ticket prices for door sales](https://help.showpass.com/hc/en-us/articles/26937217042711-Organizer-guide-How-to-absorb-Showpass-fees-into-ticket-prices-for-door-sales) | A Sellers Only door ticket can absorb fees to give staff a flat in-person price. Absorbed Showpass fees still reduce the organizer’s payout. | 2025-09-04T16:08:13Z |
| [Organizer guide: How to configure Showpass and processing fee absorption](https://help.showpass.com/hc/en-us/articles/4409784682007-Organizer-guide-How-to-configure-Showpass-and-processing-fee-absorption) | Showpass and processing fee absorption can be configured independently. Ticket-type choices take precedence over event settings, which otherwise inherit the organization defaults. | 2026-11-19T02:38:19Z |
| [Organizer guide: Understanding fee calculation changes](https://help.showpass.com/hc/en-us/articles/4412610030999-Organizer-guide-Understanding-fee-calculation-changes) | Under the documented calculation configuration, percentage organizer fees use the pre-discount ticket value. Processing fees are calculated last on the post-discount total including other charges. | 2026-12-21T20:38:43Z |

### Web box office (updated)

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Box Office: Sell tickets, products, and memberships](https://help.showpass.com/hc/en-us/articles/26289111537303-Organizer-guide-Box-Office-Sell-tickets-products-and-memberships) | In a Box Office cash sale, the till displays change but reporting records the sale amount. The amount tendered and change handed back are separate from the reported payment. | 2026-12-21T20:37:06Z |
| [Organizer guide: Box Office: Settings, Square integration, and Auto Check-in](https://help.showpass.com/hc/en-us/articles/26289298110871-Organizer-guide-Box-Office-Settings-Square-integration-and-Auto-Check-in) | Box Office settings distinguish connecting the organization’s Square account from pairing an individual terminal. The Box Office auto check-in toggle applies across tickets processed there. | 2026-12-21T20:36:43Z |
| [Organizer guide: How to apply and manage ticket credits in the Box Office](https://help.showpass.com/hc/en-us/articles/24011700769047-Organizer-guide-How-to-apply-and-manage-ticket-credits-in-the-Box-Office) | Add an eligible ticket before applying a ticket credit in Box Office. A flex credit can stay available after redemption while uses remain. Account credit applies at order level. | 2026-12-21T20:38:04Z |
| [Organizer guide: How to create and customize a Group Sale in the Box Office](https://help.showpass.com/hc/en-us/articles/24013572149783-Organizer-guide-How-to-create-and-customize-a-Group-Sale-in-the-Box-Office) | A Box Office Group Sale starts with selected inventory and an assigned customer. The resulting hold can be customized into a sponsor page for tickets, memberships or products. | 2026-12-21T20:37:32Z |
| [Organizer guide: How to create and manage holds in the Box Office](https://help.showpass.com/hc/en-us/articles/24013431475991-Organizer-guide-How-to-create-and-manage-holds-in-the-Box-Office) | A Box Office hold reserves selected inventory for a customer with optional expiry. Staff can send its link at creation or later, and the hold can be split, processed or released. | 2026-12-21T20:39:01Z |
| [Organizer guide: How to manage ticket exchanges from the Box Office](https://help.showpass.com/hc/en-us/articles/23928639883159-Organizer-guide-How-to-manage-ticket-exchanges-from-the-Box-Office) | For a Box Office exchange, unused credit expires after an hour. Completing the replacement voids the exchanged tickets. A guest order without a linked account must be exchanged as a whole. | 2026-12-21T20:38:15Z |
| [Organizer guide: How to manage transactions in the Box Office](https://help.showpass.com/hc/en-us/articles/24013731379735-Organizer-guide-How-to-manage-transactions-in-the-Box-Office) | Box Office Transactions can find orders by buyer name or email. Staff select specific ticket lines for manual check-in; the transaction menu also supports ticket email and receipt reprint. | 2026-12-21T20:38:11Z |
| [Organizer guide: How to sell assigned seating in the Box Office](https://help.showpass.com/hc/en-us/articles/24012142024727-Organizer-guide-How-to-sell-assigned-seating-in-the-Box-Office) | In Box Office, selecting a seat with one ticket type adds it immediately. A seat with several types prompts for a choice before returning to the cart. | 2026-12-21T20:37:30Z |
| [Organizer guide: How to use Access Pin for secure Box Office actions](https://help.showpass.com/hc/en-us/articles/24012357762071-Organizer-guide-How-to-use-Access-Pin-for-secure-Box-Office-actions) | A manager’s generated four-digit Access Pin permits a temporary Box Office permission override. Regenerating the PIN invalidates its predecessor; exit override mode to restore staff permissions. | 2026-12-21T20:38:15Z |
| [Organizer guide: How to use Attendance View to manage assigned seating](https://help.showpass.com/hc/en-us/articles/29197775330583-Organizer-guide-How-to-use-Attendance-View-to-manage-assigned-seating) | On an assigned-seating Box Office map, Reserved displays sold seats. Staff can hover to identify the buyer and select the seat to open the linked transaction. | 2026-12-21T20:38:20Z |
| [Organizer guide: How to use Group Sale mode in the Box Office](https://help.showpass.com/hc/en-us/articles/24013636718743-Organizer-guide-How-to-use-Group-Sale-mode-in-the-Box-Office) | Group Sale mode lets Box Office staff change the cart subtotal and assign a bulk order to a customer group. The guide also includes assigned-seat group sales. | 2026-12-21T20:37:29Z |
| [Organizer guide: Selling and redeeming gift cards in the Box Office](https://help.showpass.com/hc/en-us/articles/38395564636695-Organizer-guide-Selling-and-redeeming-gift-cards-in-the-Box-Office) | At Box Office, the sender is selected before selling a gift card, and staff can redeem a code in the Discount field. Online redemption first converts the code to credit on the buyer’s account. | 2026-06-15T20:50:50Z |

### Creating and managing events

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Create your first attraction page](https://help.showpass.com/hc/en-us/articles/45709316991383-Organizer-guide-Create-your-first-attraction-page) | An attraction calendar belongs to a separate non-recurring host. Add a recurring parent once to include its dates, and put purchasable ticket types on the underlying events. | 2026-12-10T21:12:20Z |
| [Organizer guide: What you can add to an attraction page](https://help.showpass.com/hc/en-us/articles/31728238959767-Organizer-guide-What-you-can-add-to-an-attraction-page) | Attraction pages can combine event calendars, single events, products and memberships in a chosen display order. A section’s type locks once it contains an item. | 2026-12-10T21:12:14Z |

### Setting up your organizer profile

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Organization settings](https://help.showpass.com/hc/en-us/articles/44546760526615-Organizer-guide-Organization-settings) | Manage Organization Info controls settings edits, while employee management requires Manage Employees. New events inherit applicable organization defaults, including address, terms and branding. | 2026-11-20T20:01:18Z |
| [Organizer guide: Set organization-level contact preferences](https://help.showpass.com/hc/en-us/articles/360044988213-Organizer-guide-Set-organization-level-contact-preferences) | The organization chooses the inbox for buyer inquiries and must enable customer email contact for that route to work. | 2026-09-28T18:43:02Z |
| [Organizer guide: Upselling events](https://help.showpass.com/hc/en-us/articles/44546809479959-Organizer-guide-Upselling-events) | Event upsells use one organization-wide list or automatically chosen eligible events. Assigned seating is optional; password-protected events and custom packages are excluded. | 2026-11-20T17:03:08Z |

### Ticket settings

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How to set up Item Upgrades and Upsells](https://help.showpass.com/hc/en-us/articles/45899086659479-Organizer-guide-How-to-set-up-Item-Upgrades-and-Upsells) | An upgrade replaces the qualifying basket item. A ticket upsell retains that item and adds the extra. Selecting a seat or area on a map excludes the upgrade offer. | 2026-12-22T05:43:18Z |
| [Organizer guide: Pay What You Can Ticket Types](https://help.showpass.com/hc/en-us/articles/29914429557015-Organizer-guide-Pay-What-You-Can-Ticket-Types) | Pay What You Can uses the face value as a price choice and allows up to five added presets. The guide sets a five-dollar minimum for paid options and a separate option for free tickets. | 2026-12-21T20:38:55Z |
| [Organizer guide: Setting low inventory warnings for ticket sales](https://help.showpass.com/hc/en-us/articles/4419539542295-Organizer-guide-Setting-low-inventory-warnings-for-ticket-sales) | Low-inventory warnings inherit the organization thresholds unless overridden. An event or ticket type can suppress them, and a configured remaining-quantity display takes precedence over percentage messages. | 2026-11-19T02:37:45Z |
| [Organizer guide: Setting ticket transfer limits](https://help.showpass.com/hc/en-us/articles/44076428706711-Organizer-guide-Setting-ticket-transfer-limits) | Classic Dashboard guide specifies a positive whole-number transfer limit and directs organizers to Support for event overrides. The other transfer-limits guide documents a self-service event setting. | 2026-10-07T20:15:49Z |
| [Organizer guide: Setting ticket transfer limits](https://help.showpass.com/hc/en-us/articles/44244702478615-Organizer-guide-Setting-ticket-transfer-limits) | Transfer eligibility is set on the ticket type. An eligible ticket inherits the organization’s transfer-count limit unless the event sets its own. A separate guide describes overrides as support-managed. | 2026-10-14T17:38:24Z |
| [Organizer guide: Ticket auto release guide](https://help.showpass.com/hc/en-us/articles/6832675171607-Organizer-guide-Ticket-auto-release-guide) | Tiered auto-release can be configured after saving the event and ticket types. A rule on the preceding type releases the next type at the configured remaining inventory and saves immediately. | 2026-11-19T02:06:43Z |
| [Organizer guide: Ticket type advanced settings](https://help.showpass.com/hc/en-us/articles/10242190575511-Organizer-guide-Ticket-type-advanced-settings) | Ticket-type settings can enforce per-transaction quantity limits, credit-only purchase, auto check-in or scan limits. Each setting applies to the edited ticket type. | 2026-11-20T20:01:35Z |

### Adding and managing employees

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Adding and managing your organizations employees using default system roles](https://help.showpass.com/hc/en-us/articles/360023832513-Organizer-guide-Adding-and-managing-your-organizations-employees-using-default-system-roles) | Individual employee invites accept a selected role. CSV uploads assign one role per file; the documented Scanner, Seller and Past employees roles grant different access. | 2026-11-18T23:51:54Z |
| [Organizer guide: Creating and managing employee custom roles and permissions](https://help.showpass.com/hc/en-us/articles/31804743613847-Organizer-guide-Creating-and-managing-employee-custom-roles-and-permissions) | Organization → Team → Permissions shows permissions by role. A custom role can be named, granted individual capabilities and assigned to employees; permission changes save automatically. | 2026-10-14T17:37:09Z |

### Adding policies, terms and conditions

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Add terms and conditions at the organization or event level](https://help.showpass.com/hc/en-us/articles/360023833273-Organizer-guide-Add-terms-and-conditions-at-the-organization-or-event-level) | An Event can supply its own terms URL in place of the Organization policy. Check the link and required acknowledgement at buyer checkout for each configuration. | 2026-11-18T23:44:06Z |
| [Organizer guide: How to set refund policies at the organization and event level](https://help.showpass.com/hc/en-us/articles/360023833053-Organizer-guide-How-to-set-refund-policies-at-the-organization-and-event-level) | An event-specific refund policy overrides the organization’s Legal default. Buyers can read the effective policy under Help & Info on the event. | 2026-11-18T23:44:25Z |

### Multi-organizations

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Campus Discovery Page](https://help.showpass.com/hc/en-us/articles/41426687217943-Organizer-guide-Campus-Discovery-Page) | Parent-venue scoping automatically includes published events from newly added child organizations. A campus page scoped to an explicit venue list requires that list to be updated. | 2026-06-23T18:09:43Z |
| [Organizer guide: Event Approval Workflow](https://help.showpass.com/hc/en-us/articles/41409501339671-Organizer-guide-Event-Approval-Workflow) | Parent approval unlocks publication. The child venue still has to publish the approved event. An existing child event may require a save to enter the configured workflow. | 2026-12-21T20:34:54Z |
| [Organizer guide: Suborganizations](https://help.showpass.com/hc/en-us/articles/11908231900823-Organizer-guide-Suborganizations) | Suborganization registration requires feature enablement and a unique internal organization code. Submission emails the parent organization’s recipients for approval before activation. | 2026-11-19T04:04:26Z |
| [Organizer guide: Switching between multiple organizations](https://help.showpass.com/hc/en-us/articles/360023664154-Organizer-guide-Switching-between-multiple-organizations) | An employee affiliated with multiple organizations under one email can switch from the Dashboard organization icon. The selected organization determines which Dashboard they see. | 2026-11-18T23:58:09Z |

**Venue maps & assigned seating events.** The public inventory contained no articles in this section.

### Branding

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Branded digital wallets](https://help.showpass.com/hc/en-us/articles/39349788257559-Organizer-guide-Branded-digital-wallets) | Wallet pass branding inherits venue logo and colors. The guide describes iOS-version-specific fields, so verify the saved pass on the target device and OS. | 2026-04-13T23:38:33Z |
| [Organizer guide: Branded event pages](https://help.showpass.com/hc/en-us/articles/39349786512151-Organizer-guide-Branded-event-pages) | Beta guide. The venue theme applies across checkout, memberships and hold links. Event detail pages can have separate layout settings. Custom fonts are described as email-only. | 2026-03-30T22:58:25Z |
| [Organizer guide: Branding suite](https://help.showpass.com/hc/en-us/articles/39349732578583-Organizer-guide-Branding-suite) | Venue branding establishes defaults for event surfaces and transactional email. Event-level settings can override specific fields. The heading and body font settings apply to email. | 2026-03-30T22:59:07Z |

**Fees & taxes.** The public inventory contained no articles in this section.

### Getting paid for your events

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How and when payouts are issued](https://help.showpass.com/hc/en-us/articles/360023662874-Organizer-guide-How-and-when-payouts-are-issued) | The guide describes payout generation on the Monday after an event ends, shifted for holidays. Bank posting and temporary holdbacks can delay when the organizer actually receives funds. | 2026-11-20T20:01:30Z |
| [Organizer guide: How to reconcile your Showpass payouts](https://help.showpass.com/hc/en-us/articles/5556292495383-Organizer-guide-How-to-reconcile-your-Showpass-payouts) | Compare a payout with related invoices when reconciling a deposit. The Settlement Report itemizes the payout, while the event summary provides a higher-level view. | 2026-11-20T20:01:40Z |
| [Organizer guide: Payouts](https://help.showpass.com/hc/en-us/articles/44546823259799-Organizer-guide-Payouts) | Product sales settle separately alongside Event payouts while Events are on sale. With only Products selling, the Organization’s backup frequency controls settlement. | 2026-11-20T20:01:58Z |

**Box office.** The public inventory contained no articles in this section.

### Ticket buyer management & support

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: 2025 updated: Customer segmentation tool](https://help.showpass.com/hc/en-us/articles/37999040356503-Organizer-guide-2025-updated-Customer-segmentation-tool) | The Customers audience builder operates across the organizer’s network. Staff can refine a generated audience with filters, save the segment and reuse it for email or SMS campaigns. | 2026-03-30T20:26:03Z |
| [Organizer guide: Collecting ticket buyer information using custom questions](https://help.showpass.com/hc/en-us/articles/4408550127255-Organizer-guide-Collecting-ticket-buyer-information-using-custom-questions) | Questions can apply per ticket, to selected ticket types, or to Box Office collection. The guide places collected answers in Will Call and the post-purchase message in the confirmation email. | 2026-11-19T02:15:57Z |
| [Organizer guide: Downloading the Will Call report for single or multiple events](https://help.showpass.com/hc/en-us/articles/360023832473-Organizer-guide-Downloading-the-Will-Call-report-for-single-or-multiple-events) | Will Call exports use the Events, Ticket Types and Products selected in Check-in. A single Event can prefill setup, while a multi-Event export starts at Operations → Check-in. | 2026-11-19T05:13:11Z |
| [Organizer guide: How Affirm works as a payment option for ticket buyers](https://help.showpass.com/hc/en-us/articles/17829970942487-Organizer-guide-How-Affirm-works-as-a-payment-option-for-ticket-buyers) | The guide identifies Affirm as the pay-over-time option succeeding Afterpay and Showpass payment plans. It does not specify buyer eligibility. | 2026-10-07T18:53:34Z |
| [Organizer guide: Using the Network Management dashboard](https://help.showpass.com/hc/en-us/articles/9990475420951-Organizer-guide-Using-the-Network-Management-dashboard) | The Network Management guide describes customer spend, saved communication preferences and filters, plus separate staff and seller views. Verify the relevant Dashboard generation before using its navigation. | 2026-12-21T20:38:05Z |

### Discounts

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Creating auto discounts for bulk or tiered purchases](https://help.showpass.com/hc/en-us/articles/360039924413-Organizer-guide-Creating-auto-discounts-for-bulk-or-tiered-purchases) | Auto discounts can trigger from spend, item-type quantity or total basket quantity. Tiered thresholds can change the amount and the configured application determines which items receive it. | 2026-12-21T20:36:38Z |
| [Organizer guide: How to bulk generate discount codes](https://help.showpass.com/hc/en-us/articles/360023663074-Organizer-guide-How-to-bulk-generate-discount-codes) | Bulk discount generation runs after saving. CSV download appears when generation finishes. Deactivating the group is described as permanently removing its generated codes. | 2026-12-21T20:36:46Z |
| [Organizer guide: How to create and manage discount codes](https://help.showpass.com/hc/en-us/articles/360023832233-Organizer-guide-How-to-create-and-manage-discount-codes) | Discount scope can cover a basket or eligible individual items. Editing a previously used code changes future uses while preserving completed purchases. | 2026-12-21T20:38:30Z |

### Ticket packages

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Creating a preset ticket package](https://help.showpass.com/hc/en-us/articles/18024942210711-Organizer-guide-Creating-a-preset-ticket-package) | Purchasing the parent of a preset package issues the fixed child ticket bundle. Buyers of that parent receive the same selections even when children belong to different events. | 2026-11-19T05:35:50Z |
| [Organizer guide: How to create and sell custom ticket packages](https://help.showpass.com/hc/en-us/articles/360039351054-Organizer-guide-How-to-create-and-sell-custom-ticket-packages) | With a custom package, buyers or Box Office staff select eligible child ticket types. The purchase includes the parent and the selected children rather than a fixed bundle. | 2026-11-19T05:36:13Z |

### Memberships & Season Passes

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Adding benefits to memberships](https://help.showpass.com/hc/en-us/articles/39131612532503-Organizer-guide-Adding-benefits-to-memberships) | A daily scan benefit limits scans per day. Event scan access, issued tickets and discounts grant different entitlements. A level-specific benefit applies only to its tier. | 2026-11-18T23:50:28Z |
| [Organizer guide: Building memberships](https://help.showpass.com/hc/en-us/articles/39131600169879-Organizer-guide-Building-memberships) | Group-level benefits apply across its membership levels. Group visibility can be public, seller-only or accessible by direct link, and saving a new group initially creates a draft. | 2026-11-18T23:28:48Z |
| [Organizer guide: Offering discounts on memberships](https://help.showpass.com/hc/en-us/articles/39132237515287-Organizer-guide-Offering-discounts-on-memberships) | A membership discount can target selected memberships or levels, with a fixed or percentage reduction. Overall usage, per-customer usage and per-member item limits are separate controls. | 2026-11-18T23:33:01Z |
| [Organizer guide: Overview of memberships and season passes](https://help.showpass.com/hc/en-us/articles/39131538553111-Organizer-guide-Overview-of-memberships-and-season-passes) | A season pass can be built from a membership group, priced levels and benefits. Issuing tickets as dates become available and offering season renewal are separate steps. | 2026-03-18T18:08:56Z |
| [Organizer guide: Quick guide to season renewals](https://help.showpass.com/hc/en-us/articles/39132928061335-Organizer-guide-Quick-guide-to-season-renewals) | For a new season on an existing membership, re-add the issue-tickets benefit before sales or renewals. The guide places the renewal deadline before general sales so members can retain seats. | 2026-03-18T18:08:55Z |
| [Organizer guide: Setting up season pass renewals](https://help.showpass.com/hc/en-us/articles/39132191264279-Organizer-guide-Setting-up-season-pass-renewals) | A renewal window gives members first access to their seats; members can renew, change level or decline. Unrenewed seats are released once the deadline passes. | 2026-03-18T18:08:54Z |
| [Organizer guide: Setting up season passes for hockey teams](https://help.showpass.com/hc/en-us/articles/39132894840215-Organizer-guide-Setting-up-season-passes-for-hockey-teams) | Season pass holders select seats, then receive individual game tickets through batches. The guide distinguishes those issued game tickets from playoff hold links that offer first access to purchase. | 2026-11-20T20:01:46Z |
| [Organizer guide: Single game exchanges for membership holders](https://help.showpass.com/hc/en-us/articles/39132644401559-Organizer-guide-Single-game-exchanges-for-membership-holders) | Single-game exchanges require tickets issued by batch through a seasonal membership with revenue realization enabled before issuance. The guide says eligible memberships support both member and Box Office exchanges. | 2026-07-07T22:51:06Z |

### Ticket credits

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Finding a ticket credit code](https://help.showpass.com/hc/en-us/articles/360023833333-Organizer-guide-Finding-a-ticket-credit-code) | A signed-in buyer can inspect ticket credit usage and eligible events in Credits. Box Office staff can find a customer’s applicable ticket credit after adding the ticket type to the cart. | 2026-11-19T08:18:13Z |
| [Organizer guide: Ticket credits](https://help.showpass.com/hc/en-us/articles/44546760621079-Organizer-guide-Ticket-credits) | Each eligible issuing ticket grants a code with a set number of uses on configured redeemable tickets. Excluding the issuing ticket from confirmation suppresses its PDF while the credit code still arrives. | 2026-11-20T17:03:38Z |

**Reporting & analytics.** The public inventory contained no articles in this section.

### Integrations

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Troubleshooting Facebook event creation issues](https://help.showpass.com/hc/en-us/articles/360026778453-Organizer-guide-Troubleshooting-Facebook-event-creation-issues) | The Facebook guide lists a complete event address, integration access, eligible plan and accepted Facebook permissions as prerequisites. Confirm the current plan entitlement before diagnosing a listing issue. | 2026-11-19T03:11:28Z |

### Event changes

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: How to cancel an event and issue refunds](https://help.showpass.com/hc/en-us/articles/360046279893-Organizer-guide-How-to-cancel-an-event-and-issue-refunds) | For an eligible future event, confirming cancellation starts refunds and shows Refund in progress. Previous payout or initiated refund can block that workflow. Notify buyers separately beforehand. | 2026-11-19T06:13:08Z |
| [Organizer guide: How to email ticket buyers with event updates](https://help.showpass.com/hc/en-us/articles/360039920333-Organizer-guide-How-to-email-ticket-buyers-with-event-updates) | Email guests starts with every ticket type selected. Staff can narrow recipients for an operational event update; the guide says each sent email incurs a charge against the next payout. | 2026-11-19T05:58:22Z |
| [Organizer guide: How to postpone and reschedule an event](https://help.showpass.com/hc/en-us/articles/360045706274-Organizer-guide-How-to-postpone-and-reschedule-an-event) | Postponing without a new date displays a date to be determined. Existing tickets remain valid, and changing event status alone does not notify buyers. | 2026-12-21T20:39:27Z |

### Marketplace products & add-ons

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Creating and editing products](https://help.showpass.com/hc/en-us/articles/44546793024535-Organizer-guide-Creating-and-editing-products) | Duplicate product editor guide. A product has one image and its variants cannot contain sub-variants. Inventory and pricing can still vary per variant. | 2026-11-20T17:03:50Z |
| [Organizer guide: Offering Discounts on Products](https://help.showpass.com/hc/en-us/articles/16015278515223-Organizer-guide-Offering-Discounts-on-Products) | Marketplace product discounts can be restricted by channel, dates, usage and eligible items. The buyer sees the configured description when the code applies. | 2026-11-18T23:36:57Z |
| [Organizer guide: Product availability and checkout add-ons](https://help.showpass.com/hc/en-us/articles/44546793048983-Organizer-guide-Product-availability-and-checkout-add-ons) | A new product starts with all availability options off. Venue-page sales, staff sales, event checkout and membership checkout have separate settings; restoring a product republishes archived variants. | 2026-11-20T17:04:02Z |
| [Organizer guide: Product categories and sorting](https://help.showpass.com/hc/en-us/articles/44546817232151-Organizer-guide-Product-categories-and-sorting) | Duplicate category guide. A saved category rename changes its public tab label. A product must have venue-page visibility to appear under that tab. | 2026-11-20T17:03:55Z |
| [Organizer guide: Products](https://help.showpass.com/hc/en-us/articles/44546792978583-Organizer-guide-Products) | Duplicate Products overview. The organizer can sell enabled variants through their venue page or staff Box Office and offer products during event or membership checkout. | 2026-11-20T17:03:44Z |

### FAQ's

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Frequently Asked Questions: Event Hosts](https://help.showpass.com/hc/en-us/articles/4406952567447-Organizer-guide-Frequently-Asked-Questions-Event-Hosts) | One account can manage multiple organizations. For a question response, select the correct organization and event, then locate its Will Call CSV. | 2025-05-27T18:59:12Z |
| [Rewards & Referral Program - FAQ](https://help.showpass.com/hc/en-us/articles/45515698722583-Rewards-Referral-Program-FAQ) | Referral points depend on eligible admission-ticket purchases through a member’s link. A partial or full refund can reduce the points the member earned. | 2026-12-08T18:02:44Z |

### Group sales & distribution

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Group Sale Distributor guide: How to claim your order and access the Distribution Portal](https://help.showpass.com/hc/en-us/articles/13009187646231-Group-Sale-Distributor-guide-How-to-claim-your-order-and-access-the-Distribution-Portal) | The distributor claims the allocation by signing in with the address that received the invitation, then finds its inventory and transfer history under Promote → Group sales. | 2026-12-21T20:38:55Z |
| [Group Sale Distributor guide: How to mass distribute tickets via CSV upload](https://help.showpass.com/hc/en-us/articles/14539780494615-Group-Sale-Distributor-guide-How-to-mass-distribute-tickets-via-CSV-upload) | A distributor downloads the Bulk upload CSV template, supplies recipient emails and quantities, and reviews the populated list before confirming distribution. | 2026-11-19T07:43:31Z |
| [Group Sale Distributor guide: How to transfer tickets from your group allocation](https://help.showpass.com/hc/en-us/articles/13009193692695-Group-Sale-Distributor-guide-How-to-transfer-tickets-from-your-group-allocation) | One distribution can include tickets and products across events. For assigned seating, the distributor must select seats from their allocation before confirming the recipient and items. | 2026-11-19T07:40:20Z |
| [Organizer guide: How to add team members for Group Sales](https://help.showpass.com/hc/en-us/articles/14557012561943-Organizer-guide-How-to-add-team-members-for-Group-Sales) | A Group Sale Manager can initiate group sales and manage all groups. New team members are distributors and can access only the groups to which they have been added. | 2026-11-19T07:14:42Z |
| [Organizer guide: How to cancel a claimed ticket transfer in the Distribution Portal](https://help.showpass.com/hc/en-us/articles/13009213790103-Organizer-guide-How-to-cancel-a-claimed-ticket-transfer-in-the-Distribution-Portal) | In Distribution Portal History, returning a claimed transfer changes its status to Returned, restores availability and notifies the buyer. Unclaimed transfers use the void action instead. | 2026-11-19T07:47:40Z |
| [Organizer guide: How to set up and manage Group Sales](https://help.showpass.com/hc/en-us/articles/14534639948695-Organizer-guide-How-to-set-up-and-manage-Group-Sales) | After Group Sales is enabled, a manager can enter group sale mode in Box Office to issue inventory. Distributors then manage their assigned groups. | 2026-11-19T07:40:25Z |

### Advanced features

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Check-in](https://help.showpass.com/hc/en-us/articles/44546817472151-Organizer-guide-Check-in) | Scan setup determines which otherwise valid items this door accepts. A preset can distinguish VIP from GA entry. The guide identifies the mobile app as the offline scanning option. | 2026-11-20T20:02:03Z |
| [Organizer guide: Checking in Guestlist from the Web](https://help.showpass.com/hc/en-us/articles/5554877318551-Organizer-guide-Checking-in-Guestlist-from-the-Web) | Web guestlists group entries by date. Staff use the plus and minus controls on the selected entry to change its checked-in count and see its remaining party size. | 2026-11-20T20:01:23Z |
| [Organizer guide: How to create and manage guestlists for your events](https://help.showpass.com/hc/en-us/articles/360023664174-Organizer-guide-How-to-create-and-manage-guestlists-for-your-events) | Enable Guestlists at the organization before creating an entry. Each booking records its event, validity, party size and contact, and submission triggers a guest confirmation. | 2026-11-19T05:02:23Z |

### Donations

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: collecting charitable donations](https://help.showpass.com/hc/en-us/articles/360040023673-Organizer-guide-collecting-charitable-donations) | An organizer can attach a registered Canadian charity, suggested amount and optional message to a saved event. Buyers then see a donation prompt at checkout. | 2026-11-19T00:12:08Z |
| [Organizer guide: How to donate event tickets to Kids Up Front](https://help.showpass.com/hc/en-us/articles/4414693519127-Organizer-guide-How-to-donate-event-tickets-to-Kids-Up-Front) | Canadian organizers can use complimentary Box Office tickets for Kids Up Front. The charity requires at least two tickets per donation. | 2026-10-06T19:16:10Z |

### Processing payments

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Connecting your Stripe account to Showpass](https://help.showpass.com/hc/en-us/articles/25006024773271-Organizer-guide-Connecting-your-Stripe-account-to-Showpass) | Contract organizers connect their own Stripe account through Integrations. After authorization and app installation at Stripe, the organizer returns to a connection confirmation in Showpass. | 2026-12-21T20:38:10Z |
| [Organizer guide: How to activate Authorize.net as your payment gateway](https://help.showpass.com/hc/en-us/articles/11656191617687-Organizer-guide-How-to-activate-Authorize-net-as-your-payment-gateway) | Authorize.net is described as a custom gateway enabled through Client Success. The organizer requests integration using credentials for its own merchant account. | 2025-08-27T16:16:54Z |
| [Organizer guide: Recommended fraud filter settings for Authorize.Net (AFDS)](https://help.showpass.com/hc/en-us/articles/5778919871127-Organizer-guide-Recommended-fraud-filter-settings-for-Authorize-Net-AFDS) | For an organizer-owned Authorize.Net account, the guide recommends a definitive decline for applicable fraud filters. Holding transactions for review can interfere with Showpass sales. | 2025-08-27T16:16:54Z |
| [Organizer guide: Stripe incomplete transactions](https://help.showpass.com/hc/en-us/articles/34487788844055-Organizer-guide-Stripe-incomplete-transactions) | With an organizer-owned Stripe gateway, starting checkout can create a PaymentIntent. An abandoned intent can coexist with a later successful one; only successful intents count toward captured revenue. | 2025-08-27T16:16:54Z |
| [Ticket buyer guide: How to use Link for faster checkout with Stripe](https://help.showpass.com/hc/en-us/articles/11732405359767-Ticket-buyer-guide-How-to-use-Link-for-faster-checkout-with-Stripe) | After the buyer opts into Stripe Link and verifies their account, Link can offer the saved payment method on a subsequent supported checkout. | 2025-08-27T16:16:54Z |

### Disputes, chargebacks & fraud

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer FAQ: Understanding disputed charges, chargebacks, and fraud prevention](https://help.showpass.com/hc/en-us/articles/14844006136855-Organizer-FAQ-Understanding-disputed-charges-chargebacks-and-fraud-prevention) | A bank reversal of a completed card transaction is a chargeback. A buyer questioning an unfamiliar charge starts a dispute, which may need investigation before a reversal. | 2025-10-14T17:27:11Z |
| [Organizer guide: How Showpass handles disputes on your behalf](https://help.showpass.com/hc/en-us/articles/14844031449111-Organizer-guide-How-Showpass-handles-disputes-on-your-behalf) | Responsibility for responding to a dispute follows the payment processor. Showpass handles disputes on its processor, while organizations using their own processor handle theirs. | 2025-05-26T22:01:45Z |
| [Organizer guide: How to respond to disputes when using your own payment processor](https://help.showpass.com/hc/en-us/articles/14844033198487-Organizer-guide-How-to-respond-to-disputes-when-using-your-own-payment-processor) | With an organizer-owned payment processor, the organizer submits the dispute response through that processor. Scan history, buyer correspondence and the applicable refund policy can support the response. | 2025-05-26T22:00:15Z |
| [Organizer guide: Understanding chargebacks and financial reserves](https://help.showpass.com/hc/en-us/articles/14844056842263-Organizer-guide-Understanding-chargebacks-and-financial-reserves) | The guide says a lost chargeback returns the amount to the cardholder and assesses an organizer fee. If a later Supportive Resolution invoice is paid, the amount and fee are reimbursed. | 2025-05-26T22:00:49Z |

## Hardware & Apps

### Start here

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Choosing Your POS Method](https://help.showpass.com/hc/en-us/articles/40674046140183-Organizer-guide-Choosing-Your-POS-Method) | The POS comparison lists GA for each method and excludes assigned seating from kiosk. Its claim of phone POS seat selection conflicts with the dedicated Mobile POS guide. | 2026-05-26T22:00:05Z |
| [Organizer guide: New to Showpass on-site? Start here](https://help.showpass.com/hc/en-us/articles/40755937728535-Organizer-guide-New-to-Showpass-on-site-Start-here) | Orientation guide. Square account authorization is per organization. Kiosk Mode runs within the iPad app, while Web Box Office runs in the Dashboard. | 2026-05-26T21:57:30Z |
| [Organizer guide: Scanning On-Site Overview](https://help.showpass.com/hc/en-us/articles/40673964101655-Organizer-guide-Scanning-On-Site-Overview) | Mobile scanning distinguishes successful entry, repeat scans with the previous check-in details, and unmatched codes. A preset saved on mobile is also available for Dashboard check-in. | 2026-05-26T22:24:06Z |
| [Organizer guide: Selling On-Site Overview](https://help.showpass.com/hc/en-us/articles/40650708975383-Organizer-guide-Selling-On-Site-Overview) | On-site sales can use desktop, iPad, phone or Web Box Office. Payment collection and ticket or receipt printing have device-specific requirements. | 2026-05-26T22:00:08Z |

### Scanning on site

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Mobile App Organizer Guide](https://help.showpass.com/hc/en-us/articles/40749967998743-Organizer-guide-Mobile-App-Organizer-Guide) | After signing into the buyer app, staff enter Dashboard and select the organization they will scan for. Offline gate preparation includes downloading the latest ticket list on each device. | 2026-12-21T20:38:52Z |
| [Organizer guide: NETUM Scanners](https://help.showpass.com/hc/en-us/articles/11578813473431-Organizer-guide-NETUM-Scanners) | A NETUM scanner pairs with one device at a time. Staff use Chrome Check-in and select the event before scanning a printed or on-screen code. | 2026-12-21T20:38:12Z |
| [Organizer guide: Zebra Scanners - General Information](https://help.showpass.com/hc/en-us/articles/10094475712535-Organizer-guide-Zebra-Scanners-General-Information) | Hardware reference. The Zebra TC26 is an Android handheld scanner. Device power, barcode condition and Wi-Fi signal are distinct checks when diagnosing a scan problem. | 2026-05-29T17:51:59Z |

### Selling on site

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Best Available Seating](https://help.showpass.com/hc/en-us/articles/40750025926167-Organizer-guide-Best-Available-Seating) | Best available seating ranks open seats using scores from 1 to 10. The guide scopes it to events and identifies separate venue flags for POS and buyer checkout. | 2026-11-19T06:32:51Z |
| [Organizer guide: Desktop App Guide](https://help.showpass.com/hc/en-us/articles/40749927627543-Organizer-guide-Desktop-App-Guide) | The installed desktop Box Office supports direct USB printing with compatible receipt or thermal ticket printers. The guide describes Square Terminal payments on Windows and macOS. | 2026-12-21T20:36:50Z |
| [Organizer guide: iPad and Tablet POS Guide](https://help.showpass.com/hc/en-us/articles/40674068548631-Organizer-guide-iPad-and-Tablet-POS-Guide) | The iPad app offers staffed POS and attendee self-service kiosk modes. Staffed POS supports seat selection and native receipt or ticket printing with supported hardware. | 2026-12-21T20:39:48Z |
| [Organizer guide: Mobile POS](https://help.showpass.com/hc/en-us/articles/40753349486487-Organizer-guide-Mobile-POS) | Phone POS documents manual card entry and externally collected Other payments. It excludes Square hardware, Bluetooth printers and assigned seating. The last point conflicts with the POS comparison. | 2026-12-21T20:35:32Z |
| [Organizer guide: Web Browser Box Office Guide](https://help.showpass.com/hc/en-us/articles/40749993774359-Organizer-guide-Web-Browser-Box-Office-Guide) | Web Box Office supports GA and assigned seats, manual card entry and connected Square Terminal. The guide limits the Star Web PRNT browser printing path to iPad/tablet. | 2026-10-06T19:16:56Z |

### Payment hardware

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Boca printer troubleshooting steps](https://help.showpass.com/hc/en-us/articles/4413211548823-Organizer-guide-Boca-printer-troubleshooting-steps) | For BOCA output rotated by 90 degrees, check landscape orientation in both the system and print dialog. Verify scale against the ticket stock using a test print. | 2026-05-29T17:52:12Z |
| [Organizer guide: Cash Drawer: Setup](https://help.showpass.com/hc/en-us/articles/4414067741463-Organizer-guide-Cash-Drawer-Setup) | The supported cash drawer connects through a compatible Star printer. A successful iPad test print helps isolate a drawer cable or lock issue from a printer connection issue. | 2026-05-26T22:08:23Z |
| [Organizer guide: Connecting BOCA Printer](https://help.showpass.com/hc/en-us/articles/26113755683351-Organizer-guide-Connecting-BOCA-Printer) | For a BOCA printer on Windows, install the driver before connecting USB. Select the device in Showpass thermal printer settings and use a transaction reprint to verify output. | 2026-12-21T20:39:12Z |
| [Organizer guide: Connecting Star Micronics Printer](https://help.showpass.com/hc/en-us/articles/26113684653207-Organizer-guide-Connecting-Star-Micronics-Printer) | Star mC-Print3 setup differs between Windows and macOS. Verify the OS sees the USB printer and that the correct driver is installed before checking Showpass printing. | 2026-12-21T20:22:33Z |
| [Organizer guide: MCP31LB Star Micronics: Troubleshooting](https://help.showpass.com/hc/en-us/articles/11469454443415-Organizer-guide-MCP31LB-Star-Micronics-Troubleshooting) | For an MCP31LB printer on iOS, an existing Bluetooth session or an iOS device attached to the USB charging port can prevent a new Bluetooth connection. | 2026-05-26T22:08:20Z |
| [Organizer guide: Printing From Point of Sale App](https://help.showpass.com/hc/en-us/articles/11446458599319-Organizer-guide-Printing-From-Point-of-Sale-App) | The iPad POS guide supports Star TSP 650 II and mC-Print3 over Bluetooth. Changing printer models requires restarting POS, and its printer icon indicates connection status. | 2026-12-21T20:34:49Z |
| [Organizer guide: Setting up Square integration (OAuth)](https://help.showpass.com/hc/en-us/articles/4410053525783-Organizer-guide-Setting-up-Square-integration-OAuth) | Connecting Square requires Manage Integrations and a saved Square location. The same organization authorization supports Square Terminal and Square Stand setups. | 2026-10-08T18:47:58Z |
| [Organizer guide: Square Reader: Setup](https://help.showpass.com/hc/en-us/articles/4413677466519-Organizer-guide-Square-Reader-Setup) | On iPad POS, enable in-app payment processing and pair Square Reader from Square integration. A paired reader can take tap or insert payments inside Showpass. | 2026-12-21T20:39:29Z |
| [Organizer guide: Square Stands](https://help.showpass.com/hc/en-us/articles/11579667623703-Organizer-guide-Square-Stands) | Older Square Stands need a separately paired Tap Reader; newer stands include a reader. Card acceptance also requires connecting the Square account to Showpass. | 2026-12-21T20:38:54Z |
| [Organizer guide: Square Terminal and Payment Hardware Reference](https://help.showpass.com/hc/en-us/articles/40750247196183-Organizer-guide-Square-Terminal-and-Payment-Hardware-Reference) | In-app Square Terminal pairing requires enablement. A paired terminal accepts the card payment. Printed tickets and receipts require a separate supported printer path. | 2026-10-08T18:47:58Z |
| [Organizer guide: Square Terminal: Troubleshooting](https://help.showpass.com/hc/en-us/articles/4414083545367-Organizer-guide-Square-Terminal-Troubleshooting) | For a disconnected Square Terminal, the guide starts with power, software, device time and Wi-Fi. A checked network and Wi-Fi indicator help distinguish connectivity from a payment result. | 2026-05-26T22:06:52Z |
| [Organizer guide: Square: Troubleshooting](https://help.showpass.com/hc/en-us/articles/4413670506135-Organizer-guide-Square-Troubleshooting) | After checking the Tap Reader’s charge and Bluetooth connection, staff can re-pair it from Square integration in the Showpass app. A reader reset requires pairing again. | 2026-05-29T17:51:21Z |
| [Organizer guide: TSP650 II Star Micronics: Troubleshooting](https://help.showpass.com/hc/en-us/articles/4414073155223-Organizer-guide-TSP650-II-Star-Micronics-Troubleshooting) | On a TSP650 II, a flashing green light indicates pairing mode. Confirm the iPad Bluetooth connection and run a test print to distinguish pairing from a printing failure. | 2026-05-26T22:08:21Z |

## Technical Documentation

### Technical capabilities overview

| Article | Documented guidance | Updated (UTC) |
| --- | --- | --- |
| [Organizer guide: Showpass technical capabilities overview](https://help.showpass.com/hc/en-us/articles/33216307546775-Organizer-guide-Showpass-technical-capabilities-overview) | Directory article. The developer portal owns integration details for the SDK, widgets, API and webhooks. This article lists topics without specifying the interface contracts. | 2025-07-02T23:10:05Z |
