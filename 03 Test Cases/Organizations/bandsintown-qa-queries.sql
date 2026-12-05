-- Bandsintown QA queries for PostgreSQL
-- Run one numbered query at a time in the environment where you tested.
-- Replace the inputs in that query. All queries are read-only.
-- Order ID means the value on Order confirmed, including the hyphens.

-- 1. Is my Event in the latest saved snapshot?
-- Replace 0 with the Venue ID. To check one Event, uncomment the Event ID filter.
-- Expect in_latest_snapshot = true for an Event ready for the BIT fee test.
-- A blank snapshot_id means there is no snapshot at the check time.
-- can_refresh_now shows whether the one-hour gate is open. A catalogue request
-- can save a snapshot after that point. This SQL only reads it.
WITH latest_snapshot AS (
    SELECT id, created, event_ids
    FROM integrations_bandsintownsuppliedevent
    WHERE created <= statement_timestamp()
    ORDER BY created DESC, id DESC
    LIMIT 1
)
SELECT e.id AS event_id,
       e.name,
       e.parent_event_id,
       s.id AS snapshot_id,
       s.created AT TIME ZONE 'UTC' AS snapshot_saved_utc,
       e.updated > s.created AS event_saved_after_snapshot,
       COALESCE(e.id = ANY(s.event_ids), FALSE) AS in_latest_snapshot,
       NOT EXISTS (
           SELECT 1
           FROM integrations_bandsintownsuppliedevent
           WHERE created >= statement_timestamp() - INTERVAL '1 hour'
       ) AS can_refresh_now
FROM tickets_event AS e
LEFT JOIN latest_snapshot AS s ON TRUE
WHERE e.venue_id = 0 -- Venue ID
-- AND e.id = 0      -- Event ID, use the specific date for a recurring Event
ORDER BY e.id DESC
LIMIT 20;

-- 2. What could keep this Event out of the catalogue right now?
-- Replace both IDs. Use the specific date's Event ID for a recurring Event.
-- An empty blockers array means the saved settings pass these catalogue rules
-- now. Query 1 checks when the snapshot was saved and whether it has this ID.
-- For a recurring date, headliners inherit from the series only when the date
-- has no performer rows of its own for that category.
WITH selected_event AS (
    SELECT e.*, v.bands_in_town_integration_enabled, v.is_disabled,
           parent.visibility AS parent_visibility
    FROM tickets_event AS e
    JOIN venues_venue AS v ON v.id = e.venue_id
    LEFT JOIN tickets_event AS parent ON parent.id = e.parent_event_id
    WHERE e.venue_id = 0 AND e.id = 0 -- Venue ID, then Event ID
), performers AS (
    SELECT 'music' AS category, ea.event_id, ea.role, a.name
    FROM selected_event AS e
    JOIN tickets_eventartist AS ea ON ea.event_id IN (e.id, e.parent_event_id)
    JOIN tickets_artist AS a ON a.id = ea.artist_id
    UNION ALL
    SELECT 'comedy', ec.event_id, ec.role, c.name
    FROM selected_event AS e
    JOIN tickets_eventcomedian AS ec ON ec.event_id IN (e.id, e.parent_event_id)
    JOIN tickets_comedian AS c ON c.id = ec.comedian_id
)
SELECT e.id AS event_id,
       e.name,
       e.starts_on AT TIME ZONE 'UTC' AS starts_utc,
       e.categories,
       array_remove(ARRAY[
           CASE WHEN e.bands_in_town_integration_enabled IS NOT TRUE
               THEN 'Bandsintown is off for this Venue' END,
           CASE WHEN e.is_disabled IS NOT FALSE THEN 'Venue is disabled' END,
           CASE WHEN (
               e.is_published AND e.gen_visibility = 'gen_visibility_published'
               AND e.visibility IN (1, 4)
           ) IS NOT TRUE THEN 'Event is not published with Public or Public only visibility' END,
           CASE WHEN e.parent_visibility = 5 THEN 'Parent Event is Internal' END,
           CASE WHEN e.is_password_protected IS NOT FALSE THEN 'Event has a password' END,
           CASE WHEN (
               e.status IN ('sp_event_active', 'sp_event_postponed', 'sp_event_rescheduled')
           ) IS NOT TRUE THEN 'Event status does not allow purchase' END,
           CASE WHEN (
               e.starts_on > statement_timestamp() AND e.ends_on > statement_timestamp()
           ) IS NOT TRUE THEN 'Event start and end must both be in the future' END,
           CASE WHEN e.date_time_to_be_determined OR e.time_to_be_determined
               THEN 'Event date or time is TBD' END,
           CASE WHEN (e.name ~ '\S' AND e.slug ~ '\S' AND e.timezone IS NOT NULL) IS NOT TRUE
               THEN 'Event needs a name, slug and timezone' END,
           CASE WHEN e.is_attraction_child THEN 'Event is a child of an Attraction' END,
           CASE WHEN NOT (
               (e.is_recurring IS NOT TRUE AND e.parent_event_id IS NULL)
               OR (e.is_recurring IS TRUE AND e.parent_event_id IS NOT NULL)
           ) THEN 'Use an individual recurring date or an Event without a series parent' END,
           CASE WHEN NOT EXISTS (
               SELECT 1
               FROM performers AS p
               WHERE p.category = ANY(e.categories)
                 AND p.role = 'headliner' AND p.name ~ '\S'
                 AND (
                     p.event_id = e.id
                     OR (
                         e.is_recurring IS TRUE AND p.event_id = e.parent_event_id
                         AND NOT EXISTS (
                             SELECT 1
                             FROM performers AS own
                             WHERE own.event_id = e.id AND own.category = p.category
                         )
                     )
                 )
           ) THEN 'Needs a named Headliner in the Music or Comedy category' END,
           CASE WHEN e.no_ticket_types OR NOT EXISTS (
               SELECT 1
               FROM tickets_tickettype AS t
               WHERE t.event_id = e.id
                 AND (t.visibility IS NULL OR t.visibility IN (1, 4))
                 AND (t.gen_visibility IS NULL OR t.gen_visibility = 'gen_visibility_published')
                 AND (t.sale_ends_on IS NULL OR t.sale_ends_on >= statement_timestamp())
           ) THEN 'No eligible Public Ticket Type with a sale that has not ended' END
       ], NULL) AS blockers
FROM selected_event AS e;

-- 3. Is BIT enabled, and what rate card is saved?
-- Replace the Venue ID. On a Venue with no BIT fee setup, fee/card IDs are blank.
-- After default activation, expect integration_enabled = true, an active fee,
-- an unarchived card, rate_percent = 2.5, fixed_fee = 0, organizer_pays = true.
-- The standard card covers tickets, payment types 2/13/14 (System/Afterpay/Affirm)
-- and psp_web, psp_widget and psp_mobile. Existing cards may have different rates.
-- Rows show the current saved configuration. Scope matters when several match.
SELECT v.id AS venue_id,
       v.bands_in_town_integration_enabled AS integration_enabled,
       v.is_disabled AS venue_disabled,
       v.currency,
       f.id AS fee_id,
       f.is_active AS fee_active,
       r.id AS rate_card_id,
       CASE WHEN r.id IS NOT NULL THEN r.archived IS TRUE END AS rate_card_archived,
       r.fee_percent * 100 AS rate_percent,
       r.fee_added AS fixed_fee,
       CASE WHEN r.id IS NOT NULL THEN r.match_internal_fee IS FALSE END AS organizer_pays,
       r.item_types,
       r.item_type AS legacy_item_type,
       r.payment_types,
       r.purchase_platforms,
       r.event_id,
       r.ticket_type_id,
       r.minimum_item_price,
       r.maximum_item_price
FROM venues_venue AS v
LEFT JOIN financials_venueinternalfee AS f
    ON f.venue_id = v.id AND f.fee_type = 'bands_in_town_fee'
LEFT JOIN financials_venueinternalfeevalue AS r
    ON r.venue_internal_fee_id = f.id AND r.venue_id = v.id
WHERE v.id = 0 -- Venue ID
ORDER BY f.id, r.id;

-- 4. Was my click captured when I opened the tagged Event?
-- Replace the Venue ID, Event ID and the click_id from the link.
-- Expect one row with your click and landing Event. A fresh click is eligible
-- for seven days, up to but excluding eligible_until_utc.
-- Use Query 5 to confirm the click saved on the order. To look for the same
-- click on another date in this Venue, remove just the landing_event_id filter.
SELECT r.id AS referral_visit_id,
       r.landing_event_id,
       r.referral_id AS click_id,
       r.captured_at AT TIME ZONE 'UTC' AS captured_utc,
       r.eligible_until AT TIME ZONE 'UTC' AS eligible_until_utc,
       r.captured_at <= statement_timestamp()
           AND statement_timestamp() < r.eligible_until AS click_eligible_now
FROM analytics_referralvisit AS r
WHERE r.landing_venue_id = 0 -- Venue ID
  AND r.landing_event_id = 0 -- Event ID
  AND r.referral_id = 'REPLACE_WITH_CLICK_ID'
  AND r.source = 'bandsintown';

-- 5. What click and amounts did this order save?
-- Replace the Venue ID and Order ID. Read one row per saved ticket group.
-- A blank group_id means the order exists and has no saved ticket group.
-- Expect the purchased Event and Ticket Type, the exact saved click, and the
-- independently calculated buyer total, Organizer earnings, BIT fee and tax.
-- A missing click means that line has no saved winning referral.
-- For a Preset Package, match included groups to parent_group_id.
-- in_snapshot_at_order uses the invoice creation time as a reference.
-- The actual fee eligibility check may run shortly before that time.
WITH selected_order AS (
    SELECT id, transaction_id, created, currency, payment_type,
           purchase_source_platform, final_amount, amount_earned, bit_charges
    FROM financials_invoice
    WHERE venue_id = 0 -- Venue ID
      AND transaction_id = 'REPLACE_WITH_ORDER_ID'
)
SELECT i.id AS invoice_id,
       li.id AS invoice_item_id,
       g.id AS group_id,
       g.parent_id AS parent_group_id,
       g.event_id,
       li.ticket_type_id,
       li.quantity,
       r.source AS referral_source,
       r.landing_event_id,
       r.referral_id AS click_id,
       i.created AT TIME ZONE 'UTC' AS order_created_utc,
       s.id AS snapshot_id_at_order,
       s.created AT TIME ZONE 'UTC' AS snapshot_saved_utc,
       CASE WHEN g.event_id IS NOT NULL
            THEN COALESCE(g.event_id = ANY(s.event_ids), FALSE) END AS in_snapshot_at_order,
       i.payment_type,
       i.purchase_source_platform,
       i.currency,
       i.final_amount AS buyer_total,
       i.amount_earned AS organizer_earnings,
       i.bit_charges AS order_bit_total,
       li.pre_tax_bit_charges_stat AS line_bit_fee,
       li.bit_charges_tax_stat AS line_bit_tax,
       li.bit_charges_stat AS line_bit_total
FROM selected_order AS i
LEFT JOIN LATERAL (
    SELECT id, created, event_ids
    FROM integrations_bandsintownsuppliedevent
    WHERE created <= i.created
    ORDER BY created DESC, id DESC
    LIMIT 1
) AS s ON TRUE
LEFT JOIN tickets_ticketitemgroup AS g ON g.invoice_id = i.id AND g.item_type = 'ticket'
LEFT JOIN financials_invoiceitem AS li ON li.id = g.invoice_item_id AND li.invoice_id = i.id
LEFT JOIN analytics_referralvisit AS r ON r.id = g.winning_referral_visit_id
ORDER BY i.id, g.id;

-- 6. Show the saved BIT fee and tax as readable rows.
-- Use the same Venue ID and Order ID as Query 5.
-- For SPT-6042 paid setups, expect exactly one BIT fee and one BIT tax row
-- on the bought line, with is_matched = false. Included Package lines should
-- have zero BIT rows. FreeTicket should have zero BIT rows on the whole order.
-- If this is empty, use Query 5 to check that you found the intended order.
-- Set show_ordinary_fees to TRUE to also check locked ordinary internal fees.
WITH inputs AS (
    SELECT 0 AS venue_id,
           'REPLACE_WITH_ORDER_ID' AS order_id,
           FALSE AS show_ordinary_fees
)
SELECT li.id AS invoice_item_id,
       CASE
           WHEN f.fee ->> 'fee_tax_type' = 'bands_in_town_fee_tax' THEN 'BIT tax'
           WHEN f.fee ->> 'fee_type' = 'bands_in_town_fee' THEN 'BIT fee'
           ELSE COALESCE(f.fee ->> 'fee_tax_type', f.fee ->> 'fee_type')
       END AS charge,
       f.fee ->> 'fee_value' AS amount,
       f.fee ->> 'is_matched' AS is_matched
FROM inputs AS p
JOIN financials_invoice AS i ON i.venue_id = p.venue_id AND i.transaction_id = p.order_id
JOIN financials_invoiceitem AS li ON li.invoice_id = i.id
CROSS JOIN LATERAL jsonb_array_elements(
    CASE WHEN jsonb_typeof(li.venue_internal_fees_stat::jsonb) = 'array'
         THEN li.venue_internal_fees_stat::jsonb ELSE '[]'::jsonb END
) AS f(fee)
WHERE p.show_ordinary_fees
   OR f.fee ->> 'fee_type' = 'bands_in_town_fee'
   OR f.fee ->> 'fee_tax_type' = 'bands_in_town_fee_tax'
ORDER BY li.id, charge;

-- 7. Which purchases came from Bandsintown?
-- Replace the Venue ID. This shows ticket lines from the latest 25 standard
-- sale invoices. Uncomment the Order ID filter to look up one purchase.
-- order_has_bit_ticket = true means at least one ticket line on this order
-- has a saved Bandsintown referral for its Event. ticket_from_bit and click_id
-- show exactly which line. An order with multiple ticket lines repeats.
-- A free ticket can also have a saved referral.
WITH selected_orders AS (
    SELECT i.id, i.transaction_id, i.created
    FROM financials_invoice AS i
    WHERE i.venue_id = 0 -- Venue ID
      AND i.type = 101 -- Sale
      -- AND i.transaction_id = 'REPLACE_WITH_ORDER_ID'
    ORDER BY i.created DESC NULLS LAST, i.id DESC
    LIMIT 25
)
SELECT i.transaction_id AS order_id,
       i.created AT TIME ZONE 'UTC' AS order_created_utc,
       BOOL_OR(COALESCE(r.source = 'bandsintown', FALSE)) OVER (PARTITION BY i.id)
           AS order_has_bit_ticket,
       g.event_id,
       e.name AS event_name,
       li.id AS invoice_item_id,
       li.ticket_type_id,
       li.quantity,
       COALESCE(r.source = 'bandsintown', FALSE) AS ticket_from_bit,
       r.referral_id AS click_id
FROM selected_orders AS i
JOIN tickets_ticketitemgroup AS g
    ON g.invoice_id = i.id AND g.item_type = 'ticket'
   AND g.transferred_from_id IS NULL AND g.is_payment_plan_ticket_copy IS NOT TRUE
JOIN financials_invoiceitem AS li ON li.id = g.invoice_item_id AND li.invoice_id = i.id
LEFT JOIN tickets_event AS e ON e.id = g.event_id
LEFT JOIN analytics_referralvisit AS r
    ON r.id = g.winning_referral_visit_id AND r.landing_event_id = g.event_id
ORDER BY i.created DESC NULLS LAST, i.id DESC, g.id;
