# Dr. Sayo Okunloye — Researcher Portfolio & Supabase Dashboard

A modern academic and industry researcher portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Supabase**.

## Features

- **Public Portfolio (`/`)**: Editorial profile, filterable Research Projects with interactive Study Brief modals, Publications with one-click APA citation copy, public Articles with individual reading pages, Research Designs, Biography & printable CV, and a live Contact form.
- **Researcher Dashboard (`/dashboard`)**: Protected by **Supabase Auth**. Sign in to manage projects, publications, research designs, articles, and messages:
  - **Overview**: Live counts, domain/venue breakdowns, quick-add actions, and recent inquiries.
  - **Research Projects Manager**: Create, edit, and delete projects stored in Supabase.
  - **Publications Manager**: Create, edit, and delete peer-reviewed citations stored in Supabase.
  - **Research Designs Manager**: Create, edit, and delete methodology modules stored in Supabase.
  - **Articles Editor**: Save private drafts or publish articles and research notes to the public Articles section.
  - **Messages Inbox**: View messages submitted from the public Contact form, mark read/unread, reply via email, or delete.

## Connecting Your Supabase Backend

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Create `.env` from `.env.example`**:
   ```bash
   cp .env.example .env
   ```
   Fill in your Supabase **Project URL** and **Anon Key** from **Project Settings → API**:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

3. **Create the tables, RLS policies, and seed data**:
   - Open your Supabase Dashboard → **SQL Editor**.
   - Paste and run the entire contents of `supabase/schema.sql`.
   - This creates `research_projects`, `publications`, `research_designs`, `articles`, and `contact_messages`, sets Row Level Security policies, and seeds the initial portfolio items.

4. **Create your Dashboard login account**:
   - In Supabase Dashboard → **Authentication → Users**, click **Add user → Create new user** with your email and password.
   - Sign in at `http://localhost:5173/dashboard`.

## Local Development & Production Build

```bash
npm run dev      # Start Vite dev server
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build
```
