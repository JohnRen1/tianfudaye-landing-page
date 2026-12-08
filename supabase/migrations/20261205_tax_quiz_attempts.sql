-- 税务师刷题台（/tax-quiz）答题台账表
-- 执行方式：在 Supabase Dashboard -> SQL Editor 中直接执行，或通过 `supabase db push` 应用。
-- 安全边界：开启 RLS 且不授予 anon/authenticated 直接读写权限，
--           所有读写均通过 Next.js 服务端 Route Handlers 使用 SUPABASE_SERVICE_ROLE_KEY 完成。

create extension if not exists pgcrypto;

create table if not exists public.tax_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id text not null default '',
  username text not null,
  name text not null,
  phone text not null default '',
  mode text not null check (mode in ('practice', 'mock')),
  bank_scope text not null default 'all',
  subject text not null,
  scope text not null,
  total integer not null check (total > 0),
  correct integer not null check (correct >= 0),
  wrong integer not null check (wrong >= 0),
  unanswered integer not null check (unanswered >= 0),
  score integer not null check (score >= 0 and score <= 100),
  passed boolean not null default false,
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  by_type jsonb not null default '[]'::jsonb,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

comment on table public.tax_quiz_attempts is '税务师刷题台作答记录与后台台账（100分制，60分合格）';
comment on column public.tax_quiz_attempts.user_id is '数据中台用户 ID（来自 daily-quiz 名单 assignees）';
comment on column public.tax_quiz_attempts.username is '数据中台登录账号';
comment on column public.tax_quiz_attempts.name is '学员真实姓名';
comment on column public.tax_quiz_attempts.phone is '学员手机号（来自名单）';
comment on column public.tax_quiz_attempts.mode is '答题模式：practice 练习 / mock 模拟考';
comment on column public.tax_quiz_attempts.bank_scope is '题库范围标识：all 或单套题库名';
comment on column public.tax_quiz_attempts.score is '百分制得分（0-100）';
comment on column public.tax_quiz_attempts.passed is '是否合格（score >= 60）';
comment on column public.tax_quiz_attempts.by_type is '按题型统计正确率 JSON 数组';

create index if not exists idx_tax_quiz_attempts_submitted_at
  on public.tax_quiz_attempts (submitted_at desc);

create index if not exists idx_tax_quiz_attempts_username_submitted_at
  on public.tax_quiz_attempts (username, submitted_at desc);

create index if not exists idx_tax_quiz_attempts_mode_submitted_at
  on public.tax_quiz_attempts (mode, submitted_at desc);

alter table public.tax_quiz_attempts enable row level security;

-- 显式回收匿名与普通登录角色的直接访问权限，强制走服务端 API
revoke all on table public.tax_quiz_attempts from anon, authenticated;
