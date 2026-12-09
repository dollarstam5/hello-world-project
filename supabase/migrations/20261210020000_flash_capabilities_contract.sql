BEGIN;

-- Capabilities are optional and additive: historical Flash records remain
-- NULL (unknown), while an explicit empty array remains a valid declaration.
ALTER TABLE public.flashes
  ADD COLUMN IF NOT EXISTS capabilities JSONB;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'flashes_capabilities_shape_check'
      AND conrelid = 'public.flashes'::regclass
  ) THEN
    ALTER TABLE public.flashes
      ADD CONSTRAINT flashes_capabilities_shape_check
      CHECK (
        capabilities IS NULL
        OR CASE
          WHEN jsonb_typeof(capabilities) = 'array'
            THEN jsonb_array_length(capabilities) <= 12 AND kind = 'offer'
          ELSE FALSE
        END
      );
  END IF;
END;
$$;

COMMENT ON COLUMN public.flashes.capabilities IS
  'Optional public, author-declared offer capabilities. Strict discriminated validation is enforced by the Sync contract; private coordinates never belong here. NULL means unknown/unprovided.';

COMMIT;
