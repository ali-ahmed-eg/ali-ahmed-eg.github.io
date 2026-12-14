-- استعادة كلمة السر على المنصة (بدون إيميل)
-- كل الحسابات مسجلة بإيميل صناعي <phone>@students.alowa.local مالوش بريد،
-- فمسار Supabase العادي (resetPasswordForEmail) مش شغال. هنا بنعمل مسار بديل:
-- الطالب يثبت هويته بكوده + رقمه + تاريخ ميلاده، ويحط باسورد جديد بنفسه.
-- وبيتسجل كل طلب، وعلي يقدر يشوفهم ويقفل أي حساب من صفحة الأدمن.
--
-- يتنفذ مرة واحدة من SQL Editor في Supabase. مفيش أي مفتاح إداري محتاج بعد كده.

create extension if not exists pgcrypto with schema extensions;

-- 1) سجل الطلبات (أوديت + حد أقصى للمحاولات)
create table if not exists public.password_resets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_code text,
  phone text,
  status text not null default 'done' check (status in ('done', 'blocked', 'failed')),
  reason text,
  requested_at timestamptz not null default now()
);
create index if not exists password_resets_user_idx on public.password_resets (user_id, requested_at desc);
alter table public.password_resets enable row level security;
revoke all on public.password_resets from anon, authenticated;

-- 2) قايمة الأدمن: كود علي. أي حساب تاني مش هيقدر يستخدم دوال الأدمن.
create table if not exists public.platform_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  note text,
  created_at timestamptz not null default now()
);
alter table public.platform_admins enable row level security;
revoke all on public.platform_admins from anon, authenticated;

insert into public.platform_admins (user_id, note)
select id, 'Ali - platform owner'
from public.students
where upper(student_code) = 'AH-1117'
on conflict (user_id) do nothing;

-- 3) مساعد: هل اللي بينادي أدمن؟
create or replace function public.is_platform_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.platform_admins a where a.user_id = auth.uid());
$$;
revoke all on function public.is_platform_admin() from public;
grant execute on function public.is_platform_admin() to authenticated;

-- 4) الطالب: يستعيد باسورده بنفسه
--    لازم يطابق: الكود + كل أرقام التليفون + تاريخ الميلاد.
create or replace function public.self_serve_password_reset(
  p_code text,
  p_phone text,
  p_birthdate date,
  p_new_password text
) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_row public.students%rowtype;
  v_tries int;
  v_digits text;
begin
  if p_new_password is null or length(p_new_password) < 8 then
    return jsonb_build_object('ok', false, 'error', 'short_password');
  end if;

  v_digits := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');

  select * into v_row
  from public.students s
  where upper(trim(coalesce(s.student_code, ''))) = upper(trim(coalesce(p_code, '')))
    and regexp_replace(coalesce(s.phone, ''), '\D', '', 'g') = v_digits
  limit 1;

  if v_row.id is null or v_row.birthdate is null or v_row.birthdate <> p_birthdate then
    if v_row.id is not null then
      insert into public.password_resets (user_id, student_code, phone, status, reason)
      values (v_row.id, v_row.student_code, v_row.phone, 'failed', 'bad_birthdate');
    end if;
    return jsonb_build_object('ok', false, 'error', 'no_match');
  end if;

  select count(*) into v_tries
  from public.password_resets r
  where r.user_id = v_row.id and r.requested_at > now() - interval '1 hour' and r.status = 'done';
  if v_tries >= 3 then
    return jsonb_build_object('ok', false, 'error', 'too_many');
  end if;

  update auth.users
     set encrypted_password = extensions.crypt(p_new_password, extensions.gen_salt('bf')),
         updated_at = now()
   where id = v_row.id;

  insert into public.password_resets (user_id, student_code, phone, status, reason)
  values (v_row.id, v_row.student_code, v_row.phone, 'done', 'self_serve');

  return jsonb_build_object('ok', true, 'code', v_row.student_code);
end $$;
revoke all on function public.self_serve_password_reset(text, text, date, text) from public;
grant execute on function public.self_serve_password_reset(text, text, date, text) to anon, authenticated;

-- 5) الأدمن: يشوف آخر الطلبات
create or replace function public.admin_list_resets(p_limit int default 50)
returns table (
  id uuid, student_code text, student_name text, phone text,
  status text, reason text, requested_at timestamptz
) language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return query
    select r.id, r.student_code, s.display_name, r.phone, r.status, r.reason, r.requested_at
    from public.password_resets r
    left join public.students s on s.id = r.user_id
    order by r.requested_at desc
    limit greatest(1, least(coalesce(p_limit, 50), 200));
end $$;
revoke all on function public.admin_list_resets(int) from public;
grant execute on function public.admin_list_resets(int) to authenticated;

-- 6) الأدمن: يحط باسورد مؤقت لطالب (لو الطالب مش قادر يثبت هويته)
create or replace function public.admin_set_password(p_code text, p_new_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare
  v_id uuid;
  v_code text;
begin
  if not public.is_platform_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if p_new_password is null or length(p_new_password) < 8 then
    return jsonb_build_object('ok', false, 'error', 'short_password');
  end if;
  select id, student_code into v_id, v_code
  from public.students where upper(student_code) = upper(trim(coalesce(p_code, ''))) limit 1;
  if v_id is null then
    return jsonb_build_object('ok', false, 'error', 'no_student');
  end if;
  update auth.users
     set encrypted_password = extensions.crypt(p_new_password, extensions.gen_salt('bf')),
         updated_at = now()
   where id = v_id;
  insert into public.password_resets (user_id, student_code, phone, status, reason)
  values (v_id, v_code, null, 'done', 'admin_set');
  return jsonb_build_object('ok', true, 'code', v_code);
end $$;
revoke all on function public.admin_set_password(text, text) from public;
grant execute on function public.admin_set_password(text, text) to authenticated;
