-- Beta PostgreSQL | SHOWPASS-BETA-KRN | Read-only. Run the whole statement.
-- The Sentry sample is 2093145. The Slack example is 2099987 / 1036742.
-- Read the most negative estimates first. Amounts repeat per fee, so do not sum rows.
-- A fee ID identifies the saved fee. Rate IDs below are present-day candidates only.
WITH requested(basket_id, expected_invoice_id, sentry_earned) AS (
    VALUES (2093145, NULL::integer, -4.30::numeric),
           (2099987, 1036742, NULL::numeric)
), lines AS (
    SELECT r.*, b.invoice_id, b.purchase_source_platform, b.payment_venue_id,
           CASE WHEN b.id IS NULL THEN 'basket missing'
                WHEN b.invoice_id IS NULL THEN 'no linked invoice'
                WHEN r.expected_invoice_id IS NULL THEN 'linked'
                WHEN b.invoice_id = r.expected_invoice_id THEN 'matches Slack'
                ELSE 'different invoice' END AS invoice_check,
           g.id AS group_id, g.venue_id, v.name AS venue_name,
           g.event_id, e.name AS event_name, e.parent_event_id,
           g.type_id AS ticket_type_id, tt.name AS ticket_type_name, tt.parent_ticket_type_id,
           g.item_type, g.parent_id, g.price_tier_id, g.quantity,
           g.invoice_item_id, ii.invoice_id AS line_invoice_id, ii.amount_earned AS saved_earned,
           g.subtotal, g.discount_amount, g.service_fees, g.taxes, g.shipping_cost,
           g.company_fees, g.cc_fees, g.discovery_charges, g.resale_charges, g.bit_charges,
           g.venue_internal_fees, g.venue_custom_fees,
           -- Estimate for standard paid root groups only. The actual saved line is separate.
           CASE WHEN g.parent_id IS NULL AND g.price > 0
                 AND g.item_type NOT IN ('tip', 'protection', 'donation')
                 AND b.payment_type IN (2, 3, 10, 11, 12, 13, 14)
                 AND g.subtotal_2 + g.service_fees + g.taxes + g.total_commission > 0
                 AND b.uses_added_fee_calculation IS NOT TRUE
                THEN g.subtotal + g.discount_amount + g.taxes + g.shipping_cost
                   + g.service_fees + COALESCE(g.tip_fees, 0)
                   - COALESCE(g.company_fees, 0) - COALESCE(g.cc_fees, 0)
                   - COALESCE(g.discovery_charges, 0) - COALESCE(g.resale_charges, 0)
                   - COALESCE(g.bit_charges, 0)
           END AS estimated_earned
    FROM requested r
    LEFT JOIN tickets_ticketbasket b ON b.id = r.basket_id
    LEFT JOIN tickets_ticketitemgroup g ON g.basket_id = b.id
    LEFT JOIN venues_venue v ON v.id = g.venue_id
    LEFT JOIN tickets_event e ON e.id = g.event_id
    LEFT JOIN tickets_tickettype tt ON tt.id = g.type_id
    LEFT JOIN financials_invoiceitem ii ON ii.id = g.invoice_item_id
), fees AS (
    SELECT l.*, f.family, f.fee,
           (f.fee ->> ('venue_' || f.family || '_fee'))::bigint AS fee_id,
           CASE f.family WHEN 'internal' THEN NOT (f.fee ->> 'is_matched')::boolean
                         WHEN 'custom' THEN (f.fee ->> 'is_absorbed')::boolean END AS absorbed,
           (f.fee ->> 'fee_value')::numeric AS fee_amount
    FROM lines l
    -- Append the two lists. Joining them to one another would multiply the fees.
    LEFT JOIN LATERAL (
        SELECT s.family, j.fee
        FROM (VALUES ('internal', l.venue_internal_fees), ('custom', l.venue_custom_fees)) s(family, data)
        CROSS JOIN LATERAL jsonb_array_elements(
            CASE WHEN jsonb_typeof(s.data) = 'array' THEN s.data ELSE '[]'::jsonb END
        ) j(fee)
    ) f ON true
)
SELECT f.basket_id, f.invoice_check, f.invoice_id, f.group_id, f.estimated_earned,
       f.sentry_earned, f.estimated_earned = f.sentry_earned AS matches_sentry_amount,
       f.saved_earned, f.family, f.fee ->> 'fee_type' AS fee_type, f.fee ->> 'name' AS fee_name,
       f.fee_id, f.fee_amount, f.absorbed, c.rate_candidates,
       f.venue_id, f.venue_name, f.event_id, f.event_name, f.ticket_type_id, f.ticket_type_name,
       f.purchase_source_platform, f.fee ->> 'payment_type' AS fee_payment_type,
       f.fee ->> 'fee_added' AS flat_rate, f.fee ->> 'fee_percent' AS rate_fraction,
       f.fee ->> 'fee_tax_type' AS tax_on, f.fee -> 'taxes_applied_to_fee' AS nested_taxes,
       f.fee ->> 'description' AS fee_description, f.item_type, f.quantity, f.parent_id, f.price_tier_id,
       f.subtotal, f.discount_amount, f.service_fees, f.taxes, f.shipping_cost,
       f.company_fees, f.cc_fees, f.discovery_charges, f.resale_charges, f.bit_charges,
       f.payment_venue_id, f.invoice_item_id, f.line_invoice_id
FROM fees f
-- Match ticket rules by saved fee ID, location, rate, channel and payment.
-- Do not infer a winner for locked prices, edited rules, modules or overlapping overrides.
-- Empty candidates mean scope is unresolved. Keep the saved fee either way.
LEFT JOIN LATERAL (
    SELECT string_agg(
        CASE WHEN a.ticket_type_id IS NOT NULL THEN 'Ticket Type ' || a.ticket_type_id
             WHEN a.event_id IS NOT NULL THEN 'Event ' || a.event_id
             ELSE 'Venue ' || f.venue_id END
        || ' (rate ID ' || a.id || COALESCE(', overrides ' || a.overrides_id, '') || ')',
        ' | ' ORDER BY a.id
    ) AS rate_candidates
    FROM (
        SELECT i.id, i.event_id, i.ticket_type_id, i.overrides_id, i.fee_added, i.fee_percent
        FROM financials_venueinternalfeevalue i
        WHERE f.family = 'internal' AND i.venue_internal_fee_id = f.fee_id
          AND i.venue_id = f.venue_id AND i.archived IS NOT TRUE
          AND i.gift_card_denomination_id IS NULL AND i.module_price_id IS NULL
          AND i.is_fallback_gateway_fee IS NOT TRUE
          AND i.product_id IS NULL AND i.product_attribute_id IS NULL
          AND i.membership_group_id IS NULL AND i.membership_level_id IS NULL
          AND (i.item_type = 'ticket' OR 'ticket' = ANY(i.item_types)
               OR (i.item_type IS NULL AND cardinality(i.item_types) = 0))
          AND (cardinality(i.purchase_platforms) = 0 OR f.purchase_source_platform = ANY(i.purchase_platforms))
          AND (cardinality(i.payment_types) = 0 OR (f.fee ->> 'payment_type') = ANY(i.payment_types::text[]))
        UNION ALL
        SELECT u.id, u.event_id, u.ticket_type_id, u.overrides_id, u.fee_added, u.fee_percent
        FROM financials_venuecustomfeevalue u
        WHERE f.family = 'custom' AND u.venue_custom_fee_id = f.fee_id
          AND u.venue_id = f.venue_id AND u.is_absorbed = f.absorbed
          AND u.product_id IS NULL AND u.product_attribute_id IS NULL
          AND u.membership_group_id IS NULL AND u.membership_level_id IS NULL
          AND 'ticket' = ANY(u.item_types) AND 'online' = ANY(u.purchase_platforms)
          AND 'card' = ANY(u.payment_types)
    ) a
    WHERE f.item_type = 'ticket' AND f.parent_id IS NULL
      AND f.purchase_source_platform IN ('psp_web', 'psp_mobile', 'psp_widget')
      AND f.fee ->> 'payment_type' IN ('2','3','10','11','12','13','14','card')
      AND f.fee ->> 'module_price_id' IS NULL
      AND (f.fee ->> 'is_fallback_gateway_fee')::boolean IS NOT TRUE
      AND (a.ticket_type_id IS NULL OR a.ticket_type_id IN (f.ticket_type_id, f.parent_ticket_type_id))
      AND (a.event_id IS NULL OR a.event_id IN (f.event_id, f.parent_event_id))
      AND a.fee_added = (f.fee ->> 'fee_added')::numeric
      AND a.fee_percent = (f.fee ->> 'fee_percent')::numeric
) c ON true
ORDER BY f.estimated_earned ASC NULLS LAST, f.basket_id, f.group_id,
         f.absorbed DESC NULLS LAST, f.fee_amount DESC NULLS LAST, f.family, f.fee_id;
