-- Run once in the Supabase SQL Editor for the browser app's saved records.
-- Row Level Security ensures each signed-in user can access only their own rows.

create table if not exists public.records (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid not null default auth.uid()
        references auth.users(id) on delete cascade,
    form text not null,
    title text not null default '',
    data jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);

alter table public.records enable row level security;

grant select, insert, update, delete on public.records to authenticated;

create policy "Users can read their own records"
    on public.records for select to authenticated
    using ((select auth.uid()) = owner_id);

create policy "Users can create their own records"
    on public.records for insert to authenticated
    with check ((select auth.uid()) = owner_id);

create policy "Users can update their own records"
    on public.records for update to authenticated
    using ((select auth.uid()) = owner_id)
    with check ((select auth.uid()) = owner_id);

create policy "Users can delete their own records"
    on public.records for delete to authenticated
    using ((select auth.uid()) = owner_id);
