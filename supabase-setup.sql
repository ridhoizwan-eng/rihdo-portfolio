-- Jalankan di Supabase > SQL Editor, sekali saja.

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

-- Siapa pun boleh membaca komentar
create policy "comments are readable by everyone"
  on public.comments for select
  to anon, authenticated
  using (true);

-- Siapa pun boleh menulis komentar, tapi tidak boleh mengubah atau menghapus
create policy "anyone can post a comment"
  on public.comments for insert
  to anon, authenticated
  with check (true);

create index if not exists comments_created_at_idx on public.comments (created_at desc);
