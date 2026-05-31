# DigiBouquet Centralized Database Layer

This directory holds the PostgreSQL schemas and configuration parameters used by both the **Storefront (`frontend/`)** and **Florist Console (`admin/`)** Next.js applications.

---

## 🗄️ Shared Database Schema (`schema.sql`)

The `schema.sql` file in this directory contains all SQL queries necessary to seed your database on **Supabase**. It configures:
1. **Tables**:
   * `users`: Stores administrator details and credentials.
   * `flowers`: Custom catalog entries (e.g. Roses, Lilies) including emojis, symbolism, and pricing.
   * `bouquets`: Records of custom digital flower bouquets created by visitors (likes count, views count, card styles, and flower quantity mapping JSONs).
   * `likes`: Dynamic table linking likes to guest session IDs to ensure unique heart bumps.
2. **Row-Level Security (RLS)**: Policies that securely enable public writes/reads on bouquets while locking moderation writes to authenticated administrators.

---

## 🚀 How to Set Up Database Synchronization

To let both the Frontend and the Admin apps synchronize with the same database in real time:

1. **Deploy Tables**: Create a new project in your **Supabase Dashboard**, navigate to the **SQL Editor**, paste the entire contents of `backend/schema.sql`, and click **Run**.
2. **Get API Keys**: Go to your Supabase Project Settings ➔ **API**, and copy the **Project URL** and **Anon Key**.
3. **Frontend Connection**: Create a `.env.local` inside `frontend/` and add:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-url.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
4. **Admin Connection**: Create a matching `.env.local` inside `admin/` and add the **exact same** keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-url.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

*Note: If no `.env.local` variables are configured, both applications fallback gracefully to safe, independent client-side localStorage engines (`mockDb.ts`) so they are 100% playable instantly.*
