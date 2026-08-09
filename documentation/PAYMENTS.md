# PAYMENT MANAGEMENT & METHODS (PAYMENTS.md)

## Configurable Payment Methods

The INNOTECH Repetition Center supports multi-channel payment options to accommodate parents across urban centers and remote regions:

1. **Mobile Money (MTN MoMo & Orange Money)**:
   - Primary payment channel in Cameroon.
   - Requires operator transaction reference (e.g., `MTN-REF-884920`, `OM-TRF-90211`).
   - Supports instant or offline verification.

2. **Bank Transfer**:
   - Used for direct wire transfers (UBA, Ecobank, CCA, CBC).
   - Requires wire transfer reference code and bank slip upload or verification.

3. **Cash**:
   - Accepted at physical branch offices (e.g., Douala Akwa Main Branch, Yaoundé Bastos Branch).
   - Confirmed on-site by center reception officers.

4. **Online Payment & Card**:
   - Credit/debit card processing (Visa, Mastercard).
   - Processed via secure gateway integrations.

5. **Custom Method**:
   - Configurable for employer sponsorships, educational grants, or custom check payments.

---

## Payment Lifecycle & Statuses

Every payment record transitions through a strictly defined status pipeline:

```
[Parent Submits Payment] ---> (Pending)
                                 |
        +------------------------+------------------------+
        |                        |                        |
(Admin Confirms)         (Transaction Fails)     (Admin Cancels / Invalid)
        v                        v                        v
   [Confirmed]               [Failed]                [Cancelled]
        |
 (Refund Issued)
        v
    [Refunded]
```

### Status Definitions
- **Pending**: Payment has been submitted by parent with operator reference; awaiting administrative verification.
- **Confirmed**: Payment verified against bank statement or MoMo log; funds acknowledged in center balance; **triggers automatic official receipt generation**.
- **Failed**: Gateway or operator rejected the transaction.
- **Refunded**: Tuition funds returned to parent following formal cancellation or review.
- **Cancelled**: Payment voided due to invalid reference, duplicate entry, or parent request.

---

## Direct Payment Workflows

### Parent Portal Workflow
1. Parent logs into the Parent Portal and navigates to **Finance & Payments**.
2. Parent reviews outstanding invoices and selects **Make Direct Payment**.
3. Parent selects payment method (Mobile Money, Bank Transfer, Card, Cash).
4. Parent inputs amount, transaction reference, and optional notes.
5. System creates a `Pending` payment record and logs an audit entry.

### Admin Portal Workflow
1. Admin opens **Finance & Control Core** -> **Payments & Transactions**.
2. Admin filters by `Pending` payments and verifies the transaction reference against mobile money or bank statements.
3. Admin clicks **Confirm**, **Refund**, or **Cancel**.
4. Upon confirmation:
   - Payment status updates to `Confirmed`.
   - Associated invoice `amountPaid` and `paymentStatus` update automatically.
   - An official `FinancialReceipt` is automatically generated and linked.
   - An immutable security audit log is created.
