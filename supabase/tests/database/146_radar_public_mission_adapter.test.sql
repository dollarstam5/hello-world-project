BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(16);

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data
) VALUES
  ('d0000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'mission-author@example.invalid', '', now(), '{}', '{}'),
  ('d0000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'mission-viewer@example.invalid', '', now(), '{}', '{}');

INSERT INTO public.missions (
  id, author_id, title, brief, status, assignee_id, reward_amount, reward_currency, due_at
) VALUES
  ('d0000000-0000-4000-8000-000000000010', 'd0000000-0000-4000-8000-000000000001', 'Réparer une porte', 'Brief privé à ne jamais exposer', 'open', NULL, 15000, 'XAF', (extract(epoch FROM now() + interval '2 days') * 1000)::bigint),
  ('d0000000-0000-4000-8000-000000000011', 'd0000000-0000-4000-8000-000000000001', 'Mission expirée', 'Privé', 'open', NULL, 1000, 'XAF', (extract(epoch FROM now() - interval '2 days') * 1000)::bigint),
  ('d0000000-0000-4000-8000-000000000012', 'd0000000-0000-4000-8000-000000000001', 'Mission attribuée', 'Privé', 'assigned', 'd0000000-0000-4000-8000-000000000002', 1000, 'XAF', NULL);

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"d0000000-0000-4000-8000-000000000001","role":"authenticated"}', true);

SELECT lives_ok($$SELECT public.publish_mission_for_radar('d0000000-0000-4000-8000-000000000010')$$, 'author explicitly publishes eligible Mission');
SELECT throws_ok($$SELECT public.publish_mission_for_radar('d0000000-0000-4000-8000-000000000011')$$, '42501', 'mission_not_publishable', 'expired Mission cannot be published');
SELECT throws_ok($$SELECT public.publish_mission_for_radar('d0000000-0000-4000-8000-000000000012')$$, '42501', 'mission_not_publishable', 'assigned Mission cannot be published');

SELECT set_config('request.jwt.claims', '{"sub":"d0000000-0000-4000-8000-000000000002","role":"authenticated"}', true);
SELECT is((SELECT count(*)::integer FROM public.search_radar_public_missions(NULL, 30)), 1, 'viewer sees only explicitly published eligible Mission');
SELECT is((SELECT count(*)::integer FROM public.search_radar_public_missions('porte', 30)), 1, 'title matching applies to authorized public set');
SELECT is((SELECT count(*)::integer FROM public.search_radar_public_missions('brief privé', 30)), 0, 'private brief is not searchable');
SELECT ok(NOT ((SELECT to_jsonb(m) ? 'brief' FROM public.get_radar_public_mission('d0000000-0000-4000-8000-000000000010') AS m)), 'detail projection omits Mission brief');
SELECT is((SELECT count(*)::integer FROM public.get_radar_public_mission('d0000000-0000-4000-8000-000000000011')), 0, 'expired Mission fails detail revalidation');
SELECT is(has_table_privilege('authenticated', 'radar_private.radar_mission_publications', 'SELECT'), false, 'authenticated users cannot read private publication table');
SELECT is(has_function_privilege('anon', 'public.search_radar_public_missions(text,integer)', 'EXECUTE'), false, 'anonymous users cannot execute discovery');
SELECT throws_ok($$SELECT public.publish_mission_for_radar('d0000000-0000-4000-8000-000000000010')$$, '42501', 'mission_not_publishable', 'a different author cannot publish this Mission');

SELECT set_config('request.jwt.claims', '{"sub":"d0000000-0000-4000-8000-000000000001","role":"authenticated"}', true);
SELECT lives_ok($$SELECT public.revoke_mission_radar_publication('d0000000-0000-4000-8000-000000000010')$$, 'author can revoke public discovery');

SELECT set_config('request.jwt.claims', '{"sub":"d0000000-0000-4000-8000-000000000002","role":"authenticated"}', true);
SELECT is((SELECT count(*)::integer FROM public.search_radar_public_missions(NULL, 30)), 0, 'revoked publication disappears from search immediately');

SELECT set_config('request.jwt.claims', '{"sub":"d0000000-0000-4000-8000-000000000001","role":"authenticated"}', true);
SELECT lives_ok($$SELECT public.publish_mission_for_radar('d0000000-0000-4000-8000-000000000010')$$, 'author may explicitly republish');
SELECT lives_ok($$UPDATE public.missions SET status = 'assigned', assignee_id = 'd0000000-0000-4000-8000-000000000002' WHERE id = 'd0000000-0000-4000-8000-000000000010'$$, 'author assignment transition succeeds through Mission state machine');

SELECT set_config('request.jwt.claims', '{"sub":"d0000000-0000-4000-8000-000000000002","role":"authenticated"}', true);
SELECT is((SELECT count(*)::integer FROM public.search_radar_public_missions(NULL, 30)), 0, 'assignment invalidates public discovery immediately');

SELECT * FROM finish();
ROLLBACK;
