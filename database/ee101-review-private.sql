-- Explicitly restrict direct web-client access even if broader policies are introduced later.
create policy ee101_no_direct_panel on hephzibah_university.ee101_panels
  as restrictive for all to anon,authenticated using(false) with check(false);
create policy ee101_no_direct_decision on hephzibah_university.ee101_decisions
  as restrictive for all to anon,authenticated using(false) with check(false);