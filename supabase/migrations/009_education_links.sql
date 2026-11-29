-- =====================================================================
-- Education verification links (run once in Supabase → SQL Editor,
-- with "Database" selected, not "Logs"). Safe to run more than once.
-- =====================================================================
alter table public.education add column if not exists link_url text not null default '';

-- Meta Full Stack Developer → Coursera verification page
update public.education
set link_url = 'https://coursera.org/share/9c29cb7719bc051234d4035d724a51f1'
where (school ilike 'Meta' or degree ilike '%Meta Full Stack%') and link_url = '';
