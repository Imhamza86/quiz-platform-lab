-- Assessment Workspace Lab: initial tenant-safe relational foundation.
-- This migration intentionally creates the data/security foundation only.
-- Learner lifecycle writes are restricted to trusted server operations added in later migrations.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;
grant usage on schema public to authenticated;
revoke create on schema public from public, anon, authenticated;

alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on functions from public, anon;

-- ---------------------------------------------------------------------------
-- Core identity and tenant model
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (id, created_by)
);

create table public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'teacher', 'learner')),
  status text not null default 'active'
    check (status in ('active', 'invited', 'suspended', 'revoked')),
  invited_by uuid references auth.users(id) on delete set null,
  joined_at timestamptz,
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id),
  unique (id, workspace_id, user_id)
);

create unique index workspace_one_active_owner_idx
  on public.workspace_members(workspace_id)
  where role = 'owner' and status = 'active';

create index workspace_members_user_status_idx
  on public.workspace_members(user_id, status, workspace_id);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  description text,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (id, workspace_id)
);

create index classes_workspace_created_idx
  on public.classes(workspace_id, created_at desc);

create table public.class_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  class_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'active'
    check (status in ('active', 'invited', 'removed')),
  added_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (class_id, user_id),
  foreign key (class_id, workspace_id)
    references public.classes(id, workspace_id) on delete cascade,
  foreign key (workspace_id, user_id)
    references public.workspace_members(workspace_id, user_id) on delete cascade
);

create index class_members_user_status_idx
  on public.class_members(user_id, status, class_id);

-- ---------------------------------------------------------------------------
-- Teacher-authored questions and assessment drafts
-- ---------------------------------------------------------------------------

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete restrict,
  question_type text not null check (question_type in ('mcq', 'short_answer')),
  prompt text not null check (char_length(btrim(prompt)) between 1 and 12000),
  explanation text,
  difficulty text check (difficulty in ('easy', 'medium', 'hard')),
  tags text[] not null default '{}',
  version integer not null default 1 check (version > 0),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, workspace_id)
);

create index questions_workspace_type_idx
  on public.questions(workspace_id, question_type, created_at desc);
create index questions_tags_idx on public.questions using gin(tags);

create table public.question_options (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  question_id uuid not null,
  label text not null check (char_length(btrim(label)) between 1 and 2000),
  position integer not null check (position >= 0),
  is_correct boolean not null default false,
  created_at timestamptz not null default now(),
  unique (question_id, position),
  foreign key (question_id, workspace_id)
    references public.questions(id, workspace_id) on delete cascade
);

create index question_options_question_idx
  on public.question_options(question_id, position);

create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  class_id uuid,
  created_by uuid not null references auth.users(id) on delete restrict,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  description text,
  instructions text,
  status text not null default 'draft'
    check (status in ('draft', 'scheduled', 'open', 'closed', 'reviewing', 'results_released', 'archived', 'cancelled')),
  duration_minutes integer not null default 30 check (duration_minutes between 1 and 1440),
  attempt_limit integer not null default 1 check (attempt_limit between 1 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (id, workspace_id),
  foreign key (class_id, workspace_id)
    references public.classes(id, workspace_id) on delete restrict
);

create index assessments_workspace_status_idx
  on public.assessments(workspace_id, status, created_at desc);
create index assessments_class_idx
  on public.assessments(class_id, created_at desc);

-- Published versions are immutable snapshots. Correct answers are stored separately
-- in the private schema and are never part of learner-facing item rows.
create table public.assessment_versions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  assessment_id uuid not null,
  version_number integer not null check (version_number > 0),
  title text not null,
  instructions text,
  duration_minutes integer not null check (duration_minutes between 1 and 1440),
  attempt_limit integer not null check (attempt_limit between 1 and 10),
  published_by uuid not null references auth.users(id) on delete restrict,
  published_at timestamptz not null default now(),
  unique (assessment_id, version_number),
  unique (id, workspace_id),
  foreign key (assessment_id, workspace_id)
    references public.assessments(id, workspace_id) on delete restrict
);

create table public.assessment_items (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  assessment_version_id uuid not null,
  source_question_id uuid,
  position integer not null check (position >= 0),
  question_type text not null check (question_type in ('mcq', 'short_answer')),
  prompt text not null check (char_length(btrim(prompt)) between 1 and 12000),
  marks numeric(8,2) not null check (marks > 0 and marks <= 10000),
  is_required boolean not null default true,
  created_at timestamptz not null default now(),
  unique (assessment_version_id, position),
  unique (id, workspace_id),
  foreign key (assessment_version_id, workspace_id)
    references public.assessment_versions(id, workspace_id) on delete restrict,
  foreign key (source_question_id, workspace_id)
    references public.questions(id, workspace_id) on delete restrict
);

create table public.assessment_item_options (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  assessment_item_id uuid not null,
  label text not null check (char_length(btrim(label)) between 1 and 2000),
  position integer not null check (position >= 0),
  unique (assessment_item_id, position),
  foreign key (assessment_item_id, workspace_id)
    references public.assessment_items(id, workspace_id) on delete restrict
);

create schema if not exists private;
create table private.assessment_answer_keys (
  assessment_item_id uuid primary key,
  workspace_id uuid not null,
  answer_key jsonb not null,
  rubric jsonb not null default '{}'::jsonb,
  marking_notes text,
  created_at timestamptz not null default now(),
  foreign key (assessment_item_id, workspace_id)
    references public.assessment_items(id, workspace_id) on delete restrict,
  check (jsonb_typeof(answer_key) in ('object', 'array', 'string', 'number', 'boolean')),
  check (jsonb_typeof(rubric) = 'object')
);

-- ---------------------------------------------------------------------------
-- Delivery, attempts, responses and controlled results
-- ---------------------------------------------------------------------------

create table public.assessment_sessions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  assessment_id uuid not null,
  assessment_version_id uuid not null,
  class_id uuid,
  opens_at timestamptz not null,
  closes_at timestamptz not null,
  status text not null default 'scheduled'
    check (status in ('scheduled', 'open', 'closed', 'cancelled')),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (id, workspace_id),
  check (closes_at > opens_at),
  foreign key (assessment_id, workspace_id)
    references public.assessments(id, workspace_id) on delete restrict,
  foreign key (assessment_version_id, workspace_id)
    references public.assessment_versions(id, workspace_id) on delete restrict,
  foreign key (class_id, workspace_id)
    references public.classes(id, workspace_id) on delete restrict
);

create index assessment_sessions_window_idx
  on public.assessment_sessions(workspace_id, status, opens_at, closes_at);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  session_id uuid not null,
  assessment_id uuid not null,
  assessment_version_id uuid not null,
  class_id uuid,
  learner_id uuid not null references auth.users(id) on delete restrict,
  attempt_number integer not null default 1 check (attempt_number > 0),
  status text not null default 'in_progress'
    check (status in ('in_progress', 'submitted', 'expired', 'graded', 'released')),
  started_at timestamptz not null default now(),
  deadline_at timestamptz not null,
  submitted_at timestamptz,
  receipt_code text not null unique,
  created_at timestamptz not null default now(),
  unique (session_id, learner_id, attempt_number),
  unique (id, workspace_id),
  check (deadline_at > started_at),
  check ((status in ('submitted', 'graded', 'released') and submitted_at is not null)
      or status in ('in_progress', 'expired')),
  foreign key (session_id, workspace_id)
    references public.assessment_sessions(id, workspace_id) on delete restrict,
  foreign key (assessment_id, workspace_id)
    references public.assessments(id, workspace_id) on delete restrict,
  foreign key (assessment_version_id, workspace_id)
    references public.assessment_versions(id, workspace_id) on delete restrict,
  foreign key (class_id, workspace_id)
    references public.classes(id, workspace_id) on delete restrict
);

create index attempts_learner_status_idx
  on public.attempts(learner_id, status, started_at desc);
create index attempts_session_idx
  on public.attempts(session_id, status, started_at);

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  attempt_id uuid not null,
  assessment_item_id uuid not null,
  response jsonb not null default '{}'::jsonb,
  revision integer not null default 1 check (revision > 0),
  saved_at timestamptz not null default now(),
  submitted_at timestamptz,
  unique (attempt_id, assessment_item_id),
  unique (id, workspace_id),
  check (jsonb_typeof(response) in ('object', 'array', 'string', 'number', 'boolean', 'null')),
  foreign key (attempt_id, workspace_id)
    references public.attempts(id, workspace_id) on delete cascade,
  foreign key (assessment_item_id, workspace_id)
    references public.assessment_items(id, workspace_id) on delete restrict
);

create index answers_attempt_idx on public.answers(attempt_id, saved_at);

create table public.grades (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  attempt_id uuid not null,
  answer_id uuid not null,
  assessment_item_id uuid not null,
  grader_id uuid not null references auth.users(id) on delete restrict,
  score numeric(8,2) not null check (score >= 0),
  max_score numeric(8,2) not null check (max_score > 0),
  feedback text,
  revision integer not null default 1 check (revision > 0),
  created_at timestamptz not null default now(),
  check (score <= max_score),
  unique (answer_id, revision),
  foreign key (attempt_id, workspace_id)
    references public.attempts(id, workspace_id) on delete cascade,
  foreign key (answer_id, workspace_id)
    references public.answers(id, workspace_id) on delete cascade,
  foreign key (assessment_item_id, workspace_id)
    references public.assessment_items(id, workspace_id) on delete restrict
);

create index grades_attempt_idx on public.grades(attempt_id, created_at desc);

create table public.result_releases (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  attempt_id uuid not null unique,
  released_by uuid not null references auth.users(id) on delete restrict,
  released_at timestamptz not null default now(),
  foreign key (attempt_id, workspace_id)
    references public.attempts(id, workspace_id) on delete cascade
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  event_type text not null check (char_length(btrim(event_type)) between 1 and 100),
  entity_type text not null check (char_length(btrim(entity_type)) between 1 and 80),
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  check (jsonb_typeof(metadata) = 'object')
);

create index audit_events_workspace_created_idx
  on public.audit_events(workspace_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Narrow authorization helpers. These are not exposed through the Data API.
-- Each helper derives the caller from auth.uid(); no caller-supplied user ID.
-- ---------------------------------------------------------------------------

create or replace function private.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles text[] default null
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace_id
      and wm.user_id = (select auth.uid())
      and wm.status = 'active'
      and (allowed_roles is null or wm.role = any(allowed_roles))
  );
$$;

create or replace function private.can_access_class(target_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.classes c
    where c.id = target_class_id
      and (
        private.has_workspace_role(c.workspace_id, array['owner', 'admin', 'teacher'])
        or exists (
          select 1
          from public.class_members cm
          where cm.class_id = c.id
            and cm.user_id = (select auth.uid())
            and cm.status = 'active'
        )
      )
  );
$$;

create or replace function private.can_read_class_member(
  target_class_id uuid,
  target_user_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $body$
  select
    target_user_id = (select auth.uid())
    or exists (
      select 1
      from public.classes c
      where c.id = target_class_id
        and private.has_workspace_role(c.workspace_id, array['owner', 'admin', 'teacher'])
    );
$body$;
create or replace function private.can_manage_question(target_question_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.questions q
    where q.id = target_question_id
      and (
        private.has_workspace_role(q.workspace_id, array['owner', 'admin'])
        or (
          q.created_by = (select auth.uid())
          and private.has_workspace_role(q.workspace_id, array['teacher'])
        )
      )
  );
$$;

create or replace function private.can_manage_assessment(target_assessment_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.assessments a
    where a.id = target_assessment_id
      and (
        private.has_workspace_role(a.workspace_id, array['owner', 'admin'])
        or (
          a.created_by = (select auth.uid())
          and private.has_workspace_role(a.workspace_id, array['teacher'])
        )
      )
  );
$$;

create or replace function private.can_review_attempt(target_attempt_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.attempts a
    where a.id = target_attempt_id
      and private.has_workspace_role(a.workspace_id, array['owner', 'admin', 'teacher'])
  );
$$;

create or replace function private.can_read_attempt(target_attempt_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.attempts a
    where a.id = target_attempt_id
      and (
        a.learner_id = (select auth.uid())
        or private.has_workspace_role(a.workspace_id, array['owner', 'admin', 'teacher'])
      )
  );
$$;

create or replace function private.can_read_released_result(target_attempt_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.attempts a
    join public.result_releases rr
      on rr.attempt_id = a.id
     and rr.workspace_id = a.workspace_id
    where a.id = target_attempt_id
      and a.learner_id = (select auth.uid())
  );
$$;

create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'full_name'), '')
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function public.create_workspace(workspace_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
  new_workspace_id uuid;
  normalized_name text := btrim(coalesce(workspace_name, ''));
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  if char_length(normalized_name) < 2 or char_length(normalized_name) > 80 then
    raise exception 'Workspace name must be between 2 and 80 characters'
      using errcode = '22023';
  end if;

  insert into public.workspaces (name, created_by)
  values (normalized_name, actor_id)
  returning id into new_workspace_id;

  insert into public.workspace_members (
    workspace_id, user_id, role, status, joined_at
  )
  values (new_workspace_id, actor_id, 'owner', 'active', now());

  insert into public.audit_events (
    workspace_id, actor_id, event_type, entity_type, entity_id, metadata
  )
  values (
    new_workspace_id, actor_id, 'workspace.created', 'workspace',
    new_workspace_id, jsonb_build_object('name', normalized_name)
  );

  return new_workspace_id;
end;
$$;

revoke all on function public.create_workspace(text) from public, anon;
grant execute on function public.create_workspace(text) to authenticated;

revoke all on all functions in schema private from public, anon;
grant execute on function private.has_workspace_role(uuid, text[]) to authenticated;
grant execute on function private.can_access_class(uuid) to authenticated;
grant execute on function private.can_read_class_member(uuid, uuid) to authenticated;
grant execute on function private.can_manage_question(uuid) to authenticated;
grant execute on function private.can_manage_assessment(uuid) to authenticated;
grant execute on function private.can_review_attempt(uuid) to authenticated;
grant execute on function private.can_read_attempt(uuid) to authenticated;
grant execute on function private.can_read_released_result(uuid) to authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_auth_user();

create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function private.touch_updated_at();
create trigger workspaces_touch_updated_at
  before update on public.workspaces
  for each row execute function private.touch_updated_at();
create trigger classes_touch_updated_at
  before update on public.classes
  for each row execute function private.touch_updated_at();
create trigger questions_touch_updated_at
  before update on public.questions
  for each row execute function private.touch_updated_at();
create trigger assessments_touch_updated_at
  before update on public.assessments
  for each row execute function private.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.assessments enable row level security;
alter table public.assessment_versions enable row level security;
alter table public.assessment_items enable row level security;
alter table public.assessment_item_options enable row level security;
alter table private.assessment_answer_keys enable row level security;
alter table public.assessment_sessions enable row level security;
alter table public.attempts enable row level security;
alter table public.answers enable row level security;
alter table public.grades enable row level security;
alter table public.result_releases enable row level security;
alter table public.audit_events enable row level security;

create policy profiles_select_self
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy profiles_update_self
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy workspaces_select_member
  on public.workspaces for select to authenticated
  using (private.has_workspace_role(id));
create policy workspaces_update_admin
  on public.workspaces for update to authenticated
  using (private.has_workspace_role(id, array['owner', 'admin']))
  with check (private.has_workspace_role(id, array['owner', 'admin']));

create policy workspace_members_select_self_or_admin
  on public.workspace_members for select to authenticated
  using (
    user_id = (select auth.uid())
    or private.has_workspace_role(workspace_id, array['owner', 'admin'])
  );

create policy classes_select_authorized
  on public.classes for select to authenticated
  using (private.can_access_class(id));
create policy classes_insert_teacher
  on public.classes for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher'])
  );
create policy classes_update_teacher
  on public.classes for update to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']))
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));
create policy classes_delete_admin
  on public.classes for delete to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']));

create policy class_members_select_authorized
  on public.class_members for select to authenticated
  using (private.can_read_class_member(class_id, user_id));

create policy questions_select_teacher
  on public.questions for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));
create policy questions_insert_teacher
  on public.questions for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher'])
  );
create policy questions_update_owner
  on public.questions for update to authenticated
  using (private.can_manage_question(id))
  with check (private.can_manage_question(id));
create policy questions_delete_owner
  on public.questions for delete to authenticated
  using (private.can_manage_question(id));

create policy question_options_select_teacher
  on public.question_options for select to authenticated
  using (private.can_manage_question(question_id));
create policy question_options_insert_teacher
  on public.question_options for insert to authenticated
  with check (private.can_manage_question(question_id));
create policy question_options_update_teacher
  on public.question_options for update to authenticated
  using (private.can_manage_question(question_id))
  with check (private.can_manage_question(question_id));
create policy question_options_delete_teacher
  on public.question_options for delete to authenticated
  using (private.can_manage_question(question_id));

create policy assessments_select_teacher
  on public.assessments for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));
create policy assessments_insert_teacher
  on public.assessments for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher'])
  );
create policy assessments_update_draft
  on public.assessments for update to authenticated
  using (status = 'draft' and private.can_manage_assessment(id))
  with check (status = 'draft' and private.can_manage_assessment(id));
create policy assessments_delete_draft
  on public.assessments for delete to authenticated
  using (status = 'draft' and private.can_manage_assessment(id));

create policy assessment_versions_select_teacher
  on public.assessment_versions for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));
create policy assessment_items_select_teacher
  on public.assessment_items for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));
create policy assessment_item_options_select_teacher
  on public.assessment_item_options for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));

create policy assessment_sessions_select_teacher
  on public.assessment_sessions for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));

create policy attempts_select_owner_or_teacher
  on public.attempts for select to authenticated
  using (private.can_read_attempt(id));
create policy answers_select_owner_or_teacher
  on public.answers for select to authenticated
  using (private.can_read_attempt(attempt_id));
create policy grades_select_teacher_or_released_learner
  on public.grades for select to authenticated
  using (
    private.can_review_attempt(attempt_id)
    or private.can_read_released_result(attempt_id)
  );
create policy result_releases_select_teacher_or_owner
  on public.result_releases for select to authenticated
  using (
    private.can_review_attempt(attempt_id)
    or private.can_read_released_result(attempt_id)
  );
create policy audit_events_select_workspace_staff
  on public.audit_events for select to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin', 'teacher']));

-- ---------------------------------------------------------------------------
-- Explicit grants. RLS remains the row-level authorization boundary.
-- No direct client writes are granted for published versions, answer keys,
-- sessions, attempts, answers, grades, result releases or audit events.
-- ---------------------------------------------------------------------------

revoke all on all tables in schema public from anon, authenticated;
revoke all on all tables in schema private from anon, authenticated;

grant select on
  public.profiles,
  public.workspaces,
  public.workspace_members,
  public.classes,
  public.class_members,
  public.questions,
  public.question_options,
  public.assessments,
  public.assessment_versions,
  public.assessment_items,
  public.assessment_item_options,
  public.assessment_sessions,
  public.attempts,
  public.answers,
  public.grades,
  public.result_releases,
  public.audit_events
to authenticated;

grant update (display_name, avatar_path) on public.profiles to authenticated;
grant update (name) on public.workspaces to authenticated;

grant insert (workspace_id, name, description, created_by)
  on public.classes to authenticated;
grant update (name, description, archived_at)
  on public.classes to authenticated;
grant delete on public.classes to authenticated;

grant insert (workspace_id, created_by, question_type, prompt, explanation, difficulty, tags)
  on public.questions to authenticated;
grant update (question_type, prompt, explanation, difficulty, tags, archived_at)
  on public.questions to authenticated;
grant delete on public.questions to authenticated;

grant insert (workspace_id, question_id, label, position, is_correct)
  on public.question_options to authenticated;
grant update (label, position, is_correct)
  on public.question_options to authenticated;
grant delete on public.question_options to authenticated;

grant insert (workspace_id, class_id, created_by, title, description, instructions, duration_minutes, attempt_limit)
  on public.assessments to authenticated;
grant update (class_id, title, description, instructions, duration_minutes, attempt_limit)
  on public.assessments to authenticated;
grant delete on public.assessments to authenticated;

-- Private answer keys have no client grants and no learner-facing policy.
revoke all on table private.assessment_answer_keys from public, anon, authenticated;

comment on table public.workspace_members is
  'Trusted workspace roles. Never derive authorization from user-editable auth metadata.';
comment on table public.assessment_versions is
  'Immutable published assessment snapshots; corrections require a new version.';
comment on table private.assessment_answer_keys is
  'Private answer keys and rubrics. Not exposed through the Data API and never readable by learners.';
comment on table public.attempts is
  'Server-authoritative learner attempts. Lifecycle writes are reserved for trusted server operations.';
comment on table public.audit_events is
  'Append-only application audit trail. Do not store learner answer text, tokens or secrets here.';
