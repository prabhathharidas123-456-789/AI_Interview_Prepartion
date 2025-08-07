#!/bin/bash

echo "🚀 CodePrep AI - Vercel Deployment Script"
echo "========================================"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git branch -M main
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo "📦 Adding files to Git..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Configure for Vercel deployment - $(date)"

# Check if remote exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "⚠️  No Git remote found. Please add your GitHub repository:"
    echo "   git remote add origin https://github.com/yourusername/codeprep-ai.git"
    echo "   Then run: git push -u origin main"
else
    echo "🔄 Pushing to GitHub..."
    git push origin main
    echo "✅ Code pushed to GitHub successfully!"
fi

echo ""
echo "🌐 Next steps for Vercel deployment:"
echo "1. Go to https://vercel.com"
echo "2. Click 'New Project'"
echo "3. Import your GitHub repository"
echo "4. Vercel will auto-detect Next.js settings"
echo "5. Add environment variables:"
echo "   - NEXT_PUBLIC_SUPABASE_URL"
echo "   - NEXT_PUBLIC_SUPABASE_ANON_KEY"
echo "6. Click 'Deploy'"
echo ""
echo "🔧 Or use Vercel CLI:"
echo "   npm i -g vercel"
echo "   vercel login"
echo "   vercel --prod"
