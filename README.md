# DigiBouquet Premium &mdash; Handcrafted Virtual Floral Gifts

Welcome to **DigiBouquet**, a modern, minimalist luxury digital flower gifting platform. This workspace has been organized into a professional, isolated multi-folder architecture offering total separation of concerns:

```
digi/
├── admin/          # Secret Florist Console & Analytics Dashboard (Next.js 15)
├── backend/        # Centralized Database Schema Definitions (PostgreSQL & Supabase SQL)
└── frontend/       # Luxury Gifting Storefront & Stacking Bouquet Builder (Next.js 15)
```

---

## 📁 Repository Overview

### 1. 🔑 **`admin/`**
A secured administration environment running directly at its own root `/` page. Features a glassmorphic passcode lock screen (**`florist2026`**), metric summary widgets (total views, likes, stems), dynamic stem charts matching flower colors, and direct gallery record moderation controls.

### 2. 🌸 **`frontend/`**
The customer-facing digital floral marketplace. Features home hero guides, a 5-step interactive Golden-Spiral Stems Designer, AI OCCASION occasion writing advisor, animated unsealing card envelopes, keepsakes downloads, and interactive pastel petal shower overlays.

### 3. 🗄️ **`backend/`**
Contains the shared database schema layer (`schema.sql`). Both independent codebases connect to the exact same Postgres/Supabase cluster to synchronize creations, gallery likes, views, and dashboards in real time.

---

## 🚀 How to Run Locally

You can start both systems simultaneously using separate terminals inside their respective subfolders:

### 🌸 Run Gifting Storefront
```bash
cd frontend
npm run dev
```
➔ Opens in browser at 👉 **`http://localhost:3000`**

### 🔑 Run Admin Console
```bash
cd admin
npm run dev -- -p 3001
```
➔ Opens in browser at 👉 **`http://localhost:3001`** *(Access passcode: `florist2026`)*

---

## ⚡ Production Deployment

Because they are fully standalone Next.js applications, they are independently deployable on platforms like **Vercel** or **Netlify**:
1. Deploy `frontend/` as your customer-facing site (e.g. `digibouquet.com`).
2. Deploy `admin/` as your private console (e.g. `admin.digibouquet.com`).
3. Add the exact same Supabase connection strings inside both environments' variables to sync all data!

*Designed, Engineered, and Handcrafted by Vinuth Kumar.*
