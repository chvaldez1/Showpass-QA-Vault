---
title: Showpass QA Source Map
tags:
  - qa/sources
checked: 2026-12-09
---

# Showpass QA Source Map

From the vault checkout, the local repository names are sibling paths. Use a configured read-only checkout when they are elsewhere. Product references below pin the December 9 domain review. The commit is a source anchor. Verify the rollout, Environment, Organization, client and saved settings independently for each live result.

| Repository | Branch inspected | Revision |
| --- | --- | --- |
| web-app | develop | `6fc62d8095838b87b29aff4d7b3ed507a02a1b8d` |
| showpass-frontend | develop | `661bb93ca763ac2f3e4bf4b9cd72a56b95ecb203` |
| showpass-playwright | master | `1790133600850eda3005d4edcebe2b464f4dab50` |

## Start with the actor and record

| Question | Source and lookup terms |
| --- | --- |
| Which product entity owns the rule? | [[01 Repositories/Backend - web-app]]. Start at `UBIQUITOUS_LANGUAGE.md`, `docs/domains/commerce.md`, `docs/domains/venues_and_organizations.md`, or `docs/domains/api_router_topology.md`. Search nouns such as `TicketBasket`, `TicketItemGroup`, `InvoiceItem`, `MembershipSeason` or `VenueEmployee`. Trace the caller, guard, persistence and downstream consumer. |
| How does the person get there? | [[01 Repositories/Frontend - showpass-frontend]]. Follow `packages/core/src/app-contexts/{dashboard,public,user}`, `packages/core/src/shared/modules`, Next public routes and `packages/mobile` when relevant. Start with the displayed label, then check route, client flags, payload, loading and failure states. |
| Where are less-used domains documented? | In web-app, `docs/domains/rewards_and_referrals.md` and `docs/systems/` cover rewards, access, SSO, content/media, discovery, supply integrations, messaging, jobs and exports. Use the frontend inventory for named feature folders. Look for an authoritative policy or acceptance criterion before treating an implemented behavior as the expected result. |
| What protection already exists? | [[01 Repositories/QA Automation - showpass-test-automation]] and [[03 Test Cases/Test Cases by Feature]]. At the inspected Playwright revision, `docs/playwright-handbook/guides/checkout-payments.md` describes checkout assertions and reuse. `flows/checkout-journey.md` labels its own entry points legacy and links `flows/checkout-journey-v2/index.ts` for new scenarios. Use the exact assertion and recorded run when available. |
| Where do expectations and observations come from? | Use approved requirements, then relevant public documentation for documented behavior. Use Jira through the project connector for a supplied issue, [[05 Tooling/qasectl]] for saved manual coverage, and scoped [[06 Prompts/Interactive Browser Release Testing]] for observation. No one source substitutes for the others. |

## Official Showpass documentation

The [[02 Feature QA/Showpass Help Centre article guide|public English Help Centre inventory]] records every article returned on 2026-12-31, its source update time, and conflicts relevant to QA.

Checked 2026-12-09. Capability and UI documentation can describe a different client or rollout than the inspected commit.

- [Creating an event with basic settings](https://help.showpass.com/hc/en-us/articles/4409215871255-Organizer-guide-Creating-an-event-basic-settings) and [Seating maps and assigned seating](https://help.showpass.com/hc/en-us/articles/44548476314775-Organizer-guide-Seating-maps-and-assigned-seating).
- [Custom checkout questions](https://help.showpass.com/hc/en-us/articles/4408550127255-Organizer-guide-Collecting-ticket-buyer-information-using-custom-questions) and [Applying a discount or promo code](https://help.showpass.com/hc/en-us/articles/360023663514-Ticket-buyer-guide-How-to-apply-a-discount-or-promo-code).
- [Ticket packages](https://help.showpass.com/hc/en-us/articles/360039351054-Organizer-guide-How-to-create-and-sell-custom-ticket-packages), [Products](https://help.showpass.com/hc/en-us/articles/44546792978583-Organizer-guide-Products-new-Dashboard), and [Season pass renewals](https://help.showpass.com/hc/en-us/articles/39132191264279-Organizer-guide-Setting-up-season-pass-renewals).
- [Web Browser Box Office](https://help.showpass.com/hc/en-us/articles/40749993774359-Organizer-guide-Web-Browser-Box-Office-Guide), [Actions within an order](https://help.showpass.com/hc/en-us/articles/42607994681239-Actions-within-an-order), and [Check-in](https://help.showpass.com/hc/en-us/articles/44548335493143-Organizer-guide-Check-in).

## Coda product documentation

The read-only Coda walkthrough enumerated **665 page entries** in [Showpass Product Documentation](https://docs.superhuman.com/d/Showpass-Product-Documentation_d_vsWKxr7wy/Showpass-for-ticket-buyers_suKLJ2j4). Seven page bodies were read before Coda enforced its weekly request limit. The other 658 entries supplied titles and hierarchy only. The [[02 Feature QA/Domain/Showpass Product Domain#From Organizer setup to Organizer payout|lifecycle guide]] now includes the record handoffs and proposed checks supported by these reads.

| Pages read | Page IDs in the Coda MCP | What changed in the domain model |
| --- | --- | --- |
| Showpass for ticket buyers · Showpass for event organizers | `section-138YKLJ2j4` · `section-bZO0xuCXar` | The buyer page identifies account orders and mobile access. The Organizer page identifies Organization employment as the Dashboard entry condition. These confirm the existing actor split. The buyer page’s general freshness language gives no measured propagation deadline. |
| Priority levels and path dependencies | `section-w-MSFNN5lg` | Attraction-grid placement and the Event checkout add-on are separate settings. Use an included and an excluded Event to distinguish their effects. The page also describes child inventory and purchase limits. Verify the specific limit in source before treating a hierarchy as universal. |
| Updating Fees After Sales · Price Changes | `section-QvCTQ3QiMs` · `section-ILNsigqQf-` | Retain the original Invoice Item when comparing a later fee configuration across recurring dates. The internal price-lock note is dated and describes an internal route. Organizer permission and current behavior require separate evidence. |
| Delayed Barcode Delivery | `section-c8KqbN6cNR` | Separate ownership of an issued ticket from the time its code becomes available. Compare inherited and overridden delivery on sibling tickets. |
| Revenue realization | `section-hK_hsiIV1t` | Trace a qualifying parent purchase to child allocations before comparing Event revenue with payout. Seasonal membership batches have a separate allocation step. |

**Next reads.** Use the page IDs below with `content_read`. Prefix each with `superhuman://docs/_vsWKxr7wy/pages/`. This lets a later review spend reads on bodies without fetching the outline again. These are questions to investigate.

| Open question | Pages to read next |
| --- | --- |
| Which receipt, order and barcode identities persist through guest checkout and group admission? | Customer Checkout Journey `section-SA83d8Wkfl` · Order Barcodes `section-uxBLld9wPM` |
| Which original and replacement records can the buyer and employee reopen after an adjustment? | Refunds and voids `section-Jh1ues9VQ0` · Customer Transfer Management `section-zwiaMHj6vk` · Ticket exchanges `section-YSmXHFOx73` · Resale Payments and Refunds `section-Vtp2dV595_` |
| Which child financial records and report columns connect a realized sale to payout? | Revenue realization – preset ticket packages `section-A05_zq5oI7` · Revenue realization – memberships `section-IHas16NP0e` · Itemized Sales Report `section-De2mwN3uxq` · Settlement Report `section-phuXeWfzOd` · Payouts (new Dashboard) `section-99J7ISAJ05` |

## Verify and refresh

Run `git -C ../web-app status --short --branch` and `git -C ../web-app rev-parse HEAD` from the vault. Repeat for each sibling. Use `git -C ../web-app show <commit>:<path>` for a pinned read and `git -C ../web-app diff --name-status <commit> HEAD -- <paths>` to identify source anchor changes. The local web-app check found an existing untracked rollout test outside the inspected source. The domain reads used committed files.

The [[00 Start Here/Showpass QA Handbook/11 Sources and Maintenance#Refresh the domain records|refresh workflow]] describes how to update claims and record partial refreshes. The source checker works against local Git objects and the checked-out HEADs. It reports missing objects and changed cited paths. It cannot establish the active deployed revision or detect every new upstream caller.
