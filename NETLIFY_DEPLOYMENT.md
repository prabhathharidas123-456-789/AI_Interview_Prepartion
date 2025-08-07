# 🚀 Complete Netlify Deployment Guide

## Step 1: Prepare Your Repository

### 1.1 Test Build Locally
\`\`\`bash
npm run build
\`\`\`
If this fails, fix any errors before proceeding.

### 1.2 Initialize Git (if not done)
\`\`\`bash
git init
git branch -M main
git add .
git commit -m "Initial commit for Netlify deployment"
\`\`\`

### 1.3 Push to GitHub
\`\`\`bash
# Replace with your GitHub repository URL
git remote add origin https://github.com/yourusername/codeprep-ai.git
git push -u origin main
\`\`\`

## Step 2: Deploy on Netlify

### 2.1 Create Netlify Account
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub account

### 2.2 Deploy from Git
1. Click **"New site from Git"**
2. Choose **"GitHub"**
3. Select your **codeprep-ai** repository
4. Configure build settings:
   - **Branch to deploy:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
   - **Node version:** `18` (in advanced settings)

### 2.3 Add Environment Variables
In Netlify dashboard:
1. Go to **Site settings** → **Environment variables**
2. Add these variables:

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
\`\`\`

**Get these from Supabase:**
- Go to [supabase.com/dashboard](https://supabase.com/dashboard)
- Select your project → Settings → API
- Copy URL and anon/public key

## Step 3: Configure Supabase

### 3.1 Update Authentication Settings
1. Go to Supabase dashboard
2. **Authentication** → **URL Configuration**
3. Add your Netlify URL to **Site URL**:
   \`https://your-site-name.netlify.app\`
4. Add to **Redirect URLs**:
   \`https://your-site-name.netlify.app/**\`

### 3.2 Set Up Database Tables
Run these SQL scripts in Supabase SQL Editor:

1. **Create Tables:**
\`\`\`sql
-- Copy content from scripts/create-tables.sql
\`\`\`

2. **Create Functions:**
\`\`\`sql
-- Copy content from scripts/create-functions.sql
\`\`\`

## Step 4: Deploy and Test

### 4.1 Trigger Deployment
1. In Netlify dashboard, click **"Deploy site"**
2. Wait for build to complete (usually 2-3 minutes)

### 4.2 Test Your Site
1. Click on your site URL
2. Test authentication (sign up/login)
3. Test AI question generation
4. Verify database functionality

## Step 5: Custom Domain (Optional)

### 5.1 Add Custom Domain
1. In Netlify: **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Follow DNS configuration instructions

### 5.2 Update Supabase
Add your custom domain to Supabase auth settings.

## Troubleshooting

### Build Fails
- Check Node.js version is 18+
- Verify all dependencies in package.json
- Check environment variables are set

### Authentication Issues
- Verify Supabase URL in environment variables
- Check domain is added to Supabase allowed origins
- Ensure environment variables are prefixed with NEXT_PUBLIC_

### Database Errors
- Run SQL scripts in Supabase
- Check RLS policies are enabled
- Verify user permissions

## Success Checklist ✅

- [ ] Code builds locally without errors
- [ ] Repository pushed to GitHub
- [ ] Netlify site deployed successfully
- [ ] Environment variables configured
- [ ] Supabase authentication configured
- [ ] Database tables created
- [ ] Site loads and functions work
- [ ] Authentication works (sign up/login)
- [ ] AI features work (question generation)
- [ ] Database operations work (saving attempts)

## Support

If you encounter issues:
1. Check Netlify build logs
2. Check browser console for errors
3. Verify environment variables
4. Test Supabase connection
