-- Harden workspace bootstrap and add covering indexes for all foreign keys.
-- This migration keeps all privileged logic in the non-exposed private schema.

-- A signed-in user can create only their own workspace and initial owner membership.
drop policy workspaces_select_member on public.workspaces;
create policy workspaces_select_member_or_creator
  on public.workspaces for select to authenticated
  using (
    private.has_workspace_role(id)
    or created_by = (select auth.uid())
  );

create policy workspaces_insert_creator
  on public.workspaces for insert to authenticated
  with check (created_by = (select auth.uid()));

create policy workspace_members_insert_initial_owner
  on public.workspace_members for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and role = 'owner'
    and status = 'active'
    and exists (
      select 1
      from public.workspaces w
      where w.id = workspace_id
        and w.created_by = (select auth.uid())
    )
  );

grant insert (name, created_by) on public.workspaces to authenticated;
grant insert (workspace_id, user_id, role, status, joined_at)
  on public.workspace_members to authenticated;

-- The RPC now runs as the caller. RLS and column grants enforce the two inserts;
-- no SECURITY DEFINER privilege is needed for workspace creation.
create or replace function public.create_workspace(workspace_name text)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $body$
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

  return new_workspace_id;
end;
$body$;

revoke all on function public.create_workspace(text) from public, anon;
grant execute on function public.create_workspace(text) to authenticated;

-- Audit is written by a private trigger, not by a client-callable privileged RPC.
create or replace function private.audit_workspace_created()
returns trigger
language plpgsql
security definer
set search_path = ''
as $body$
begin
  insert into public.audit_events (
    workspace_id, actor_id, event_type, entity_type, entity_id, metadata
  )
  values (
    new.id,
    new.created_by,
    'workspace.created',
    'workspace',
    new.id,
    jsonb_build_object('name', new.name)
  );
  return new;
end;
$body$;

revoke all on function private.audit_workspace_created() from public, anon, authenticated;

create trigger workspaces_audit_created
  after insert on public.workspaces
  for each row execute function private.audit_workspace_created();

-- Explicit deny policy documents that answer keys are never available to
-- authenticated Data API clients. The schema is also not in the exposed schema list.
create policy assessment_answer_keys_deny_authenticated
  on private.assessment_answer_keys
  for all to authenticated
  using (false)
  with check (false);

-- Foreign-key indexes: every referencing key gets a matching leading index.
create index if not exists assessment_answer_keys_item_ws_idx
  on private.assessment_answer_keys(assessment_item_id, workspace_id);
create index if not exists answers_item_ws_idx
  on public.answers(assessment_item_id, workspace_id);
create index if not exists answers_attempt_ws_idx
  on public.answers(attempt_id, workspace_id);
create index if not exists assessment_item_options_item_ws_idx
  on public.assessment_item_options(assessment_item_id, workspace_id);
create index if not exists assessment_items_version_ws_idx
  on public.assessment_items(assessment_version_id, workspace_id);
create index if not exists assessment_items_source_question_ws_idx
  on public.assessment_items(source_question_id, workspace_id);
create index if not exists assessment_sessions_assessment_ws_idx
  on public.assessment_sessions(assessment_id, workspace_id);
create index if not exists assessment_sessions_version_ws_idx
  on public.assessment_sessions(assessment_version_id, workspace_id);
create index if not exists assessment_sessions_class_ws_idx
  on public.assessment_sessions(class_id, workspace_id);
create index if not exists assessment_sessions_created_by_idx
  on public.assessment_sessions(created_by);
create index if not exists assessment_versions_assessment_ws_idx
  on public.assessment_versions(assessment_id, workspace_id);
create index if not exists assessment_versions_published_by_idx
  on public.assessment_versions(published_by);
create index if not exists assessments_class_ws_idx
  on public.assessments(class_id, workspace_id);
create index if not exists assessments_created_by_idx
  on public.assessments(created_by);
create index if not exists attempts_assessment_ws_idx
  on public.attempts(assessment_id, workspace_id);
create index if not exists attempts_version_ws_idx
  on public.attempts(assessment_version_id, workspace_id);
create index if not exists attempts_class_ws_idx
  on public.attempts(class_id, workspace_id);
create index if not exists attempts_session_ws_idx
  on public.attempts(session_id, workspace_id);
create index if not exists audit_events_actor_idx
  on public.audit_events(actor_id);
create index if not exists class_members_added_by_idx
  on public.class_members(added_by);
create index if not exists class_members_class_ws_idx
  on public.class_members(class_id, workspace_id);
create index if not exists class_members_workspace_user_idx
  on public.class_members(workspace_id, user_id);
create index if not exists classes_created_by_idx
  on public.classes(created_by);
create index if not exists grades_answer_ws_idx
  on public.grades(answer_id, workspace_id);
create index if not exists grades_item_ws_idx
  on public.grades(assessment_item_id, workspace_id);
create index if not exists grades_attempt_ws_idx
  on public.grades(attempt_id, workspace_id);
create index if not exists grades_grader_idx
  on public.grades(grader_id);
create index if not exists question_options_question_ws_idx
  on public.question_options(question_id, workspace_id);
create index if not exists questions_created_by_idx
  on public.questions(created_by);
create index if not exists result_releases_attempt_ws_idx
  on public.result_releases(attempt_id, workspace_id);
create index if not exists result_releases_released_by_idx
  on public.result_releases(released_by);
create index if not exists workspace_members_invited_by_idx
  on public.workspace_members(invited_by);
create index if not exists workspaces_created_by_idx
  on public.workspaces(created_by);
