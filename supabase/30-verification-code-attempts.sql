alter table public.users
  add column if not exists verification_code_attempts smallint
  check (verification_code_attempts between 0 and 5);
