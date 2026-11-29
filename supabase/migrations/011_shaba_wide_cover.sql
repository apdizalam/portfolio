-- =====================================================================
-- Wide (16:9) Shaba cover that shows the whole design (run once in Supabase → SQL Editor,
-- with "Database" selected, not "Logs"). Safe to run more than once.
-- =====================================================================
update public.projects
set image_url = $q$/assets/shaba-cover-wide.webp$q$, updated_at = now()
where slug = $q$shaba-billing-system$q$;
