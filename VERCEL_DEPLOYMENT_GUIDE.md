# 🚀 Complete Vercel Deployment Guide

## 🎯 Quick Start (5 minutes)

### Step 1: Prepare Your Code
\`\`\`bash
# Run the deployment script
chmod +x deploy.sh
./deploy.sh
\`\`\`

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click **"New Project"**
4. Import your repository
5. Add environment variables (see below)
6. Click **"Deploy"**

### Step 3: Environment Variables
Add these in Vercel dashboard:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
\`\`\`

## 📋 Detailed Steps

### 1. Pre-deployment Checklist
- [ ] Node.js 18+ installed
- [ ] Code pushed to GitHub
- [ ] Supabase project created
- [ ] Environment variables ready
- [ ] Build test passes locally

### 2. Test Build Locally
\`\`\`bash
npm run build
npm start
\`\`\`
Visit http://localhost:3000 to verify everything works.

### 3. Push to GitHub
\`\`\`bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
\`\`\`

### 4. Deploy on Vercel

#### Option A: Dashboard (Recommended)
1. **Sign up:** Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. **New Project:** Click "New Project" button
3. **Import Repository:** Select your `codeprep-ai` repository
4. **Configure:**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: **./** (default)
   - Build Command: **npm run build** (auto-detected)
   - Output Directory: **.next** (auto-detected)
5. **Environment Variables:** Add the required variables
6. **Deploy:** Click "Deploy" button

#### Option B: Vercel CLI
\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
\`\`\`

### 5. Configure Environment Variables

In Vercel dashboard → Project Settings → Environment Variables:

| Name | Value | Environment |
|------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project-id.supabase.co` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIs...` | Production, Preview, Development |

### 6. Configure Supabase

#### Update Authentication URLs
1. Go to Supabase dashboard
2. **Authentication** → **URL Configuration**
3. **Site URL:** Add your Vercel domain
   \`https://your-app-name.vercel.app\`
4. **Redirect URLs:** Add
   \`https://your-app-name.vercel.app/**\`
   \`https://*-your-username.vercel.app/**\` (for preview deployments)

#### Set up Database (if not done)
1. Go to **SQL Editor**
2. Run `scripts/create-tables.sql`
3. Run `scripts/create-functions.sql`
4. Verify tables in **Table Editor**

## 🔧 Advanced Configuration

### Custom Domain
1. **Add Domain:** Project Settings → Domains → Add
2. **Configure DNS:** Follow Vercel's instructions
3. **Update Supabase:** Add custom domain to auth settings

### Performance Optimization
- **Automatic:** Vercel optimizes Next.js apps automatically
- **Edge Functions:** Enabled by default
- **Image Optimization:** Built-in
- **CDN:** Global distribution included

### Monitoring
- **Analytics:** Enable in Project Settings
- **Error Tracking:** Built-in error monitoring
- **Performance:** Core Web Vitals tracking

## 🐛 Troubleshooting

### Build Errors
**Error:** `Module not found` or `Type errors`
**Solution:**
\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

### Environment Variables Not Working
**Error:** `Missing Supabase configuration`
**Solution:**
1. Check variable names have `NEXT_PUBLIC_` prefix
2. Verify values are correct (no extra spaces)
3. Redeploy after adding variables

### Authentication Issues
**Error:** `Invalid redirect URL`
**Solution:**
1. Add your Vercel domain to Supabase auth settings
2. Include both main domain and preview domains
3. Use `/**` wildcard for redirect URLs

### Database Connection Issues
**Error:** `Table doesn't exist`
**Solution:**
1. Run SQL scripts in Supabase dashboard
2. Check RLS policies are enabled
3. Verify user permissions

## 📊 Post-Deployment Checklist

### ✅ Functionality Test
- [ ] Homepage loads correctly
- [ ] User registration works
- [ ] User login works
- [ ] AI question generation works
- [ ] Code practice mode works
- [ ] Mock interview mode works
- [ ] Question library works
- [ ] Database operations work

### ✅ Performance Check
- [ ] Page load times < 3 seconds
- [ ] Core Web Vitals are good
- [ ] Mobile responsiveness works
- [ ] Dark/light mode toggle works

### ✅ Security Verification
- [ ] HTTPS enabled (automatic)
- [ ] Environment variables secure
- [ ] Database RLS policies active
- [ ] No sensitive data in client code

## 🚀 Going Live

### 1. Final Testing
Test all features on your live Vercel URL before sharing.

### 2. Custom Domain (Optional)
Set up a custom domain for a professional look.

### 3. Monitoring Setup
Enable Vercel Analytics and set up error monitoring.

### 4. Share Your App
Your CodePrep AI app is now live and ready to help developers prepare for coding interviews!

## 📞 Support

### Getting Help
- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Supabase Docs:** [supabase.com/docs](https://supabase.com/docs)

### Common Resources
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Next.js GitHub](https://github.com/vercel/next.js)
- [Supabase Discord](https://discord.supabase.com)

---

🎉 **Congratulations!** Your CodePrep AI app is now deployed on Vercel and ready to help developers ace their coding interviews!
