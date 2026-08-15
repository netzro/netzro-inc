-- Netzro Inc — contact form storage
-- Applied to Supabase project: netzro-inc (ref axwyqbevktxayyhajpzq)
-- Anon (public) may INSERT into contact_inquiries; anon may NOT SELECT.

create table if not exists contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

alter table contact_inquiries enable row level security;

-- Anon may INSERT (public contact form); anon may NOT SELECT.
create policy "anon insert inquiries" on contact_inquiries
  for insert to anon with check (true);
