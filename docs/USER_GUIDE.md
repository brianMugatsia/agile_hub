# Agile Hub User Guide

**Agile Hub** is an enterprise multi-tenant retail, service, and business management platform designed to streamline multi-hub retail operations, service bookings, inventory tracking, sales attribution, customer management, staff payroll, agent and service commissions, and financial accounting.

This user guide follows the normal application screens from **Dashboard** to **Settings**. The sidebar is role-filtered, so you only see sections available to your account. If an expected screen or button is missing, ask an administrator to check your role, permissions, and hub membership; do not share accounts.

---

## 1. Sign in and orient yourself

1. Open the application URL and sign in with your username or email and password.
2. Start at **Dashboard**. Use the sidebar to navigate across **Operations**, **Services & Equipment**, **Staff & Payments**, **Finance & Insight**, **Reports**, and **Administration**.
3. Open your profile to update contact details or change your password. Use **Notifications** to read alerts such as low-stock warnings, commission accruals, booking updates, and payroll status changes.
4. Sign out when finished, especially on a shared device.

Lists generally provide search, filters, pagination, and CSV/Excel downloads where enabled. Use **Details** to inspect a record, and **Edit** where authorized.

---

## 2. How to perform data entries

Agile Hub supports three primary methods for entering and managing operational data, depending on scale and workflow:

### A. Interactive Web Form Entry (Single Records)
1. **Navigate**: Use the role-filtered sidebar to locate the target module (e.g., **Members**, **Products**, **Inventory**, **Sales**, **Finance → Expenses**, **Payroll**).
2. **Initiate Creation**: Click the primary action button for the screen (e.g., **Add customer**, **Add product**, **New sale**, **Record movement**, **Add expense**).
3. **Complete Form Fields**: Fill in required fields (marked with indicators) such as Hub assignment, names, SKUs, quantities, monetary amounts, and categories.
4. **Validation & Submission**: Submit the form. The system performs inline validation and transactional checks (e.g., verifying stock availability for sales). Upon success, a confirmation message appears and you are redirected to the record detail or list view.
5. **Editing & Locking**: To modify an existing record, open its detail view and select **Edit** (if authorized). Note that core financial and inventory lines on locked transactional records (such as completed sales, stock movements, or approved salaries) are restricted to prevent ledger discrepancies; only metadata fields like notes or payment references can be updated.

### B. Bulk Spreadsheet Imports (Batch Data Entry)
For large initial setup or batch updates (such as products, inventory balances, member profiles, or operating expenses):
1. **Navigate**: Open the target module and select **Import** (e.g., **Products → Import**, **Inventory → Import**, **Members → Import**, **Expenses → Import**).
2. **Download Template**: Download the provided Excel template (`.xlsx`) which specifies the required column headers and format.
3. **Populate Data**: Enter data rows into the spreadsheet. 
   - Observe limits: Maximum 500 data rows per file; file size must be 2 MB or smaller.
   - **Important**: Do not include Excel formulas in cells; provide static values only.
4. **Upload & Preview**: Upload the completed workbook. Agile Hub stages the import and runs validation checks across all rows.
5. **Handle Validation Errors**: If rows contain validation issues, review the error report. Rejected rows can be downloaded with validation explanations for correction. Staged reports remain available to the uploader for 15 minutes.
6. **Confirm Import**: Review the valid preview rows and confirm the import to commit records transactionally into the database.

### C. Programmatic / API Data Entry
For automated integrations or external system connectors, authenticated REST API endpoints (under `/api/`) support programmatic record creation and state transitions (such as completing sales or booking services) using valid JWT authentication tokens and appropriate permission scopes.

---

## 3. Dashboard (`/dashboard/`)

The Dashboard is your primary control center immediately after sign-in:
- **Active Hub Switcher**: Switch between accessible operating hubs to view hub-scoped metrics and operations.
- **Key Performance Indicators (KPIs)**: Summarized operational metrics including sales totals, inventory levels, active members, and financial summaries.
- **Operational Alerts**: Real-time warnings such as low stock levels, pending approvals, and unverified transactions.
- **Quick Actions**: Shortcuts to commonly used actions like recording sales, adding products, or reviewing pending payroll items.

---

## 4. Administration: Accounts, Users & Hubs (`/accounts/`, `/hubs/`)

### Managing Users & Roles
- **User Directory**: Navigate to **Administration → Users** to view system users.
- **Add User**: Click **Add user**, enter name, email, username, phone, role, and initial password.
- **Roles & Permissions**: Assign appropriate roles (Super Admin, Admin, Hub Manager, Finance Officer, Sales Agent, Service Provider, Worker, Member, Viewer). Least-privileged access is strongly recommended.
- **Password & Profile**: Users can update their contact details or change passwords via **Profile** and **Password Change**.

### Managing Hubs
- **Hub List**: Super Admins can manage operational hubs under **Hubs**.
- **Add Hub / Edit Hub**: Create physical or operational hubs with names, codes, and location details.
- **Hub Memberships**: Assign staff and managers to specific hubs. Hub managers can operate only within their assigned hubs.

---

## 5. Members, Customers & Contributions (`/members/`)

### Customer Management
- Navigate to **Members → Customers** to view registered buyers.
- Use **Add customer** to register new customers with contact details, hub assignment, and category.
- Customer upgrade workflows support transitioning retail buyers to registered business partners.

### Business Registry
- Navigate to **Members → Businesses** to manage member-owned businesses.
- Link businesses to members, enter business names, registration details, hub assignment, and operational status.

### Contributions & Savings
- Track member savings, share capital, and membership contributions under **Members → Contributions**.
- Record contributions using **Add Contribution** or bulk import via spreadsheet templates.

### Bulk Import
- Member and business records can be batch-imported using Excel templates via **Members → Import**.

---

## 6. Products, Inventory & Purchase Orders (`/products/`, `/inventory/`)

### Understanding SKU (Stock Keeping Unit)
A **SKU** is a unique alphanumeric code assigned to each distinct product, variant, or item managed in Agile Hub. 
- **Purpose**: SKUs uniquely identify items across multi-hub inventories, link sales to stock reductions, connect purchase orders to supplier deliveries, and prevent product duplication.
- **Rules & Formatting**:
  - **Uniqueness**: SKUs must be globally unique across the entire system (enforced case-insensitively).
  - **Length**: Up to 40 characters.
  - **Best Practices**: Use clear, structured alphanumeric codes (e.g., `PROD-OIL-500`, `AGRI-FEED-01`). Avoid spaces or special characters that may complicate URL routing or barcode scanning.

### Managing Products & Opening Stock
1. **Add Product**: Navigate to **Products → Add product**. Enter the unique **SKU**, name, selling price, cost price, unit, category, and reorder level. Save the product.
2. **Record Opening Stock**: Navigate to **Inventory → Record movement**. Select the correct hub, enter the product SKU, select movement type (e.g., `Receipt`), enter quantity, and save.
3. **Bulk Import**: Use **Products → Import** and **Inventory → Import** with Excel templates to batch-upload catalogs and opening balances.

### Suppliers & Purchase Orders
- **Suppliers**: Manage supplier directories under **Purchase orders → Suppliers**.
- **Purchase Orders**: Create purchase orders for items reaching reorder levels.
- **Receiving Orders**: Process deliveries using the order's **Receive** action to automatically update inventory ledger balances and order status.

---

## 7. Sales & Stock Reconciliation (`/sales/`)

- **Recording Sales**: Admins, Hub Managers, and Sales Agents navigate to **Sales → New sale**, select hub, product SKU, quantity, customer details, and payment method, then submit. The system verifies stock availability, records the sale, deducts inventory, and accrues agent commission.
- **Edits & Locks**: Edits are restricted to customer contact details, payment reference, and notes; core financial and inventory lines are locked.
- **Refunds**: Authorized refunds record returned stock and cash refund outflows.
- **Reconciliation**: Review **Sales / stock reconciliation** reports to audit sales quantities against inventory ledger movements.

---

## 8. Services, Resources, Providers & Bookings (`/services/`)

- **Service Catalog**: Manage service types and standard pricing under **Services → Catalog**.
- **Hub Resources**: Track equipment, ripening chambers, harvesters, and machinery under **Services → Resources**.
- **Service Providers**: Manage internal workers and external partner providers under **Services → Providers**.
- **Service Bookings**: Create and manage service bookings (e.g., ripening batches or equipment rentals) under **Services → Bookings**, executing status updates and completion workflows.

---

## 9. Staff, Payroll & Commissions (`/payroll/`, `/commissions/`)

### Staff & Payroll
- **Workers**: Manage worker profiles and salary details under **Payroll → Workers**.
- **Salary Preparation**: Under **Payroll → Salaries → Prepare salary**, select worker and period, enter gross pay and deductions, and submit for approval.
- **Approval & Payment**: Authorized approvers **Approve** salaries. Finance Officers execute **Pay**, recording payroll cash outflows.

### Commissions
- **Agent Commissions**: Automatically accrued upon completed sales by Sales Agents. Super Admins configure rates under **Commissions → Settings**. Review, approve, pay, or reverse commissions through commission screens.
- **Service Commissions**: Service provider commissions managed under **Commissions → Service Commissions**.

---

## 10. Finance, Expenses & Financial Tools (`/finance/`)

- **Income Statement**: Summarizes revenue, cost of goods sold, accrued commissions, payroll, and operating expenses over selected date ranges.
- **Cash Flow**: Tracks cash inflows and outflows from sales, refunds, commissions, payroll, and manual entries.
- **Expenses**: Record operating expenses under **Finance → Expenses**. Supports creation, editing, deletion, export, and Excel template import.
- **Balance Sheet Components**: Browse **Assets**, **Liabilities**, **Equity**, **Startup Costs**, and **Funding Sources**.
- **Decision Support Pro Forma Tools**: Utilize **Break-Even Calculator**, **Projections**, and **Financial Ratios** for business planning.

---

## 11. Reports, Approvals Inbox & Audit Logs (`/reports/`, `/audit/`)

- **Reports**: Access operational summaries, **Inventory Reconciliation**, **Gross Margins**, and **Forecasting Reports** via **Reports**.
- **Approvals Inbox**: Centralized approval queue under **Reports → Approvals** for pending salary, agent commission, and service commission approvals.
- **Audit Logs**: Comprehensive traceability of sensitive actions (restricted to Super Admins) under **Audit Logs**, exportable in multiple formats.

---

## 12. Notifications (`/notifications/`)

- Real-time operational alerts accessible via the top navigation for low stock warnings, commission accruals, booking updates, and payroll status changes.

---

## 13. Settings & Security (`/settings/`)

- Navigate to **Settings** (accessible to Admins, Super Admins, and Hub Managers) to access:
  - **Account Security**: Links to manage profile details and update passwords.
  - **Administration Links**: Quick access to manage users and hubs based on assigned permissions.

---

## 14. Role quick reference

| Role | Typical work & scope |
| --- | --- |
| Super Admin | Full system administration, hubs, users, permissions, and commission settings |
| Admin | Organization users and operations; member/business maintenance; prepare/approve salaries |
| Hub Manager | Assigned hub operations, stock, purchase orders, sales, services, and local worker profiles |
| Finance Officer | Hub-scoped finance, commission/payroll review and payment, expense and report exports |
| Sales Agent | Record sales and view own commission history |
| Service Provider | Service bookings, execution, and service commission tracking |
| Worker | View own salary records and notifications |
| Member / Customer | Profile, business, contributions, and personal transaction access |
| Viewer | Read-only operational and reporting access in assigned hubs |

---

## 15. Practice safely with demo records & limitations

Use a dedicated demo environment for testing and training. Agile Hub functions as an operational and business management system rather than a full double-entry general ledger; reconcile key financial statements independently before statutory reporting.
