-- =====================================================================
-- GUDBI project + captioned "App screens" gallery
-- Run once in Supabase → SQL Editor, with "Database" selected (not Logs).
-- Safe to run more than once. Facts come from the gudbi-logistics-platform README.
-- =====================================================================

-- One screen per line: "image URL | Title | Short description".
-- A line starting with ">" is a short note shown above the screens.
alter table public.projects add column if not exists gallery text not null default '';

-- GUDBI — added once, as the first (newest) project.
do $$
begin
  if not exists (select 1 from public.projects where slug = 'gudbi') then
    update public.projects set sort = sort + 1;

    insert into public.projects (
      slug, title, subtitle, summary, repo, live, image_url, showcase_url, gallery,
      tags, categories, date, app_link, app_note, problem, solution, features,
      featured, published, sort
    ) values (
      $q$gudbi$q$,
      $q$GUDBI$q$,
      $q$Delivery management and live GPS tracking for businesses$q$,
      $q$GUDBI is a multi-company delivery management and real-time tracking platform built for Borama, Somaliland. Companies create and assign deliveries, drivers deliver with live GPS and road-based arrival times, and customers follow every parcel on the map from pickup to drop-off.$q$,
      $q$gudbi-logistics-platform$q$,
      '',
      $q$/assets/projects/gudbi/gudbi-customer-driver-journey.webp$q$,
      '',
      $q$> Design concepts with demo data, showing the intended look of the GUDBI mobile app.
assets/projects/gudbi/gudbi-launch-screen.webp | Launch screen | The navy and orange brand identity, with a route line from pickup to a destination pin.
assets/projects/gudbi/gudbi-onboarding-somali.webp | Onboarding in Somali | Three short pages explain how to send a parcel, follow its journey and confirm it arrived.
assets/projects/gudbi/gudbi-onboarding-to-home.webp | From onboarding to home | The first run ends on the customer home, with active deliveries and their current status.
assets/projects/gudbi/gudbi-home-live-tracking.webp | Home and live tracking | The driver's motorbike follows the road route, with the time left, the distance and the estimated arrival.
assets/projects/gudbi/gudbi-customer-driver-journey.webp | Customer and driver journey | Every main screen of both flows on one board, from sign-in to a completed delivery.$q$,
      array[$q$Flutter$q$, $q$Dart$q$, $q$Next.js$q$, $q$TypeScript$q$, $q$Node.js$q$, $q$Express$q$, $q$Socket.IO$q$, $q$PostgreSQL$q$, $q$PostGIS$q$, $q$pgRouting$q$, $q$OpenStreetMap$q$, $q$GitHub Actions$q$]::text[],
      array[$q$Full-stack$q$, $q$Mobile App$q$, $q$Web App$q$]::text[],
      $q$Dec 2026$q$,
      '',
      '',
      $q$Shops and delivery companies in Borama already receive orders, but the delivery itself is mostly coordinated by phone calls and messages. No one shares a single view of a delivery: customers cannot see where their parcel is, companies cannot see their drivers without calling them, and assignments are rarely recorded.

Addresses are often described by landmarks instead of street names, which slows down the last mile, and without structured records it is hard to answer simple questions about completed, failed or late deliveries.$q$,
      $q$GUDBI connects companies, drivers and customers through one secure, multi-tenant platform. Companies create and assign deliveries in a web dashboard, drivers accept them in the mobile app and update each status with one tap, and customers follow the parcel live, with the driver's position, the road route ahead and an estimated arrival time.

A Node.js backend enforces every role and company boundary, PostgreSQL with PostGIS stores the data, Socket.IO streams live positions and pgRouting calculates routes on Borama's OpenStreetMap roads. The core platform is built and tested in CI; delivery PIN confirmation, in-app messaging and two AI assistants for addresses and delivery creation are in development.$q$,
      $q$Live GPS Tracking: Drivers share their position every 5 seconds during an active delivery, shown live on an OpenStreetMap map with the driver's heading.
Road-Based Arrival Times: pgRouting calculates the real road route, remaining distance and arrival time, and recalculates when the driver leaves the planned road.
Driver App: Company-issued driver accounts with online status, assignments, one-tap status updates and location sharing that stops when the delivery ends.
Company Dashboard: Create and assign deliveries, manage drivers and staff, watch the fleet on a live map and export delivery reports.
Multi-Company Security: Every request is limited to one company, in the API and by PostgreSQL row-level security, with an append-only audit log.
Somali and English: The whole mobile app is available in both languages and can be switched at any time.$q$,
      true, true, 0
    );
  end if;
end $$;
