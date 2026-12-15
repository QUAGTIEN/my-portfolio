-- =====================================================================
-- Portfolio AIoT — Supabase schema
-- Chạy toàn bộ file trong Supabase Dashboard → SQL Editor.
-- Chạy lại nhiều lần vẫn an toàn (idempotent) với phần lớn câu lệnh.
-- =====================================================================

-- ---------- Admin (schema private: KHÔNG lộ qua API) -----------------
create schema if not exists private;
grant usage on schema private to anon, authenticated;

-- Danh sách email được phép chỉnh sửa nội dung.
create table if not exists private.app_admin (
  email text primary key
);
alter table private.app_admin enable row level security;
-- Không có policy → không ai đọc/ghi được bảng này qua API (cố ý).

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from private.app_admin
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

-- ---------- updated_at helper ----------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- profile (1 dòng) -----------------------------------------
create table if not exists public.profile (
  id           smallint primary key default 1 check (id = 1),
  full_name    text not null default '',
  role         text not null default '',          -- vd: "AIoT Engineer"
  headline     text not null default '',          -- *chữ* = màu nhấn, ==chữ== = highlight
  intro        text not null default '',          -- đoạn ngắn cạnh tiêu đề hero
  bio          text not null default '',          -- markdown (About me)
  avatar_url   text,
  location     text,
  cv_url       text,
  open_to_work boolean not null default true,
  hero_stats   jsonb not null default '[]'::jsonb, -- [{ "value": "12+", "label": "thiết bị đã build" }]
  facts        jsonb not null default '[]'::jsonb, -- [{ "label": "Học vấn", "value": "Đại học XYZ" }]
  updated_at   timestamptz not null default now()
);
insert into public.profile (id) values (1) on conflict (id) do nothing;
alter table public.profile add column if not exists role  text  not null default '';
alter table public.profile add column if not exists intro text  not null default '';
alter table public.profile add column if not exists facts jsonb not null default '[]'::jsonb;

-- ---------- skills ---------------------------------------------------
create table if not exists public.skill_groups (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text not null default '',
  icon        text,                                -- tên icon lucide, vd: "cpu"
  sort_order  int  not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.skills (
  id         uuid primary key default gen_random_uuid(),
  group_id   uuid not null references public.skill_groups(id) on delete cascade,
  name       text not null,
  detail     text not null default '',   -- 1 câu: đã dùng kỹ năng này để làm gì
  sort_order int  not null default 0
);
alter table public.skills add column if not exists detail text not null default '';
create index if not exists skills_group_idx on public.skills(group_id, sort_order);

-- ---------- projects -------------------------------------------------
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title       text not null,
  summary     text not null default '',
  content     text not null default '',            -- markdown
  cover_url   text,
  gallery     text[] not null default '{}',        -- ảnh bổ sung hiển thị trong gallery chi tiết
  category    text not null default '',            -- vd: "Wearable · TinyML"
  status      text not null default 'done'
              check (status in ('building', 'testing', 'live', 'done')),
  tags        text[] not null default '{}',
  specs       jsonb not null default '[]'::jsonb,  -- [{ "label": "Phần cứng", "value": "ESP32-S3" }]
  metrics     jsonb not null default '[]'::jsonb,  -- [{ "value": "97%", "label": "recall" }]
  flow        text[] not null default '{}',        -- các bước của hệ thống, vẽ thành sơ đồ
  repo_url    text,
  demo_url    text,
  featured    boolean not null default false,
  published   boolean not null default false,
  sort_order  int not null default 0,
  started_at  date,
  ended_at    date,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
alter table public.projects add column if not exists flow text[] not null default '{}';
alter table public.projects add column if not exists gallery text[] not null default '{}';
create index if not exists projects_list_idx on public.projects(published, sort_order);

-- ---------- social links ---------------------------------------------
create table if not exists public.social_links (
  id         uuid primary key default gen_random_uuid(),
  platform   text not null,   -- github | linkedin | facebook | email | other
  label      text not null,
  url        text not null,
  sort_order int  not null default 0
);

-- ---------- triggers -------------------------------------------------
drop trigger if exists profile_updated on public.profile;
create trigger profile_updated before update on public.profile
  for each row execute function public.set_updated_at();

drop trigger if exists skill_groups_updated on public.skill_groups;
create trigger skill_groups_updated before update on public.skill_groups
  for each row execute function public.set_updated_at();

drop trigger if exists projects_updated on public.projects;
create trigger projects_updated before update on public.projects
  for each row execute function public.set_updated_at();

-- ---------- API grants -----------------------------------------------
-- Dự án Supabase mới không tự cấp quyền bảng cho API. RLS bên dưới vẫn quyết định từng dòng.
grant usage on schema public to anon, authenticated;
grant select on public.profile, public.skill_groups, public.skills, public.projects, public.social_links to anon, authenticated;
grant insert, update, delete on public.profile, public.skill_groups, public.skills, public.projects, public.social_links to authenticated;

-- ---------- Row Level Security ---------------------------------------
alter table public.profile      enable row level security;
alter table public.skill_groups enable row level security;
alter table public.skills       enable row level security;
alter table public.projects     enable row level security;
alter table public.social_links enable row level security;

-- Đọc công khai
drop policy if exists "public read" on public.profile;
create policy "public read" on public.profile for select using (true);

drop policy if exists "public read" on public.skill_groups;
create policy "public read" on public.skill_groups for select using (true);

drop policy if exists "public read" on public.skills;
create policy "public read" on public.skills for select using (true);

drop policy if exists "public read" on public.social_links;
create policy "public read" on public.social_links for select using (true);

drop policy if exists "public read published" on public.projects;
create policy "public read published" on public.projects
  for select using (published or (select private.is_admin()));

-- Chỉ admin được ghi (tách insert/update/delete để không trùng policy select)
do $$
declare t text;
begin
  foreach t in array array['profile','skill_groups','skills','projects','social_links'] loop
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('drop policy if exists "admin insert" on public.%I', t);
    execute format('drop policy if exists "admin update" on public.%I', t);
    execute format('drop policy if exists "admin delete" on public.%I', t);
    execute format('create policy "admin insert" on public.%I for insert to authenticated with check ((select private.is_admin()))', t);
    execute format('create policy "admin update" on public.%I for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))', t);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using ((select private.is_admin()))', t);
  end loop;
end $$;

-- ---------- Storage: bucket "media" ----------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Bucket public: ai cũng xem được file qua URL công khai, không cần policy select.
-- Chỉ admin được liệt kê (list) file trong bucket.
drop policy if exists "media public read" on storage.objects;
drop policy if exists "media admin list" on storage.objects;
create policy "media admin list" on storage.objects
  for select using (bucket_id = 'media' and (select private.is_admin()));

drop policy if exists "media admin write" on storage.objects;
create policy "media admin write" on storage.objects
  for insert with check (bucket_id = 'media' and (select private.is_admin()));

drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects
  for update using (bucket_id = 'media' and (select private.is_admin()));

drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects
  for delete using (bucket_id = 'media' and (select private.is_admin()));

-- ---------- Admin email ----------------------------------------------
-- ĐỔI email bên dưới thành email tài khoản admin của bạn rồi chạy.
insert into private.app_admin (email) values ('admin@example.com')
on conflict (email) do nothing;
