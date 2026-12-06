BEGIN;

-- P0: location is an optional hint, not a prerequisite for saving a private intent.
ALTER TABLE public.radars
  ALTER COLUMN area_label DROP NOT NULL;

ALTER TABLE public.radars
  DROP CONSTRAINT IF EXISTS radars_area_length,
  ADD CONSTRAINT radars_area_length
    CHECK (
      area_label IS NULL
      OR char_length(btrim(area_label)) BETWEEN 2 AND 80
    );

COMMIT;
