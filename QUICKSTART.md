# Quick Start Guide

Get the Vendor Management System running in 5 minutes!

## 1. Clone & Install

```bash
git clone <repo-url>
cd vendor-management-system
npm install
```

## 2. Set Up Supabase

### Create Project
1. Go to [supabase.com](https://supabase.com) → New Project
2. Wait for setup to complete

### Run Migrations
1. Dashboard → SQL Editor → New Query
2. Copy & run: `supabase/migrations/20240101_initial_schema.sql`
3. Copy & run: `supabase/migrations/20240102_seed_data.sql`

### Get Credentials
- Dashboard → Settings → API
- Copy **Project URL** and **anon public key**

## 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
ENCRYPTION_KEY=$(openssl rand -base64 32)
```

## 4. Run App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 5. Explore Features

### Sample Data (from seed migration)
- 3 Vendors: Premium Ply, Hardware Hub, Elite Laminates
- 15+ Price list items
- 4 Purchase orders
- Vendor reviews

### Try These Actions

1. **View Vendors**
   - Go to Vendors page
   - Search, filter by category
   - Click on a vendor

2. **Create Purchase Order**
   - Click "Create PO" button
   - Select vendor
   - Add items from price list
   - Submit

3. **Check Dashboard**
   - View stats and recent activity

## Next Steps

- Read full [README.md](README.md) for detailed documentation
- Follow [DEPLOYMENT.md](DEPLOYMENT.md) to deploy to Vercel
- Customize vendor categories in `lib/types.ts`
- Add your own vendors and price lists

## Common Issues

**"Missing Supabase environment variables"**
- Check `.env.local` exists and has correct values

**"Error loading vendors"**
- Verify migrations ran successfully in Supabase

**Encryption errors**
- Ensure ENCRYPTION_KEY is set in `.env.local`

## Need Help?

- Check [README.md](README.md) troubleshooting section
- Review Supabase logs in dashboard
- Check browser console for errors

---

**Happy vendor managing! 🎉**
