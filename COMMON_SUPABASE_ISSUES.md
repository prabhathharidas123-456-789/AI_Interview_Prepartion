# 🔧 Common Supabase Issues & Solutions

## Issue 1: "I don't see any projects in Supabase"

### Possible Causes:
1. **Not logged in** - You might have been logged out
2. **Wrong account** - Signed up with different email/GitHub account
3. **Wrong organization** - Projects are in different organization
4. **Project creation failed** - Creation process didn't complete

### Solutions:
1. **Check login status:**
   - Go to https://supabase.com/dashboard
   - Look for your profile picture in top-right corner
   - If not logged in, click "Sign in"

2. **Verify account:**
   - Make sure you're using the same GitHub account or email
   - Check if you have multiple GitHub accounts

3. **Check organization:**
   - Look at organization dropdown (top-left)
   - Switch between organizations if you have multiple

4. **Create new project:**
   - Click "New project" button
   - Follow the creation steps carefully

## Issue 2: "Project creation keeps failing"

### Solutions:
1. **Try different project name:**
   \`\`\`
   Instead of: codeprep-ai
   Try: codeprep-ai-2024
   Or: my-codeprep-app
   \`\`\`

2. **Choose different region:**
   - Try US East (Virginia) - most stable
   - Avoid regions with high load

3. **Check internet connection:**
   - Ensure stable internet
   - Try different browser
   - Disable VPN if using one

4. **Clear browser cache:**
   - Clear cookies and cache
   - Try incognito/private mode

## Issue 3: "Can't find API keys"

### Step-by-step to find keys:
1. Go to your project dashboard
2. Click "Settings" (gear icon) in left sidebar
3. Click "API" in the settings menu
4. You should see:
   - Project URL
   - anon public key
   - service_role key

### If you don't see API section:
- Make sure project is fully created (green "Active" status)
- Wait a few minutes and refresh
- Try different browser

## Issue 4: "Environment variables not working"

### Common mistakes:
1. **Missing NEXT_PUBLIC_ prefix:**
   \`\`\`bash
   ❌ SUPABASE_URL=...
   ✅ NEXT_PUBLIC_SUPABASE_URL=...
   \`\`\`

2. **Wrong file location:**
   \`\`\`bash
   ❌ .env
   ✅ .env.local (for local development)
   \`\`\`

3. **Not restarting dev server:**
   \`\`\`bash
   # After adding env vars, restart:
   npm run dev
   \`\`\`

## Issue 5: "Authentication not working"

### Check these settings:
1. **Site URL in Supabase:**
   - Go to Authentication → URL Configuration
   - Add: `http://localhost:3000` (for local)
   - Add: `https://your-app.vercel.app` (for production)

2. **Redirect URLs:**
   - Add: `http://localhost:3000/**`
   - Add: `https://your-app.vercel.app/**`

## Issue 6: "Database tables don't exist"

### Solution:
1. Go to SQL Editor in Supabase
2. Run the table creation scripts
3. Check Table Editor to verify tables exist

## Quick Diagnostic Checklist

### ✅ Account & Project
- [ ] Can access https://supabase.com/dashboard
- [ ] Can see your project listed
- [ ] Project status shows "Active" (green)
- [ ] Can access project settings

### ✅ API Configuration
- [ ] Can see Settings → API page
- [ ] Project URL is visible
- [ ] Anon key is visible and starts with "eyJ"
- [ ] URL format: https://[id].supabase.co

### ✅ Environment Variables
- [ ] Variables start with NEXT_PUBLIC_
- [ ] Saved in correct file (.env.local)
- [ ] Development server restarted
- [ ] No extra spaces or quotes

### ✅ Authentication Setup
- [ ] Site URL configured in Supabase
- [ ] Redirect URLs configured
- [ ] Email auth enabled

## Still Having Issues?

### Get Help:
1. **Supabase Discord:** https://discord.supabase.com
2. **Documentation:** https://supabase.com/docs
3. **GitHub Issues:** https://github.com/supabase/supabase/issues
4. **Status Page:** https://status.supabase.com

### Before asking for help, provide:
- Your project URL (without API keys!)
- Error messages (screenshots)
- Browser console errors
- Steps you've already tried
