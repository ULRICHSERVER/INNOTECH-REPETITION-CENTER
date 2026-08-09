# INVOICES & RECEIPT MANAGEMENT (INVOICES_RECEIPTS.md)

## Professional Invoice Generation

The platform provides branded, itemized invoice generation for private tutoring and group repetitions.

### Invoice Structure & Components
Each invoice contains:
1. **Official Center Branding Header**:
   - Center Name: *INNOTECH Repetition & Academic Support Center*
   - Official Address, Phone, and Support Email.
2. **Invoice Identifiers & Timeline**:
   - Unique Invoice Code (e.g., `INV-2026-001`).
   - Issue Date & Due Date.
3. **Billed Customer Details**:
   - Parent Full Name & Contact Info.
   - Learner Name(s) & Academic Level.
4. **Itemized Tuition Breakdown**:
   - Service Name (e.g., *Secondary GCE O-Level STEM Drill*).
   - Selected Package / Schedule.
   - Gross Amount (XAF).
   - Applied Discounts (XAF).
   - Previous Settlements Paid (XAF).
   - Net Amount Due (XAF).
5. **Payment Operator Instructions**:
   - Designated MTN MoMo, Orange Money, and Bank Account details for direct settlement.

---

## Automated Official Receipt Generation

Receipts serve as legally binding proof of tuition settlement for parents and administrative auditors.

### Trigger Mechanism
When an administrator or automated operator changes a payment status to `Confirmed`:
1. The backend automatically instantiates a new `FinancialReceipt` record.
2. Generates an official receipt code (e.g., `RCT-2026-0801-09`).
3. Links the receipt directly to the source `paymentId` and `invoiceNumber`.
4. Populates center branding, payment method, transaction reference, and exact confirmed amount.
5. Emits a `RECEIPT_GENERATED` audit log event.

---

## Printing & PDF Export Capabilities

Both Parent and Admin Portals feature interactive view/modal dialogs equipped with native browser print controllers:
- **Print / Save as PDF**: Formatted with high-contrast print stylesheet aesthetics.
- **Parent Portal Access**: Parents can inspect, print, or download invoices and receipts directly from their personal dashboard.
- **Admin Portal Access**: Administrators can issue custom invoices on demand or inspect generated receipts for auditing purposes.
