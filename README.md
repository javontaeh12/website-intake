# Website Intake Form

A mobile-friendly website design intake form where clients submit their requirements (name, domain, contact info, logo, files). Includes an admin portal to view submissions and download files.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Supabase** (Auth, PostgreSQL, Storage)
- **Tailwind CSS v4**
- **Nodemailer** (Gmail SMTP for admin notifications)
- **Deployment**: Vercel

## Setup

### 1. Clone & Install

```bash
cd website-intake
npm install
```

### 2. Supabase Project

Create a new project at [supabase.com](https://supabase.com).

### 3. Database Schema

Run this SQL in the Supabase SQL Editor:

```sql
-- Submissions table
create table submissions (
  id uuid primary key default gen_random_uuid(),
  website_name text not null,
  desired_domain text not null,
  contact_name text not null,
  contact_email text not null,
  contact_phone text,
  admin_email text not null,
  notes text,
  logo_path text,
  logo_filename text,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Submission files table
create table submission_files (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references submissions(id) on delete cascade,
  file_path text not null,
  file_name text not null,
  file_size bigint not null,
  file_type text not null,
  created_at timestamptz not null default now()
);

-- Index for faster lookups
create index idx_submission_files_submission_id on submission_files(submission_id);

-- RLS policies
alter table submissions enable row level security;
alter table submission_files enable row level security;

-- Anonymous users can INSERT (public form)
create policy "Anyone can insert submissions"
  on submissions for insert
  to anon
  with check (true);

create policy "Anyone can insert submission files"
  on submission_files for insert
  to anon
  with check (true);

-- Authenticated users can SELECT (admin portal)
create policy "Authenticated users can read submissions"
  on submissions for select
  to authenticated
  using (true);

create policy "Authenticated users can read submission files"
  on submission_files for select
  to authenticated
  using (true);

-- Authenticated users can UPDATE status
create policy "Authenticated users can update submissions"
  on submissions for update
  to authenticated
  using (true)
  with check (true);
```

### 4. Storage Buckets

In Supabase Dashboard > Storage, create two buckets:

**`logos` bucket:**
- Public: No
- File size limit: 10MB
- Allowed MIME types: `image/jpeg, image/png, image/gif, image/webp, image/svg+xml`

**`uploads` bucket:**
- Public: No
- File size limit: 25MB
- Allowed MIME types: `image/jpeg, image/png, image/gif, image/webp, image/svg+xml, application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, text/plain, text/csv`

Then run this SQL for storage RLS:

```sql
-- Allow anonymous uploads to logos bucket
create policy "Anyone can upload logos"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'logos');

-- Allow anonymous uploads to uploads bucket
create policy "Anyone can upload files"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'uploads');

-- Allow authenticated users to read from both buckets
create policy "Authenticated users can read logos"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'logos');

create policy "Authenticated users can read uploads"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'uploads');
```

### 5. Create Admin User

In Supabase Dashboard > Authentication > Users, click "Add user" and create an admin account with email/password.

### 6. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

- `NEXT_PUBLIC_SUPABASE_URL` - from Supabase project settings
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - from Supabase project settings
- `SMTP_HOST` - `smtp.gmail.com` for Gmail
- `SMTP_PORT` - `587`
- `SMTP_USER` - your Gmail address
- `SMTP_PASS` - Gmail App Password (not your regular password)
- `ADMIN_EMAIL` - email to receive notifications

### 7. Run

```bash
npm run dev
```

- Public form: http://localhost:3000
- Admin login: http://localhost:3000/login
- Admin portal: http://localhost:3000/admin

## Deploy to Vercel

```bash
npx vercel --prod --yes
```

Set all environment variables in Vercel project settings (Settings > Environment Variables) for the Production environment.

## Gmail App Password

1. Go to Google Account > Security
2. Enable 2-Step Verification if not already enabled
3. Go to App Passwords (search "App Passwords" in Google Account)
4. Generate a new app password for "Mail"
5. Use this password as `SMTP_PASS`
