alter table public.media
  add column if not exists storage_bucket text not null default 'media';

alter table public.media
  add constraint media_storage_bucket_check
  check (storage_bucket in ('media', 'avatars'));

create index if not exists media_owner_bucket_active_idx
  on public.media (owner_id, storage_bucket, id)
  where deleted_at is null;
