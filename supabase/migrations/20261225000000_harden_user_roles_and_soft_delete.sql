BEGIN;

-- A signed-in person may only ask about their own roles. Every RLS policy
-- already passes auth.uid(); server code (no auth.uid()) keeps full access.
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
  SELECT (auth.uid() IS NULL OR _user_id = auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
    )
$$;

REVOKE ALL ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;

-- Deletion is a soft delete (deleted_at) so that it can be synchronised.
-- A physical delete would leave stale copies on other devices.
REVOKE DELETE ON public.flashes, public.posts, public.media FROM authenticated;

COMMIT;
