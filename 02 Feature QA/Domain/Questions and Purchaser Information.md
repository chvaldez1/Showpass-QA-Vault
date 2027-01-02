---
title: Questions and Purchaser Information
domain_id: SP-QUESTIONS-PURCHASER-INFORMATION
tags: [qa/domain]
aliases: [Custom Questions, Guest Information, Per-Ticket Questions, Post-Purchase Questions]
---

# Questions and Purchaser Information

## QA checks

Verify what the Event collects, which Ticket Types the question applies to, which collect information per ticket, and whether Box Office enforcement and post-purchase collection apply. Use distinguishable answers for two guests and a separate purchaser identity. In a mixed cart check that an order question is answered once in its applicable scope, that each required guest answers for the right Event/Ticket Type, and that excluded ticket types have no prompt. Leave exactly one required answer blank to check the configured validation point. On a seated journey verify labels and answer ownership survive Back and any supported seat or quantity change, then verify saved answers on the permitted order view. For a Package compare child-only and parent collection using the existing setup. Keep guest information, ticket delivery contact and transfer recipient identity distinct.
- For post-payment questions, check the required pre-payment acknowledgement separately and match the later answer to its Will Call row.

## Where the rule lives

| Configuration or record | Source-backed behavior |
| --- | --- |
| Event or Membership Group | Owns standard versus enhanced information rules and question definitions. An Event's questions can apply to particular Ticket Types. Membership Level selection and its Membership Group have their own validation path. |
| Ticket Type or Membership Level | Supplies the applicable item identity for question selection. Per-ticket collection can produce multiple saved groups for a single displayed quantity. |
| Ticket Basket versus item group | For standard/enhanced details, the group's information-required flag selects the item group as the response owner. Basket-scoped information is read from the basket, although the purchased model owns the requirement. Box Office enforcement can affect whether staff must enter information to proceed. |
| Paid-order question snapshot | The post-purchase checkout path requires NextJS order form and post-purchase collection rollout flags for the invoice's Venue. The service uses the order's stored snapshot. Deferred order questions apply to matching retained basket-scoped groups. Per-ticket questions carry the applicable group ID. Event-local conditions remain scoped in multi-Event orders. Ordinary waitlist enrollment has no paid order's post-purchase step. |
| Package child | Hiding a purchased child's collection depends on the child Event setting and the purchased parent's information requirement. A Package set to collect only on children uses a different parent/child setup. A redeemable preset parent with per-ticket collection can retain its own information. The purchased-child hide predicate excludes transfer recipient groups, which still need transfer-specific validation. |

## Interactions and evidence

- **Seated ticket with per-ticket information — conditional.** Seat permission and group/question identity are separate. Source supports both on the purchase path and the discount split code handles seated selections and required guest representation. Start with two exact seats of an applicable type, plus a separate item with no question as a control. Verify accepted selection first, then answer scope and applicable validation. The layout-to-attendee mapping and answer retention on a seat change remain to be demonstrated on the specified client and build. [[02 Feature QA/Domain/Tickets and Inventory]] · [[02 Feature QA/Domain/Pricing and Promotions]]
- **Mixed cart with multiple forms — conditional.** Prove which groups require separate answers, which order-scoped answers apply across groups, and whether a repeated field name is event-local. Two visible forms alone cannot prove the stored participant or Event is correct. Source assertions cover visibility and matching. Published case status and current execution need separate reads.
- **Historical Beta evidence.** A signed-in QA upgrade showed two distinct guest sections and retained an extra original GA ticket after updating two items to VIP. Refresh proved it was in the cart. The run stopped before any answers or payment were submitted. Use the recorded failure to check saved basket quantities independently of the displayed item count. [[03 Test Cases/Checkout/upgrade-per-ticket-info-2026-11-12]]
- **Coverage candidates.** Start with [[03 Test Cases/Custom Questions/custom-questions-qase-gap-analysis]] and [[03 Test Cases/Group Sales and Transfers/spw-21449-required-ticket-transfer-question-test-cases]]. For safe setup and exact saved result see the [[00 Start Here/Showpass QA Handbook/Playbooks/19 Forms Communication Websites and Integrations|forms walkthrough]].

## Collecting answers after payment

**Documented.** With **Collect information after payment**, the buyer can receive a purchase success message before answering applicable questions. A required checkbox marked **Require acknowledgement before payment** stays in checkout. On a disposable order, distinguish the pre-payment acknowledgement, the paid order, the post-payment answers and the matching Will Call rows. [Help Centre guide](https://help.showpass.com/hc/en-us/articles/45986772273687-Organizer-guide-Collect-custom-questions-after-payment)

## Source evidence

- web-app | apps/tickets/mixins.py | CollectGuestInfoMixin.validate_guest_info chooses the owner and enforces configured standard/enhanced requirements
- web-app | apps/tickets/models/order_management/order_items.py | TicketItemGroup.get_guest_info_purchase_model, get_relevant_group_custom_questions and validate_guest_info
- web-app | apps/tickets/services/order_questions/post_purchase_questions.py | PostPurchaseQuestionService.is_enabled_for_invoice, get_questions, _get_order_questions and _get_ticket_item_questions
- web-app | apps/tickets/services/packages/package_child_guest_info_collection.py | should_hide_package_child_guest_info_collection and should_collect_guest_info_for_redeemable_package_parent
- web-app | apps/tickets/tests/services/order_questions/test_post_purchase_question_visibility.py | Source assertions for question matching and visibility across Event scopes, execution unverified
- showpass-frontend | packages/core/src/app-contexts/public/shared/checkout/hooks/useCheckoutQuestionItemGroups.ts | Preserves or resolves dates and timezones for qualifying groups across multiple Events
- showpass-frontend | packages/core/src/app-contexts/public/shared/checkout/components/steps/custom-questions/CustomQuestionsForm.web.tsx | Public question presentation and form
- showpass-frontend | packages/core/src/app-contexts/dashboard/features/box-office/checkout/components/CheckoutQuestionsContainer.web.tsx | Staff question fields and copy-buyer-info controls
- Documented, accessed 2026-12-09. [Showpass organizer guide to collecting ticket buyer information](https://help.showpass.com/hc/en-us/articles/4408550127255-Organizer-guide-Collecting-ticket-buyer-information-using-custom-questions)
- Pinned revisions and freshness workflow. [[01 Repositories/Showpass QA Source Map]]
