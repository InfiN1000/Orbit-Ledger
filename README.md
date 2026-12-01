# Orbit Ledger

## Related records

Run `sql/document_links.sql` after `sql/auth_records.sql` to enable searchable parent/child links. Existing records remain valid; links and source IDs are optional. New records keep their parent ID in `data._sourceId` (or `data._sourceIds` for a multi-item purchase request) and the `document_links` table stores navigable relationships.

Link diagram:

```text
Purchase Request -> Purchase Order -> Disbursement Voucher
                          |\
                          +--> Stock Card <-> Supplies Ledger Card
                          +--> Supplies Ledger Card
Stock Card / Supplies Ledger Card -> Purchase Request
```

Field labels and link behavior live in `links.js`. To add a link, append one config entry with `from`, `to`, `type`, and any `header` or `lines` source-to-target label maps. Use an `action` only when a link needs a workflow such as `receive_delivery`, `movement_copy`, or `reorder`.

### Verification checklist

- [ ] Pull a PR into a PO and confirm entity, fund cluster, PR reference, and item lines.
- [ ] Pull a PO into a DV and confirm payee fields, PO total, and generated particulars; accounting entry remains manual.
- [ ] Receive a partial PO delivery and confirm receipt rows in both item cards.
- [ ] Confirm Stock Card and Supplies Ledger Card receipt and issue quantities stay in sync.
- [ ] Enter an issue greater than available balance and confirm it is blocked with a message.
- [ ] Select multiple reorder flagged items and confirm one prefilled PR is created.
- [ ] Export a pulled record to PDF and Excel and confirm its values appear.
