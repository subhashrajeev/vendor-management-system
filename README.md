# Vendor & Supplier Management System

A production-ready **Vendor & Supplier Management System** built for **IVR INTERIORS** using Next.js 14, TypeScript, TailwindCSS, and Supabase.

## Features

### 1. Vendor Directory
- **Comprehensive vendor profiles** with contact details, categories, and ratings
- **Search and filter** vendors by name, category, location, and favorites
- **Category management** for plywood, laminates, hardware, veneers, and more
- **Favorite vendors** for quick access
- **Encrypted storage** for sensitive data (GST numbers, bank details)

### 2. Price Lists & Catalogue
- **Item-level pricing** with SKU, description, unit, and minimum order quantity
- **CSV import/export** for bulk price list management
- **Category-based organization** of price items
- **Quick-select** from vendor price list when creating POs

### 3. Purchase Orders (PO) System
- **Complete PO lifecycle management**: Draft → Sent → Ordered → Received
- **Auto-generated PO numbers** with sequential numbering
- **Project linking** for tracking materials per project
- **Expected vs actual delivery tracking**
- **Multi-item orders** with automatic calculations
- **18% GST calculation** (configurable)
- **Status tracking** with visual indicators

### 4. Vendor Rating & Reviews
- **5-star rating system** after PO completion
- **Quality and delivery ratings** for detailed feedback
- **On-time delivery tracking** percentage
- **Automatic vendor score calculation** based on reviews

### 5. Notifications
- **Delayed delivery alerts** for pending POs
- **PO status change notifications**
- **Reorder threshold alerts** (extendable)

### 6. Integration Hooks
- **REST API endpoints** for inventory system integration
- **Webhook support** for PO received events
- **Standardized data format** for easy integration

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: TailwindCSS
- **Backend**: Supabase (PostgreSQL + Row Level Security)
- **Storage**: Supabase Storage (for documents/catalogs)
- **Encryption**: CryptoJS for sensitive data
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account ([supabase.com](https://supabase.com))
- Git

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd vendor-management-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. **Create a new Supabase project** at [supabase.com](https://supabase.com)

2. **Run the database migrations**:
   - Go to Supabase Dashboard → SQL Editor
   - Copy and run `supabase/migrations/20240101_initial_schema.sql`
   - Copy and run `supabase/migrations/20240102_seed_data.sql` (optional, for sample data)

3. **Get your Supabase credentials**:
   - Go to Project Settings → API
   - Copy the `Project URL` and `anon public` key

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Update the values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Encryption key for sensitive data
# Generate with: openssl rand -base64 32
ENCRYPTION_KEY=your-32-character-encryption-key

# Optional: Email service for notifications
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
```

**Important**: Generate a strong encryption key:

```bash
openssl rand -base64 32
```

This key encrypts bank details and GST numbers in the database.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Database Schema

### Core Tables

#### `vendors`
Stores vendor/supplier information with encrypted sensitive data.

```sql
- id (UUID)
- name, contact_person, phone, email
- categories (JSONB array)
- address, city, state, pincode
- gst_no (encrypted)
- bank_info_encrypted (JSON with account details)
- rating, total_orders
- is_favorite
- notes
```

#### `vendor_prices`
Price list for each vendor's items.

```sql
- id (UUID)
- vendor_id (FK)
- sku, description, unit
- price, min_order_qty
- category, is_active
```

#### `purchase_orders`
Purchase order management.

```sql
- id (UUID)
- po_number (auto-generated)
- vendor_id (FK), project_name
- items (JSONB array)
- subtotal, tax_amount, total_amount
- status (draft/sent/ordered/received/cancelled)
- expected_delivery_date, actual_delivery_date
```

#### `vendor_reviews`
Vendor performance tracking.

```sql
- id (UUID)
- vendor_id (FK), po_id (FK)
- rating, quality_rating, delivery_rating
- on_time (boolean)
- notes
```

### Database Functions

- `generate_po_number()`: Auto-generates sequential PO numbers (PO-000001, PO-000002, ...)
- `update_vendor_rating()`: Trigger to recalculate vendor rating on new review
- `update_vendor_total_orders()`: Trigger to increment order count on PO received

## Data Encryption

Sensitive data (bank details, GST numbers) is encrypted using **AES encryption** before storage.

### How It Works

1. **Encryption**: `lib/encryption.ts` provides `encryptData()` and `decryptData()` functions
2. **Storage**: Encrypted data is stored as text in the database
3. **Retrieval**: Data is decrypted on-the-fly when needed
4. **Key Management**: Encryption key is stored in environment variable (never commit to git)

### Bank Info Structure

```typescript
{
  account_no: string;
  ifsc: string;
  bank_name: string;
  upi_id: string;
}
```

## API Routes

### Vendors

- `GET /api/vendors` - List all vendors
- `POST /api/vendors` - Create new vendor
- `GET /api/vendors/:id` - Get vendor details
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor
- `GET /api/vendors/:id/prices` - Get vendor price list

### Purchase Orders

- `POST /api/purchase-orders` - Create new PO
- `PUT /api/purchase-orders/:id` - Update PO

### Integration Hooks

- `POST /api/integrations/inventory` - Inventory system webhook
- `GET /api/integrations/inventory` - Integration status

**Example**: Send PO data to inventory system

```bash
curl -X POST http://localhost:3000/api/integrations/inventory \
  -H "Content-Type: application/json" \
  -d '{"po_id": "uuid-here", "action": "receive"}'
```

Response:
```json
{
  "success": true,
  "po_number": "PO-000001",
  "vendor": "Premium Ply Suppliers",
  "items": [...],
  "message": "Ready to sync with inventory system"
}
```

## Deployment to Vercel

### Quick Deploy

1. **Push your code to GitHub**

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**:
   - Add all variables from `.env.local`
   - Especially `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `ENCRYPTION_KEY`

4. **Deploy**:
   - Click "Deploy"
   - Vercel will build and deploy automatically

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Set environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add ENCRYPTION_KEY

# Deploy to production
vercel --prod
```

## CSV Import/Export

### Export Price List

Navigate to vendor profile → Price List tab → Click "Export CSV"

### Import Price List

Prepare CSV with columns:
```
SKU,Description,Unit,Price,Min Order Qty,Category
PLY-BWP-19MM,BWP Grade Plywood 19mm,sheet,2800.00,5,plywood
```

Then: Vendor Profile → Price List → Import CSV

## Security Best Practices

1. **Never commit `.env.local`** - It's in `.gitignore`
2. **Rotate encryption keys** periodically
3. **Use Supabase Row Level Security (RLS)** for production
4. **Enable SSL** for all connections
5. **Implement authentication** before production deployment
6. **Audit logs** for sensitive operations

## Extending the System

### Add New Vendor Category

Edit `lib/types.ts`:

```typescript
export const VENDOR_CATEGORIES = [
  'plywood',
  'laminates',
  'hardware',
  'your-new-category', // Add here
  // ...
] as const;
```

### Add Custom PO Status

Edit `lib/types.ts`:

```typescript
export type POStatus =
  | 'draft'
  | 'sent'
  | 'ordered'
  | 'your-status' // Add here
  // ...
```

Update `getStatusColor()` in `lib/utils.ts` for styling.

### Integration with External Systems

Use the webhook endpoint to push/pull data:

```typescript
// Example: Sync with inventory on PO receive
const response = await fetch('/api/integrations/inventory', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ po_id, action: 'receive' })
});

const { items } = await response.json();
// Send items to your inventory API
await inventoryAPI.addItems(items);
```

## Folder Structure

```
vendor-management-system/
├── app/
│   ├── api/                    # API routes
│   │   ├── vendors/
│   │   ├── purchase-orders/
│   │   └── integrations/
│   ├── vendors/                # Vendor pages
│   ├── purchase-orders/        # PO pages
│   ├── notifications/          # Notifications
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Dashboard
│   └── globals.css
├── components/
│   ├── vendors/                # Vendor components
│   ├── purchase-orders/        # PO components
│   ├── ui/                     # Shared UI components
│   ├── Navigation.tsx
│   ├── StatsCard.tsx
│   └── RecentActivity.tsx
├── lib/
│   ├── supabase.ts            # Supabase client
│   ├── encryption.ts          # Data encryption
│   ├── types.ts               # TypeScript types
│   ├── utils.ts               # Utility functions
│   └── database.types.ts      # Database types
├── supabase/
│   └── migrations/            # SQL migrations
├── public/                    # Static assets
├── .env.example               # Environment template
└── README.md
```

## Sample Data

The system includes seed data with:
- 3 sample vendors (Premium Ply, Hardware Hub, Elite Laminates)
- 15+ price list items
- 4 sample purchase orders
- Vendor reviews

Run `20240102_seed_data.sql` to populate sample data.

## Troubleshooting

### "Missing Supabase environment variables"

Ensure `.env.local` has correct `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### "Decryption failed"

Encryption key mismatch. Ensure `ENCRYPTION_KEY` in `.env.local` matches the one used when data was encrypted.

### PO number not generating

Run the SQL function in Supabase:

```sql
SELECT generate_po_number();
```

If error, re-run the migration script.

### CORS errors with Supabase

Check Supabase project settings → API → "Site URL" includes your deployment domain.

## Support & Contributing

For issues, feature requests, or contributions:
- Create an issue on GitHub
- Submit a pull request

## License

MIT License - feel free to use for your interior design business!

---

**Built with ❤️ for IVR INTERIORS**

For questions or support, contact: [your-email@example.com]
