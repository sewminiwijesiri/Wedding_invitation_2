-- Wedding RSVP table with Postgres & Supabase RLS best practices.
-- Run this once in Supabase -> SQL Editor -> New query.

create table if not exists public.rsvps (
  id bigint generated always as identity primary key,
  full_name text not null,
  attending text not null check (attending in ('yes', 'no')),
  liquor_count integer not null default 0 check (liquor_count >= 0 and liquor_count <= 10),
  message text not null default '',
  submitted_at text,
  created_at timestamptz not null default now()
);

alter table public.rsvps enable row level security;

-- Allow the Data API anon role (used by sb_publishable_... keys) to insert RSVPs only,
-- while keeping all guest responses unreadable/uneditable from public roles.
grant usage on schema public to anon;
grant insert on table public.rsvps to anon;

-- Grant server-side service_role (used by sb_secret_... keys) access to manage RSVPs.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.rsvps to service_role;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'rsvps'
      and policyname = 'rsvps_insert_anon'
  ) then
    create policy rsvps_insert_anon
      on public.rsvps
      for insert
      to anon
      with check (
        char_length(trim(full_name)) > 0
        and attending in ('yes', 'no')
        and liquor_count >= 0
        and liquor_count <= 10
      );
  end if;
end $$;
