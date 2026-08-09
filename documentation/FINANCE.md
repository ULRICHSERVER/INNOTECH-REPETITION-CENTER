# INNOTECH REPETITION CENTER - FINANCIAL MANAGEMENT SYSTEM (FINANCE.md)

## Overview & Architecture
Finance is treated as a **core module** within the INNOTECH Repetition Center platform.
- **Architectural Principle**: No Model-View-Controller (MVC) pattern is used. State and financial controllers operate directly via RESTful endpoints, persistent JSON storage (`dbData`), and reactive React client views.
- **Scope**: Serves both Parent and Admin portals with end-to-end management covering tuition billing, payment collection, direct deposits, tutor disbursements, operational expenses, receipt generation, and security audit logging.

---

## Core Data Models & Schemas

### 1. Payment Record (`PaymentRecord`)
- `id`: Unique Payment identifier (e.g., `PAY-2026-001`).
- `parentName` & `parentId`: Parent customer associated with the payment.
- `learnerName`: Learner receiving private tutoring or group repetition.
- `repetitionCode`: Target repetition request or active package code.
- `amount` & `currency`: Numerical value and currency (default: `XAF`).
- `method`: Payment method (`Cash`, `Bank transfer`, `Mobile Money`, `Online payment`, `Card`, `Custom method`).
- `transactionRef`: Operator or bank reference (e.g., `MTN-REF-884920`, `UBA-TRF-00192`).
- `date`: Issuance date (`YYYY-MM-DD`).
- `status`: Payment status lifecycle (`Pending`, `Confirmed`, `Failed`, `Refunded`, `Cancelled`).
- `receiptNumber`: Linked receipt ID (generated automatically upon confirmation).
- `notes`: Optional payment remarks or billing details.

### 2. Financial Invoice (`FinancialInvoice`)
- `id` & `invoiceNumber`: Unique invoice code (e.g., `INV-2026-001`).
- `parentName` & `parentId`: Parent recipient.
- `learnerName`: Registered child or children.
- `service` & `packageName`: Tutoring service & package details.
- `amount`: Gross tuition fee.
- `discount`: Itemized discount applied.
- `amountPaid`: Total settled amount.
- `amountDue`: Net remaining balance (`amount - discount - amountPaid`).
- `paymentStatus`: Status (`Pending`, `Partial`, `Paid`, `Overdue`, `Cancelled`).
- `issueDate` & `dueDate`: Billing timeline.
- `paymentInfo`: Payment operator instructions (MoMo numbers, bank accounts).
- `branding`: Center logo text, address, contact phone, and official email.

### 3. Financial Receipt (`FinancialReceipt`)
- `id` & `receiptNumber`: Official receipt code (e.g., `RCT-2026-001`).
- `paymentId`: Source payment transaction reference.
- `invoiceNumber`: Associated invoice reference.
- `parentName` & `learnerName`: Parent and child details.
- `amount` & `currency`: Confirmed settled amount.
- `method`: Method used for payment.
- `date` & `transactionRef`: Settlement date and operator reference.
- `centerName` & `branding`: Official center branch name and branding header.

### 4. Expense Record (`ExpenseRecord`)
- `id`: Expense identifier (e.g., `EXP-2026-001`).
- `category`: Category (`Staff/tutor payments`, `Transport`, `Internet`, `Equipment`, `Teaching materials`, `Advertising`, `Platform costs`, `Other`).
- `amount`: Expenditure amount in XAF.
- `description`: Detailed note on expense purpose.
- `date`: Expense date (`YYYY-MM-DD`).
- `paidTo`: Beneficiary or vendor name.
- `reference`: Disbursement reference code.

### 5. Audit Log Record (`AuditLogRecord`)
- `id`: Audit log ID (`AUD-xxxx`).
- `action`: Specific financial action performed (e.g., `PAYMENT_SUBMITTED`, `PAYMENT_STATUS_UPDATED`, `EXPENSE_LOGGED`, `EXPENSE_DELETED`).
- `performedBy`: Username or staff name executing the action.
- `role`: Actor authorization level (`Parent`, `Admin`, `SuperAdmin`).
- `timestamp`: ISO timestamp of execution.
- `details`: Detailed summary of affected records and parameters.

---

## Net Earnings & Financial Calculation Logic

The system performs real-time financial aggregation across all confirmed records:

$$\text{Expected Revenue} = \sum \text{FinancialInvoices.amount}$$

$$\text{Received Revenue} = \sum \text{Confirmed Payments.amount}$$

$$\text{Outstanding Revenue} = \text{Expected Revenue} - \text{Discounts} - \text{Received Revenue}$$

$$\text{Total Expenses} = \sum \text{ExpenseRecords.amount}$$

$$\text{Net Earnings} = \text{Received Revenue} - \text{Total Expenses}$$

### Timeframe Support
Financial reports can be dynamically aggregated across standard timeframes:
- **Daily**: Settlements and expenditures for the current date.
- **Weekly**: Rolling 7-day or current calendar week total.
- **Monthly**: Default view for monthly tuition cycles and tutor disbursements.
- **Yearly**: Annual financial report.

---

## Security & Protected Financial Modifications

1. **Authorization Controls**: Only authorized administrators can alter payment status, delete expense records, or issue new invoices.
2. **No Silent Deletion**: Every deletion of a financial record (e.g. expenses) triggers an immutable entry in the `auditLogs` collection with timestamp and actor identity.
3. **Automated Receipts**: Confirming a payment automatically issues an official receipt record (`FinancialReceipt`) with center branding and payment details.
4. **Protected Modification**: All financial mutations undergo strict server-side validation.
