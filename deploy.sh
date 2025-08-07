#!/bin/bash

echo "🚀 CodePrep AI - Vercel Deployment Script"
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

print_success "Node.js version check passed: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed."
    exit 1
fi

# Install dependencies
print_status "Installing dependencies..."
if npm install; then
    print_success "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Run type check
print_status "Running type check..."
if npm run type-check; then
    print_success "Type check passed"
else
    print_warning "Type check failed, but continuing..."
fi

# Test build
print_status "Testing build..."
if npm run build; then
    print_success "Build test passed"
else
    print_error "Build failed. Please fix errors before deploying."
    exit 1
fi

# Check if git is initialized
if [ ! -d ".git" ]; then
    print_status "Initializing Git repository..."
    git init
    git branch -M main
    print_success "Git repository initialized"
else
    print_success "Git repository already exists"
fi

# Add all files
print_status "Adding files to Git..."
git add .

# Commit changes
print_status "Committing changes..."
if git commit -m "Deploy to Vercel - $(date)"; then
    print_success "Changes committed"
else
    print_warning "No changes to commit or commit failed"
fi

# Check if remote exists
if ! git remote get-url origin > /dev/null 2>&1; then
    print_warning "No Git remote found."
    echo ""
    echo "Please add your GitHub repository:"
    echo "  git remote add origin https://github.com/yourusername/codeprep-ai.git"
    echo "  git push -u origin main"
    echo ""
else
    print_status "Pushing to GitHub..."
    if git push origin main; then
        print_success "Code pushed to GitHub successfully!"
    else
        print_error "Failed to push to GitHub"
        exit 1
    fi
fi

echo ""
echo "🌐 Next steps for Vercel deployment:"
echo "======================================"
echo ""
echo "1. Go to https://vercel.com"
echo "2. Sign up/Login with GitHub"
echo "3. Click 'New Project'"
echo "4. Import your GitHub repository"
echo "5. Vercel will auto-detect Next.js settings"
echo "6. Add environment variables:"
echo "   - NEXT_PUBLIC_SUPABASE_URL"
echo "   - NEXT_PUBLIC_SUPABASE_ANON_KEY"
echo "7. Click 'Deploy'"
echo ""
echo "🔧 Or use Vercel CLI:"
echo "   npm i -g vercel"
echo "   vercel login"
echo "   vercel --prod"
echo ""
echo "📋 Don't forget to:"
echo "   - Set up your Supabase project"
echo "   - Run the SQL scripts for database tables"
echo "   - Configure authentication URLs in Supabase"
echo ""
print_success "Deployment preparation complete! 🎉"
