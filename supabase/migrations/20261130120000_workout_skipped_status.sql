-- Allow a planned WOD to be skipped without counting as done.

alter table public.workouts drop constraint if exists workouts_status_check;

alter table public.workouts
  add constraint workouts_status_check
  check (status in ('planned', 'done', 'skipped'));
