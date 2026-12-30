-- A second host page can no longer end a quiz that a class is in the middle of.
-- The TV that started the game still resumes it (it keeps its own key), so nothing changes for the teacher.
-- Also stops one visitor from filling the table with empty games.
CREATE OR REPLACE FUNCTION public.quiz_create(p_lesson integer, p_questions jsonb)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare c text; k uuid;
begin
  if jsonb_typeof(p_questions)<>'array' or jsonb_array_length(p_questions)<1 or jsonb_array_length(p_questions)>30 then raise exception 'bad questions'; end if;
  if octet_length(p_questions::text) > 60000 then raise exception 'bad questions'; end if;
  perform pg_advisory_xact_lock(hashtext('quiz_create'));
  if exists(select 1 from games g where g.lesson=p_lesson and g.state in ('question','reveal') and g.q_started_at > now()-interval '10 minutes'
            and exists(select 1 from players p where p.game_code=g.code)) then
    raise exception 'A class is playing this quiz right now. Use the TV that started it, or try again in 10 minutes.';
  end if;
  if (select count(*) from games where created_at > now()-interval '1 hour') >= 60 then
    raise exception 'Too many games were started in the last hour. Try again soon.';
  end if;
  update games set state='closed' where lesson=p_lesson and state in ('lobby','question','reveal');
  loop
    c := lpad((floor(random()*9000)+1000)::int::text,4,'0');
    exit when not exists(select 1 from games where code=c);
  end loop;
  insert into games(code,lesson,questions,time_limit) values(c,p_lesson,p_questions,20) returning host_key into k;
  return json_build_object('code',c,'host_key',k);
end $function$;
