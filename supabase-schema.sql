-- =============================================
-- ProjectX Database Schema
-- =============================================

-- Users table (extends Supabase auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  location text default 'Myanmar',
  role text default 'builder' check (role in ('builder', 'owner')),
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Projects table
create table projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text not null,
  budget integer not null,
  deadline date,
  skills text[] not null,
  owner_id uuid references auth.users on delete cascade not null,
  status text default 'open' check (status in ('open', 'in_progress', 'completed', 'cancelled')),
  applicants_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Applications table
create table applications (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects on delete cascade not null,
  applicant_id uuid references auth.users on delete cascade not null,
  message text not null,
  proposed_budget integer not null,
  estimated_time text,
  status text default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(project_id, applicant_id)
);

-- Messages table (for future)
create table messages (
  id uuid default gen_random_uuid() primary key,
  from_user_id uuid references auth.users on delete cascade not null,
  to_user_id uuid references auth.users on delete cascade not null,
  content text not null,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =============================================
-- Indexes for performance
-- =============================================
create index projects_owner_id_idx on projects(owner_id);
create index projects_status_idx on projects(status);
create index applications_project_id_idx on applications(project_id);
create index applications_applicant_id_idx on applications(applicant_id);
create index messages_from_user_id_idx on messages(from_user_id);
create index messages_to_user_id_idx on messages(to_user_id);

-- =============================================
-- Row Level Security (RLS)
-- =============================================

-- Enable RLS
alter table profiles enable row level security;
alter table projects enable row level security;
alter table applications enable row level security;
alter table messages enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using (true);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Projects policies
create policy "Projects are viewable by everyone"
  on projects for select
  using (true);

create policy "Authenticated users can create projects"
  on projects for insert
  with check (auth.uid() = owner_id);

create policy "Owners can update own projects"
  on projects for update
  using (auth.uid() = owner_id);

create policy "Owners can delete own projects"
  on projects for delete
  using (auth.uid() = owner_id);

-- Applications policies
create policy "Anyone can view applications"
  on applications for select
  using (true);

create policy "Authenticated users can apply"
  on applications for insert
  with check (auth.uid() = applicant_id);

create policy "Applicants can update own applications"
  on applications for update
  using (auth.uid() = applicant_id);

create policy "Project owners can update application status"
  on applications for update
  using (
    auth.uid() in (
      select owner_id from projects where id = applications.project_id
    )
  );

-- Messages policies
create policy "Users can view messages sent to them"
  on messages for select
  using (auth.uid() = to_user_id or auth.uid() = from_user_id);

create policy "Authenticated users can send messages"
  on messages for insert
  with check (auth.uid() = from_user_id);

-- =============================================
-- Database Functions
-- =============================================

-- Function to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to auto-create profile
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Function to increment applicants count
create or replace function increment_applicants_count()
returns trigger as $$
begin
  update projects
  set applicants_count = applicants_count + 1
  where id = new.project_id;
  return new;
end;
$$ language plpgsql;

create trigger on_application_created
  after insert on applications
  for each row execute procedure increment_applicants_count();
