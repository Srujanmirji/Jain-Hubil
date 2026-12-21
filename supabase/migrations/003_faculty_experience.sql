alter table public.faculty
  add column if not exists corporate_experience_years numeric(4, 1) check (corporate_experience_years >= 0),
  add column if not exists academic_experience_years numeric(4, 1) check (academic_experience_years >= 0);

update public.faculty
set name = 'Dr. Maya Kulhalli', designation = 'Director and Principal'
where name in ('Mrs. Maya Kulhalli', 'Dr. Maya Kulhalli');

update public.faculty
set name = 'Dr. Tanuja B', designation = 'Professor', is_hod = false
where name in ('Mrs. Tanuja B', 'Dr. Tanuja B');
