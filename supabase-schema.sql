-- Supabase Schema for APCSA Learning LAB

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends auth.users)
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  role text not null check (role in ('teacher', 'student')),
  class_id uuid,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Classes table
create table public.classes (
  id uuid default uuid_generate_v4() primary key,
  class_code text unique not null,
  teacher_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Materials table
create table public.materials (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text not null check (type in ('file', 'video', 'guide')),
  file_url text,
  unit_id text,
  class_id uuid references public.classes(id) on delete cascade,
  created_by uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tasks table
create table public.tasks (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text not null check (type in ('quiz', 'assignment', 'video')),
  deadline timestamp with time zone,
  unit_id text,
  class_id uuid references public.classes(id) on delete cascade,
  created_by uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Practice Problems table
create table public.practice_problems (
  id uuid default uuid_generate_v4() primary key,
  type text not null check (type in ('mcq', 'frq')),
  question_content text not null,
  options jsonb,
  answer_key text,
  unit_id text,
  class_id uuid references public.classes(id) on delete cascade,
  created_by uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Progress Tracking table
create table public.progress_tracking (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  material_id uuid references public.materials(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete cascade,
  problem_id uuid references public.practice_problems(id) on delete cascade,
  status text not null check (status in ('not_started', 'in_progress', 'completed')),
  score integer,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, material_id),
  unique (user_id, task_id),
  unique (user_id, problem_id)
);

-- Feedback table
create table public.feedback (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  task_id uuid references public.tasks(id) on delete cascade not null,
  feedback_content text not null,
  given_by uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.classes enable row level security;
alter table public.materials enable row level security;
alter table public.tasks enable row level security;
alter table public.practice_problems enable row level security;
alter table public.progress_tracking enable row level security;
alter table public.feedback enable row level security;

-- RLS Policies (simplified for demonstration)
-- Users can read their own data
create policy "Users can view own profile" on public.users
  for select using (auth.uid() = id);

-- Teachers can manage their classes
create policy "Teachers can manage their classes" on public.classes
  for all using (auth.uid() = teacher_id);

-- Students can view classes they're in
create policy "Students can view their classes" on public.classes
  for select using (
    exists (
      select 1 from public.users 
      where users.id = auth.uid() 
      and users.class_id = classes.id
    )
  );

-- Teachers can manage materials
create policy "Teachers can manage materials" on public.materials
  for all using (auth.uid() = created_by);

-- Students can view materials in their class
create policy "Students can view class materials" on public.materials
  for select using (
    materials.class_id in (
      select class_id from public.users where id = auth.uid()
    )
  );

-- Similar policies can be created for other tables...

-- Function to automatically create user profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, role)
  values (new.id, new.email, 'student');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to call the function on user creation
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
