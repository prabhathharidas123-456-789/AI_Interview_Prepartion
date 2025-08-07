# 🚀 Step-by-Step Supabase Project Creation

## Step 1: Create Supabase Account

### 1.1 Go to Supabase
- Open your browser
- Go to: **https://supabase.com**
- You should see the Supabase homepage

### 1.2 Sign Up
- Click **"Start your project"** (green button)
- Choose **"Sign up with GitHub"** (recommended)
- Or use email if you prefer
- Complete the sign-up process

### 1.3 Verify Email (if using email signup)
- Check your email inbox
- Click the verification link
- Return to Supabase

## Step 2: Create Your First Project

### 2.1 Access Dashboard
- After signing up, you should be at: **https://supabase.com/dashboard**
- If you see "No projects yet", that's normal!

### 2.2 Create New Project
- Click **"New project"** button
- If you don't see this, click **"Create a new project"**

### 2.3 Choose Organization
- Select your personal organization (usually your GitHub username)
- Or create a new organization if needed

### 2.4 Fill Project Details
\`\`\`
Project Name: codeprep-ai
Database Password: [Generate a strong password - SAVE THIS!]
Region: [Choose closest to your location]
  - US East (N. Virginia) - us-east-1
  - US West (Oregon) - us-west-1  
  - Europe (Ireland) - eu-west-1
  - Asia Pacific (Singapore) - ap-southeast-1
\`\`\`

### 2.5 Create Project
- Click **"Create new project"**
- Wait 2-3 minutes for setup (be patient!)
- You'll see a progress indicator

## Step 3: Access Your Project

### 3.1 Project Dashboard
After creation, you should see:
- Project name: **codeprep-ai**
- Status: **Active** (green dot)
- Database URL and API keys

### 3.2 Get Your Project URL
Your project URL will look like:
\`\`\`
https://[random-string].supabase.co
\`\`\`
Example: `https://abcdefghijklmnop.supabase.co`

## Step 4: Get API Keys

### 4.1 Navigate to API Settings
- In your project dashboard
- Click **"Settings"** (gear icon in sidebar)
- Click **"API"**

### 4.2 Copy Your Credentials
You'll see:
\`\`\`
Project URL: https://your-project-id.supabase.co
anon/public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

**Copy the first two** (URL and anon key)

## Troubleshooting

### Issue 1: "No projects" or can't see project
**Solution:**
1. Make sure you're logged in to the correct account
2. Check if you're in the right organization
3. Try refreshing the page
4. Clear browser cache and try again

### Issue 2: Project creation failed
**Solution:**
1. Try a different project name
2. Choose a different region
3. Make sure your internet connection is stable
4. Try again in a few minutes

### Issue 3: Can't access dashboard
**Solution:**
1. Go directly to: https://supabase.com/dashboard
2. Make sure you're logged in
3. Try incognito/private browsing mode
4. Disable browser extensions temporarily

### Issue 4: Forgot database password
**Solution:**
1. Go to Settings → Database
2. Click "Reset database password"
3. Generate a new password
4. Update your environment variables

## Quick Verification

### Check if everything is working:
1. **Dashboard Access:** Can you see https://supabase.com/dashboard?
2. **Project Visible:** Do you see your "codeprep-ai" project?
3. **API Keys:** Can you access Settings → API?
4. **Database:** Can you see the "Table Editor" tab?

If you answer "No" to any of these, follow the troubleshooting steps above.
