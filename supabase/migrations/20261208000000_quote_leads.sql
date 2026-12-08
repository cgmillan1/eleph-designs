-- Eleph Designs: website quote requests.
-- The public site never reads or writes this table directly: it calls submit_lead(),
-- which checks limits per phone and per internet address before saving.

create table if not exists public.leads (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 1 and 80),
  phone        text not null check (phone ~ '^[0-9]{10,15}$'),
  city         text check (char_length(city) <= 80),
  types        text[] not null default '{}',
  when_txt     text check (char_length(when_txt) <= 40),
  description  text check (char_length(description) <= 2000),
  lang         text not null default 'en' check (lang in ('en','es')),
  sms_ok       boolean not null default false,
  sms_ok_at    timestamptz,               -- when they agreed to texts (null if they did not)
  photos_expected int not null default 0 check (photos_expected between 0 and 8),
  ip           inet,
  status       text not null default 'new' check (status in ('new','contacted','quoted','won','lost'))
);
create index if not exists leads_phone_time on public.leads (phone, created_at desc);
create index if not exists leads_ip_time on public.leads (ip, created_at desc);
create index if not exists leads_created on public.leads (created_at desc);

alter table public.leads enable row level security;
-- No policies for anon: visitors cannot list, read or edit leads.
-- Oscar (owner role set in app_metadata by the server, never from the browser) can read and update.
create policy "owner reads leads" on public.leads for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
create policy "owner updates leads" on public.leads for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');

create or replace function public.submit_lead(
  p_name text, p_phone text, p_city text, p_types text[], p_when text,
  p_desc text, p_sms_ok boolean, p_lang text, p_photos int)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_phone text := regexp_replace(coalesce(p_phone,''), '\D', '', 'g');
  v_ip inet;
  v_id uuid;
begin
  begin
    v_ip := split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ''), ',', 1)::inet;
  exception when others then v_ip := null;
  end;

  if char_length(trim(coalesce(p_name,''))) = 0 or char_length(v_phone) < 10 then
    raise exception 'name and phone required' using errcode = '22023';
  end if;
  -- Limits per person, not one limit for the whole site.
  if (select count(*) from leads where phone = v_phone and created_at > now() - interval '24 hours') >= 3 then
    raise exception 'too many requests for this phone' using errcode = 'P0001';
  end if;
  if v_ip is not null and (select count(*) from leads where ip = v_ip and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too many requests from this address' using errcode = 'P0001';
  end if;

  insert into leads (name, phone, city, types, when_txt, description, lang, sms_ok, sms_ok_at, photos_expected, ip)
  values (left(trim(p_name),80), v_phone, left(nullif(trim(p_city),''),80),
          (select coalesce(array_agg(t), '{}') from unnest(coalesce(p_types,'{}')) t
             where t in ('wall','built','fire','lime','paper','unsure')),
          left(p_when,40), left(nullif(trim(p_desc),''),2000),
          case when p_lang = 'es' then 'es' else 'en' end,
          coalesce(p_sms_ok,false), case when p_sms_ok then now() end,
          greatest(0, least(coalesce(p_photos,0), 8)), v_ip)
  returning id into v_id;
  return v_id;
end $$;

revoke all on function public.submit_lead(text,text,text,text[],text,text,boolean,text,int) from public;
grant execute on function public.submit_lead(text,text,text,text[],text,text,boolean,text,int) to anon, authenticated;

-- Photos: private bucket, images only, 15 MB each.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lead-photos', 'lead-photos', false, 15728640, array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do nothing;

-- A visitor can upload only into the folder of a lead created in the last 15 minutes,
-- only up to the number of photos that lead said it would send (max 8).
-- Checked in a server-side helper, because visitors cannot read leads or other uploads themselves.
create or replace function public.lead_photo_slot_ok(p_folder text)
returns boolean
language sql
security definer
set search_path = public, storage, pg_temp
as $$
  select exists (
    select 1 from public.leads l
    where l.id::text = p_folder
      and l.created_at > now() - interval '15 minutes'
      and (select count(*) from storage.objects o
           where o.bucket_id = 'lead-photos' and (storage.foldername(o.name))[1] = p_folder) < l.photos_expected
  )
$$;
revoke all on function public.lead_photo_slot_ok(text) from public;
grant execute on function public.lead_photo_slot_ok(text) to anon;

create policy "visitor uploads lead photos" on storage.objects for insert to anon
with check (bucket_id = 'lead-photos' and public.lead_photo_slot_ok((storage.foldername(name))[1]));
create policy "owner reads lead photos" on storage.objects for select to authenticated
using (bucket_id = 'lead-photos' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');

-- Cleanup (privacy page promises): leads that did not become a project go after 12 months.
-- Photo files must be removed through the Storage API (a scheduled Edge Function), not by deleting rows here.
-- create extension if not exists pg_cron;
-- select cron.schedule('eleph-lead-cleanup', '17 3 * * *',
--   $$delete from public.leads where status <> 'won' and created_at < now() - interval '12 months'$$);
