# 🗄️ Complete Supabase Setup Guide

## Step 1: Create Supabase Project

### 1.1 Sign Up for Supabase
1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign up with GitHub (recommended)

### 1.2 Create New Project
1. Click **"New Project"**
2. Choose your organization
3. Fill in project details:
   - **Name:** `codeprep-ai`
   - **Database Password:** Generate a strong password
   - **Region:** Choose closest to your users
4. Click **"Create new project"**
5. Wait 2-3 minutes for setup to complete

## Step 2: Get Your Supabase Credentials

### 2.1 Find Your Project URL and Keys
1. Go to your project dashboard
2. Click **Settings** → **API**
3. Copy these values:

\`\`\`env
# Your Project URL (looks like this)
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co

# Your Anon/Public Key (starts with eyJ...)
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Service Role Key (optional, for server-side operations)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

### 2.2 Example URLs
Your Supabase URL will look like:
- `https://abcdefghijklmnop.supabase.co`
- `https://your-project-name.supabase.co`

## Step 3: Configure Authentication

### 3.1 Enable Email Authentication
1. Go to **Authentication** → **Settings**
2. Under **Auth Providers**, ensure **Email** is enabled
3. Configure email settings:
   - **Enable email confirmations:** ON (recommended)
   - **Enable email change confirmations:** ON

### 3.2 Set Site URL and Redirect URLs
1. Go to **Authentication** → **URL Configuration**
2. **Site URL:** Add your deployment URL
   \`\`\`
   # For local development
   http://localhost:3000
   
   # For Vercel deployment
   https://your-app-name.vercel.app
   
   # For custom domain
   https://yourdomain.com
   \`\`\`

3. **Redirect URLs:** Add these patterns
   \`\`\`
   # Local development
   http://localhost:3000/**
   
   # Vercel deployment
   https://your-app-name.vercel.app/**
   https://*-your-username.vercel.app/**
   
   # Custom domain
   https://yourdomain.com/**
   \`\`\`

## Step 4: Set Up Database Tables

### 4.1 Run SQL Scripts
1. Go to **SQL Editor** in Supabase dashboard
2. Create a new query
3. Copy and run the following scripts:

**First, run create-tables.sql:**
\`\`\`sql
-- Create user_profiles table
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  skill_level TEXT NOT NULL CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
  preferred_language TEXT NOT NULL,
  questions_attempted INTEGER DEFAULT 0,
  questions_correct INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_time_spent INTEGER DEFAULT 0, -- in minutes
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create question_attempts table
CREATE TABLE question_attempts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  topic TEXT NOT NULL,
  code TEXT NOT NULL,
  language TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('correct', 'incorrect', 'partial')),
  time_spent INTEGER NOT NULL, -- in minutes
  feedback TEXT,
  bookmarked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_attempts ENABLE ROW LEVEL SECURITY;

-- Create policies for user_profiles
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON user_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create policies for question_attempts
CREATE POLICY "Users can view own attempts" ON question_attempts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own attempts" ON question_attempts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own attempts" ON question_attempts
  FOR UPDATE USING (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for user_profiles
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
\`\`\`

**Then, run create-functions.sql:**
\`\`\`sql
-- Function to increment user stats
CREATE OR REPLACE FUNCTION increment_user_stats(
  user_id UUID,
  time_spent INTEGER DEFAULT 0,
  is_correct BOOLEAN DEFAULT FALSE
)
RETURNS VOID AS $$
BEGIN
  UPDATE user_profiles 
  SET 
    questions_attempted = questions_attempted + 1,
    questions_correct = CASE WHEN is_correct THEN questions_correct + 1 ELSE questions_correct END,
    total_time_spent = total_time_spent + time_spent,
    updated_at = NOW()
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
\`\`\`

### 4.2 Verify Tables Created
1. Go to **Table Editor**
2. You should see:
   - `user_profiles` table
   - `question_attempts` table
3. Check that RLS (Row Level Security) is enabled

## Step 5: Test Database Connection

### 5.1 Test in Supabase Dashboard
1. Go to **Table Editor**
2. Try inserting a test row in `user_profiles`
3. Verify the data appears

### 5.2 Test Authentication
1. Go to **Authentication** → **Users**
2. You can manually create a test user here
3. Or test sign-up from your app

## Step 6: Environment Variables for Deployment

### 6.1 For Vercel
Add these in Vercel dashboard → Settings → Environment Variables:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

### 6.2 For Local Development
Create `.env.local` file:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

## Step 7: Security Best Practices

### 7.1 Row Level Security (RLS)
- ✅ Enabled on all tables
- ✅ Users can only access their own data
- ✅ Policies prevent unauthorized access

### 7.2 API Keys
- ✅ Use anon key for client-side
- ✅ Never expose service role key in frontend
- ✅ Environment variables properly configured

## Troubleshooting

### Common Issues

**1. "Invalid API key" error**
- Check if NEXT_PUBLIC_SUPABASE_URL is correct
- Verify NEXT_PUBLIC_SUPABASE_ANON_KEY is the anon key, not service role

**2. "Table doesn't exist" error**
- Run the SQL scripts in Supabase SQL Editor
- Check Table Editor to verify tables exist

**3. "Row Level Security" errors**
- Ensure RLS policies are created
- Check user is authenticated before database operations

**4. Authentication redirect issues**
- Add your domain to Supabase redirect URLs
- Check Site URL is configured correctly

### Getting Help
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)
- [GitHub Issues](https://github.com/supabase/supabase/issues)
