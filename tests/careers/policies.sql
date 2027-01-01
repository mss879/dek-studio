-- Only run against the isolated fixture from bootstrap.sql.
begin;
-- Simulate an unrelated broad bucket policy. The restrictive guards must still win.
create policy "Broad fixture policy" on storage.objects for all to anon,authenticated using(true) with check(true);
insert into public.vacancies(id,title,location,employment_type,description,status,closing_date)
select ('00000000-0000-4000-8000-00000000000' || n)::uuid, 'Job '||n, 'Galle','Contract','Example',
  case n when 1 then 'draft' when 2 then 'closed' else 'published' end,
  (now() at time zone 'Asia/Colombo')::date + n - 4 from generate_series(1,5) n;
set local role service_role;
do $$
declare j uuid; path text; k int;
begin
  for j in select id from public.vacancies where title in ('Job 1','Job 2','Job 3') loop
    assert public.reserve_job_application(j,'Example','hr@example.org','0111111111','')='closed';
  end loop;
  j := '00000000-0000-4000-8000-000000000004';
  path := public.reserve_job_application(j,'Example','HR@example.org','0111111111','');
  assert path like j::text || '/%.pdf';
  assert public.reserve_job_application(j,'Example','hr@example.org','0111111111','')='pending';
  perform public.cancel_job_upload(path);
  assert (select count(*) from public.job_applications) = 0;
  path := public.reserve_job_application(j,'Example','HR@example.org','0111111111','');
  insert into storage.objects(bucket_id,name) values ('career-cvs',path);
  perform public.cancel_job_upload(path);
  assert public.reserve_job_application(j,'Example','hr@example.org','0111111111','')='received';
  assert (select count(*) from public.career_inbox where cv_available) = 1;
  j := '00000000-0000-4000-8000-000000000005';
  for k in 1..20 loop
    assert public.reserve_job_application(j,'Example',k||'@example.org','0111111111','') like '%.pdf';
  end loop;
  assert public.reserve_job_application(j,'Example','limit@example.org','0111111111','')='busy';
end $$;
reset role;
update public.job_applications set created_at=now()-interval '10 minutes' where email='1@example.org';
set local role service_role;
do $$ begin
  assert public.reserve_job_application('00000000-0000-4000-8000-000000000005','Retry','1@example.org','0111111111','') like '%.pdf';
  assert (select count(*) from public.job_applications where email='1@example.org' and full_name='Retry')=1;
end $$;
set local role anon;
do $$ begin
  assert (select count(*) from public.vacancies)=2;
  assert (select count(*) from public.open_vacancies)=2;
  assert not has_table_privilege('anon','public.job_applications','select');
  assert not has_table_privilege('anon','public.job_applications','insert');
  assert not has_table_privilege('anon','public.career_inbox','select');
  assert not has_table_privilege('anon','public.vacancies','insert');
  assert not has_function_privilege('anon','public.reserve_job_application(uuid,text,text,text,text)','execute');
  assert not exists (select from storage.objects where bucket_id='career-cvs');
  begin
    insert into storage.objects(bucket_id,name) values ('career-cvs','bad.pdf');
    raise exception 'anonymous upload allowed';
  exception when insufficient_privilege then null; end;
end $$;
set local role authenticated;
set local request.jwt.claims='{"sub":"bbbbbbbb-bbbb-4bbb-bbbb-bbbbbbbbbbbb"}';
do $$ begin
  assert not public.is_admin();
  assert (select count(*) from public.vacancies)=2;
  assert not exists (select from public.job_applications);
  assert not exists (select from public.career_inbox);
  assert not exists (select from storage.objects);
  assert not has_function_privilege('authenticated','public.cancel_job_upload(text)','execute');
  assert not has_function_privilege('authenticated','public.reserve_job_application(uuid,text,text,text,text)','execute');
  assert not has_table_privilege('authenticated','public.job_applications','insert');
  delete from public.job_applications;
  assert not found;
  delete from storage.objects;
  assert not found;
  update public.vacancies set status='closed';
  assert not found;
  begin
    insert into public.vacancies(title,location,employment_type,description) values ('Test','A','Contract','Test');
    raise exception 'non-admin vacancy creation allowed';
  exception when insufficient_privilege then null; end;
  begin
    insert into storage.objects(bucket_id,name) values ('career-cvs','bad.pdf');
    raise exception 'non-admin upload allowed';
  exception when insufficient_privilege then null; end;
end $$;
set local request.jwt.claims='{"sub":"aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa"}';
do $$ begin
  assert public.is_admin();
  update storage.objects set bucket_id='project-images' where bucket_id='career-cvs';
  assert not found;
  insert into storage.objects(bucket_id,name) values ('project-images','existing.png');
  assert found;
  assert (select count(*) from public.vacancies)=5;
  assert (select count(*) from public.open_vacancies)=2;
  assert (select count(*) from public.career_inbox where cv_available)=1;
  delete from public.job_applications where email='hr@example.org';
  assert not found;
  begin
    delete from public.vacancies where title='Job 4';
    raise exception 'removed vacancy with applicant';
  exception when foreign_key_violation then null; end;
  delete from storage.objects where bucket_id='career-cvs';
  assert found;
  delete from public.job_applications where email='hr@example.org';
  assert found;
end $$;
rollback;
