-- Run after sql/auth_records.sql in the Supabase SQL Editor.
-- Records remain readable without links; all relationship columns are optional.
create table if not exists public.document_links (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid not null default auth.uid()
        references auth.users(id) on delete cascade,
    from_id uuid not null references public.records(id) on delete cascade,
    to_id uuid not null references public.records(id) on delete cascade,
    link_type text not null check (link_type in (
        'pr_to_po', 'po_to_dv', 'po_to_stock', 'stock_to_slc', 'card_to_pr'
    )),
    created_at timestamptz not null default now(),
    unique (from_id, to_id, link_type),
    check (from_id <> to_id)
);

-- Keep relationship types current when upgrading an existing installation.
alter table public.document_links
    drop constraint if exists document_links_link_type_check;
alter table public.document_links
    add constraint document_links_link_type_check check (link_type in (
        'pr_to_po', 'po_to_dv', 'po_to_stock', 'stock_to_slc', 'card_to_pr',
        'dv_to_liquidation', 'support_to_flow'
    ));

create index if not exists document_links_from_idx on public.document_links(from_id);
create index if not exists document_links_to_idx on public.document_links(to_id);

alter table public.document_links enable row level security;
grant select, insert, delete on public.document_links to authenticated;

drop policy if exists "Users can read their own document links" on public.document_links;
create policy "Users can read their own document links"
    on public.document_links for select to authenticated
    using ((select auth.uid()) = owner_id);

drop policy if exists "Users can create their own document links" on public.document_links;
create policy "Users can create their own document links"
    on public.document_links for insert to authenticated
    with check (
        (select auth.uid()) = owner_id
        and exists (select 1 from public.records r where r.id = from_id and r.owner_id = (select auth.uid()))
        and exists (select 1 from public.records r where r.id = to_id and r.owner_id = (select auth.uid()))
    );

drop policy if exists "Users can delete their own document links" on public.document_links;
create policy "Users can delete their own document links"
    on public.document_links for delete to authenticated
    using ((select auth.uid()) = owner_id);
