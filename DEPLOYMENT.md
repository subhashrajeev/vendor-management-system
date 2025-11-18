# Deployment Guide - Vercel

Complete step-by-step guide to deploy the Vendor Management System to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier works)
- Supabase project set up with migrations run

## Step 1: Prepare Supabase

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose organization and enter:
   - Project name: `vendor-management-ivr`
   - Database password: (generate strong password)
   - Region: Choose closest to your users
4. Wait for project to be created (~2 minutes)

### 1.2 Run Migrations

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy entire contents of `supabase/migrations/20240101_initial_schema.sql`
4. Paste and click "Run"
5. Wait for success message
6. Repeat for `supabase/migrations/20240102_seed_data.sql` (optional)

### 1.3 Get Supabase Credentials

1. Go to **Project Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (long string)

Keep these handy for Vercel setup.

## Step 2: Prepare Repository

### 2.1 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: Vendor Management System"
```

### 2.2 Push to GitHub

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/vendor-management-system.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### 3.1 Import Project

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Add New..."** → **"Project"**
4. Find your `vendor-management-system` repository
5. Click **"Import"**

### 3.2 Configure Project

#### Framework Preset
- Auto-detected as **Next.js** ✓

#### Root Directory
- Leave as `./` (root)

#### Build Settings
- Build Command: `npm run build` (default)
- Output Directory: `.next` (default)
- Install Command: `npm install` (default)

### 3.3 Add Environment Variables

Click **"Environment Variables"** and add:

| Name | Value | Note |
|------|-------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxx.supabase.co` | From Supabase API settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGc...` | From Supabase API settings |
| `ENCRYPTION_KEY` | Generate with `openssl rand -base64 32` | Keep secure! |

**Important**: Mark `ENCRYPTION_KEY` as **secret** (checkbox).

### 3.4 Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes for build and deployment
3. You'll see "Congratulations!" when done
4. Click "Visit" to see your live app

## Step 4: Configure Supabase for Production

### 4.1 Add Vercel Domain to Supabase

1. Go to Supabase Dashboard → **Authentication** → **URL Configuration**
2. Add Site URL: `https://your-project.vercel.app`
3. Add Redirect URLs: `https://your-project.vercel.app/**`

### 4.2 Enable Row Level Security (RLS)

For production, enable RLS policies (already set up in migration):

```sql
-- Verify RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
AND tablename IN ('vendors', 'purchase_orders', 'vendor_prices');
```

Should return `rowsecurity = true` for all tables.

## Step 5: Custom Domain (Optional)

### 5.1 Add Domain in Vercel

1. In Vercel project dashboard, go to **Settings** → **Domains**
2. Click "Add"
3. Enter your domain: `vendors.ivrinteriors.com`
4. Follow DNS configuration instructions

### 5.2 Update Supabase URLs

Add your custom domain to Supabase URL configuration (Step 4.1).

## Step 6: Post-Deployment Checks

### 6.1 Verify Deployment

Visit your app and check:

- [ ] Homepage loads
- [ ] Can view vendors list
- [ ] Can create new vendor
- [ ] Can create purchase order
- [ ] Notifications page works
- [ ] No console errors

### 6.2 Test Sample Data

If you ran the seed migration:

- [ ] 3 vendors appear in directory
- [ ] Vendors have price lists
- [ ] 4 purchase orders exist
- [ ] Dashboard shows stats

### 6.3 Test Encryption

1. Create a vendor with bank details
2. Check Supabase database directly
3. Verify `bank_info_encrypted` is encrypted (not plaintext)

## Step 7: Continuous Deployment

Vercel automatically deploys on every push to `main` branch:

```bash
# Make changes
git add .
git commit -m "Add new feature"
git push origin main

# Vercel auto-deploys (check dashboard for status)
```

## Environment Variables Management

### Add New Variable

```bash
# Via Vercel CLI
vercel env add VARIABLE_NAME

# Or in Vercel Dashboard:
# Settings → Environment Variables → Add
```

### Update Existing Variable

1. Go to Vercel Dashboard → **Settings** → **Environment Variables**
2. Find variable
3. Click **"Edit"**
4. Update value
5. **Redeploy** for changes to take effect

### Secrets Management

Never commit:
- `.env.local`
- Encryption keys
- Database passwords
- API keys

Use Vercel environment variables for all secrets.

## Monitoring & Logs

### View Deployment Logs

1. Vercel Dashboard → **Deployments**
2. Click on a deployment
3. View **"Build Logs"** and **"Function Logs"**

### View Runtime Logs

1. Vercel Dashboard → **Logs** tab
2. Filter by date/time
3. Search for errors

### Set Up Alerts

1. Vercel Dashboard → **Settings** → **Notifications**
2. Enable email/Slack alerts for:
   - Deployment failures
   - Build errors
   - High error rates

## Performance Optimization

### 1. Enable Edge Functions (Optional)

For faster response times globally:

1. Add to `next.config.mjs`:

```javascript
export const runtime = 'edge';
```

### 2. Database Indexing

Ensure indexes exist (already in migration):

```sql
-- Check indexes
SELECT tablename, indexname
FROM pg_indexes
WHERE schemaname = 'public'
AND tablename IN ('vendors', 'purchase_orders', 'vendor_prices');
```

### 3. Caching

Vercel automatically caches static assets. For API routes:

```typescript
export const revalidate = 60; // Revalidate every 60 seconds
```

## Backup & Recovery

### Database Backups

Supabase automatically backs up your database. To download:

1. Supabase Dashboard → **Database** → **Backups**
2. Choose backup point
3. Download SQL dump

### Environment Variables Backup

Keep a secure copy of all environment variables in a password manager.

## Scaling

### Vercel Limits (Free Tier)

- 100 GB bandwidth/month
- 6,000 build minutes/month
- Serverless function execution: 100 GB-hours

### Upgrade When Needed

Monitor usage in Vercel Dashboard. Upgrade to Pro if you hit limits:
- Unlimited bandwidth
- Unlimited builds
- Better performance

## Troubleshooting

### Build Fails

Check build logs for errors:
- Missing environment variables
- TypeScript errors
- Dependency issues

Fix locally first:

```bash
npm run build
# Fix errors
git commit -am "Fix build errors"
git push
```

### Runtime Errors

1. Check Vercel function logs
2. Common issues:
   - Supabase connection errors → Check API keys
   - Encryption errors → Verify ENCRYPTION_KEY
   - Database errors → Check migrations

### Slow Performance

1. Enable Vercel Analytics
2. Check Supabase query performance
3. Add database indexes if needed
4. Consider upgrading Vercel tier

## Security Checklist

Before going live:

- [ ] All environment variables set correctly
- [ ] ENCRYPTION_KEY is strong (32+ characters)
- [ ] Supabase RLS policies enabled
- [ ] No sensitive data in git history
- [ ] CORS configured in Supabase
- [ ] Custom domain uses HTTPS
- [ ] Regular database backups enabled

## Support

For Vercel-specific issues:
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Support](https://vercel.com/support)

For Supabase issues:
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)

---

**Your app is now live! 🚀**

Visit: `https://your-project.vercel.app`
