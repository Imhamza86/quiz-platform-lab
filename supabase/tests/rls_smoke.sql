-- Disposable transactional RLS smoke test for assessment-workspace.
-- Run only with a database-administrator connection in a non-production test project.
-- The final ROLLBACK is intentional: all synthetic Auth identities and rows must be discarded.

begin;

insert into auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('11111111-1111-4111-8111-111111111111', 'authenticated', 'authenticated', 'rls-owner-a@example.invalid', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Test Owner A"}', now(), now()),
  ('22222222-2222-4222-8222-222222222222', 'authenticated', 'authenticated', 'rls-owner-b@example.invalid', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Test Owner B"}', now(), now()),
  ('33333333-3333-4333-8333-333333333333', 'authenticated', 'authenticated', 'rls-learner-a@example.invalid', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Test Learner A"}', now(), now()),
  ('44444444-4444-4444-8444-444444444444', 'authenticated', 'authenticated', 'rls-learner-b@example.invalid', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Test Learner B"}', now(), now())
on conflict (id) do nothing;

insert into public.workspaces (id, name, created_by) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Test Workspace A', '11111111-1111-4111-8111-111111111111'),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'Test Workspace B', '22222222-2222-4222-8222-222222222222');

insert into public.workspace_members (workspace_id, user_id, role, status, joined_at) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'owner', 'active', now()),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', '22222222-2222-4222-8222-222222222222', 'owner', 'active', now()),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '33333333-3333-4333-8333-333333333333', 'learner', 'active', now()),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '44444444-4444-4444-8444-444444444444', 'learner', 'active', now());

insert into public.classes (id, workspace_id, name, created_by) values
  ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Test Class', '11111111-1111-4111-8111-111111111111');

insert into public.class_members (workspace_id, class_id, user_id, status, added_by) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'cccccccc-cccc-4ccc-8ccc-cccccccccccc', '33333333-3333-4333-8333-333333333333', 'active', '11111111-1111-4111-8111-111111111111'),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'cccccccc-cccc-4ccc-8ccc-cccccccccccc', '44444444-4444-4444-8444-444444444444', 'active', '11111111-1111-4111-8111-111111111111');

set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
select set_config('request.jwt.claims', '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}', true);

do $test$
declare
  created_workspace uuid;
  row_count integer;
  is_definer boolean;
begin
  select count(*) into row_count from public.workspaces;
  if row_count <> 1 then raise exception 'Owner A should see exactly one workspace before creation; saw %', row_count; end if;

  select count(*) into row_count from public.workspaces
    where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  if row_count <> 0 then raise exception 'Cross-workspace read was not blocked'; end if;

  select count(*) into row_count from public.class_members
    where class_id = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
  if row_count <> 2 then raise exception 'Workspace owner should see the full class roster; saw %', row_count; end if;

  created_workspace := public.create_workspace('Function Created Workspace');
  if not exists (
    select 1 from public.workspace_members
    where workspace_id = created_workspace
      and user_id = auth.uid()
      and role = 'owner'
      and status = 'active'
  ) then raise exception 'create_workspace did not create the initial owner membership'; end if;

  if not exists (
    select 1 from public.audit_events
    where workspace_id = created_workspace
      and event_type = 'workspace.created'
      and actor_id = auth.uid()
  ) then raise exception 'Workspace creation audit event was not recorded'; end if;

  select p.prosecdef into is_definer
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'create_workspace';
  if is_definer then raise exception 'Public workspace RPC must not be SECURITY DEFINER'; end if;

  begin
    insert into public.workspace_members (workspace_id, user_id, role, status)
    values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '22222222-2222-4222-8222-222222222222', 'owner', 'active');
    raise exception 'A user was able to assign another user an owner role directly';
  exception when insufficient_privilege then
    null;
  end;

  if has_table_privilege('authenticated', 'private.assessment_answer_keys', 'SELECT') then
    raise exception 'Authenticated clients must not have answer-key table privileges';
  end if;

  if has_table_privilege('authenticated', 'public.attempts', 'UPDATE') then
    raise exception 'Clients must not directly update attempt lifecycle';
  end if;
end;
$test$;

reset role;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
select set_config('request.jwt.claims', '{"sub":"33333333-3333-4333-8333-333333333333","role":"authenticated"}', true);
set local role authenticated;

do $test$
declare
  row_count integer;
begin
  select count(*) into row_count from public.workspaces;
  if row_count <> 1 then raise exception 'Learner should see only the workspace they belong to; saw %', row_count; end if;

  select count(*) into row_count from public.workspace_members;
  if row_count <> 1 then raise exception 'Learner should see only their own workspace membership; saw %', row_count; end if;

  select count(*) into row_count from public.class_members
    where class_id = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
  if row_count <> 1 then raise exception 'Learner can see another learner in the class roster; saw % rows', row_count; end if;

  select count(*) into row_count from public.questions;
  if row_count <> 0 then raise exception 'Learner must not read teacher question bank'; end if;

  select count(*) into row_count from public.assessments;
  if row_count <> 0 then raise exception 'Learner must not read teacher assessment drafts'; end if;
end;
$test$;

rollback;
select 'RLS integration assertions passed; all synthetic test rows rolled back.' as verification;
