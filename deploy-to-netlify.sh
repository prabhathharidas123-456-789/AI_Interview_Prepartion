#!/bin/bash

echo "🚀 CodePrep AI - Netlify Deployment Script"
echo "=========================================="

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
git commit -m "Configure for Netlify deployment - $(date)"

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
echo "🌐 Next steps:"
echo "1. Go to https://netlify.com"
echo "2. Click 'New site from Git'"
echo "3. Choose GitHub and select your repository"
echo "4. Use these build settings:"
echo "   - Build command: npm run build"
echo "   - Publish directory: out"
echo "   - Node version: 18"
echo "5. Add environment variables in Netlify dashboard"
echo ""
echo "🔧 Environment variables to add:"
echo "   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url"
echo "   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key"
