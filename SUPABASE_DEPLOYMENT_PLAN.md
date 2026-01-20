# Supabase Deployment Plan - ProjectX

## 🎯 Goal
Deploy ProjectX with Supabase backend in 5 days

---

## 📅 Day 1-2: Supabase Setup & Database

### Step 1: Create Supabase Project
1. Go to https://supabase.com
2. Sign up / Log in
3. Create new project: "ProjectX"
4. Save these credentials:
   - Project URL: `https://xxxxx.supabase.co`
   - Anon Key: `eyJxxx...`
   - Service Role Key: `eyJxxx...` (keep secret!)

### Step 2: Database Schema

```sql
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

-- Indexes for performance
create index projects_owner_id_idx on projects(owner_id);
create index projects_status_idx on projects(status);
create index applications_project_id_idx on applications(project_id);
create index applications_applicant_id_idx on applications(applicant_id);
create index messages_from_user_id_idx on messages(from_user_id);
create index messages_to_user_id_idx on messages(to_user_id);
```

### Step 3: Row Level Security (RLS)

```sql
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
```

### Step 4: Database Functions

```sql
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
```

---

## 📅 Day 3-4: Frontend Integration

### Step 1: Install Supabase Client

```bash
npm install @supabase/supabase-js
```

### Step 2: Create Supabase Config

**File: `src/supabaseClient.js`**
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

**File: `.env`**
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxx...
```

### Step 3: Update Authentication (ProjectXAuth.jsx)

```javascript
import { supabase } from './supabaseClient'

// Sign Up
const { data, error } = await supabase.auth.signUp({
  email: formData.email,
  password: formData.password,
  options: {
    data: {
      full_name: formData.fullName,
    }
  }
})

// Sign In
const { data, error } = await supabase.auth.signInWithPassword({
  email: formData.email,
  password: formData.password,
})

// Get Session
const { data: { session } } = await supabase.auth.getSession()
```

### Step 4: Update App.jsx State Management

```javascript
import { supabase } from './supabaseClient'

// Check auth state on mount
useEffect(() => {
  supabase.auth.getSession().then(({ data: { session } }) => {
    if (session) {
      setIsAuthenticated(true)
      setUserData(session.user)
    }
  })

  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    if (session) {
      setIsAuthenticated(true)
      setUserData(session.user)
    } else {
      setIsAuthenticated(false)
      setUserData(null)
    }
  })

  return () => subscription.unsubscribe()
}, [])
```

### Step 5: Update ProjectFeed.jsx (Fetch Projects)

```javascript
import { supabase } from './supabaseClient'

const [projects, setProjects] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetchProjects()
}, [])

async function fetchProjects() {
  setLoading(true)
  const { data, error } = await supabase
    .from('projects')
    .select(`
      *,
      profiles:owner_id (
        full_name,
        location
      )
    `)
    .eq('status', 'open')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching projects:', error)
  } else {
    setProjects(data)
  }
  setLoading(false)
}
```

### Step 6: Update PostProject.jsx (Create Project)

```javascript
import { supabase } from './supabaseClient'

const handleSubmit = async (e) => {
  e.preventDefault()

  const { data, error } = await supabase
    .from('projects')
    .insert([
      {
        title: formData.title,
        description: formData.description,
        budget: parseInt(formData.budget),
        deadline: formData.deadline,
        skills: formData.skills,
        owner_id: userData.id
      }
    ])
    .select()

  if (error) {
    console.error('Error creating project:', error)
    alert('Failed to post project')
  } else {
    setSubmitted(true)
    setTimeout(() => {
      onNavigate('projects')
    }, 2000)
  }
}
```

### Step 7: Update ProjectFeed.jsx (Apply to Project)

```javascript
const handleSubmitApplication = async () => {
  if (!applyForm.message || !applyForm.proposedBudget) {
    return
  }

  const { data, error } = await supabase
    .from('applications')
    .insert([
      {
        project_id: selectedProject.id,
        applicant_id: userData.id,
        message: applyForm.message,
        proposed_budget: parseInt(applyForm.proposedBudget),
        estimated_time: applyForm.estimatedTime
      }
    ])

  if (error) {
    if (error.code === '23505') { // unique violation
      alert('You have already applied to this project')
    } else {
      console.error('Error submitting application:', error)
      alert('Failed to submit application')
    }
  } else {
    setShowApplyModal(false)
    alert('Application submitted successfully!')
  }
}
```

### Step 8: Update MyWork.jsx (Fetch User's Applications)

```javascript
import { supabase } from './supabaseClient'

const [applications, setApplications] = useState([])
const [activeProjects, setActiveProjects] = useState([])

useEffect(() => {
  fetchMyWork()
}, [])

async function fetchMyWork() {
  // Fetch applications
  const { data: appsData } = await supabase
    .from('applications')
    .select(`
      *,
      project:projects (
        *,
        owner:profiles!owner_id (
          full_name,
          location
        )
      )
    `)
    .eq('applicant_id', userData.id)
    .order('created_at', { ascending: false })

  setApplications(appsData || [])

  // Fetch active projects (where user is accepted)
  const acceptedApps = appsData?.filter(app => app.status === 'accepted') || []
  setActiveProjects(acceptedApps.map(app => app.project))
}
```

---

## 📅 Day 5: Testing & Deployment

### Step 1: Local Testing Checklist

- [ ] Sign up new user
- [ ] Log in existing user
- [ ] Create a project
- [ ] View project in Browse Projects
- [ ] Apply to a project
- [ ] View application in My Work
- [ ] Test with multiple users
- [ ] Test search functionality
- [ ] Test View Details modal
- [ ] Test logout

### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard:
# VITE_SUPABASE_URL
# VITE_SUPABASE_ANON_KEY

# Deploy production
vercel --prod
```

### Step 3: Configure Supabase

1. Go to Supabase Dashboard > Settings > API
2. Add your Vercel domain to "Site URL"
3. Add Vercel domain to "Redirect URLs"

### Step 4: Post-Deployment Testing

- [ ] Test on production URL
- [ ] Test on mobile devices
- [ ] Test all user flows
- [ ] Check for console errors
- [ ] Verify RLS policies work

---

## 🔐 Security Checklist

- [x] RLS enabled on all tables
- [x] Proper policies for read/write
- [x] Service role key kept secret (never in frontend)
- [x] Environment variables properly configured
- [x] Auth token validation
- [ ] Input sanitization (add in frontend)
- [ ] Rate limiting (Supabase built-in)

---

## 📊 Supabase Features to Use

1. **Authentication** - Email/password (done)
2. **Database** - PostgreSQL with RLS (done)
3. **Realtime** (Optional) - Auto-update project list
4. **Storage** (Future) - Profile pictures, project attachments
5. **Edge Functions** (Future) - Email notifications

---

## 🚀 Production Optimizations

1. **Add loading states** everywhere
2. **Add error boundaries**
3. **Add toast notifications** (replace alerts)
4. **Add pagination** for projects list
5. **Add image optimization** for avatars
6. **Add caching** with React Query
7. **Add analytics** (PostHog, Plausible)

---

## 📱 Next Steps After Launch

1. Add real-time updates with Supabase Realtime
2. Add file uploads for project attachments
3. Add messaging system
4. Add email notifications
5. Add payment integration (Stripe)
6. Add admin dashboard
7. Add analytics & insights

---

## 💰 Cost Estimate (Monthly)

**Free Tier:**
- Supabase: Free (500MB DB, 2GB bandwidth)
- Vercel: Free (100GB bandwidth)
- **Total: $0/month** for MVP

**Production:**
- Supabase Pro: $25/month (8GB DB, 250GB bandwidth)
- Vercel Pro: $20/month (1TB bandwidth)
- **Total: $45/month**

---

## 🛠️ Development Tools

```bash
# Useful Supabase CLI commands
npx supabase login
npx supabase init
npx supabase start
npx supabase db push
npx supabase gen types typescript
```

---

## 📞 Support & Resources

- Supabase Docs: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- React + Supabase Tutorial: https://supabase.com/docs/guides/getting-started/tutorials/with-react
