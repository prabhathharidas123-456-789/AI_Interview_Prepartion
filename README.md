# 🚀 CodePrep AI - Coding Interview Preparation Platform

An AI-powered platform for coding interview preparation with personalized questions, real-time feedback, and mock interviews.

## ✨ Features

- 🤖 **AI-Generated Questions** - Powered by Google Gemini AI
- 💻 **Interactive Code Editor** - Practice with syntax highlighting
- 📊 **Progress Tracking** - Monitor your improvement over time
- 🎯 **Mock Interviews** - AI-powered interview simulations
- 📚 **Question Library** - Review your past attempts
- 🔐 **Secure Authentication** - Powered by Supabase
- 🌙 **Dark/Light Mode** - Comfortable coding experience

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui components
- **Backend:** Supabase (Authentication + Database)
- **AI:** Google Gemini API
- **Deployment:** Vercel
- **Database:** PostgreSQL (via Supabase)

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/codeprep-ai&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY)

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Vercel account (for deployment)

## 🔧 Local Development Setup

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/yourusername/codeprep-ai.git
cd codeprep-ai
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Set up environment variables
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` with your Supabase credentials:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
\`\`\`

### 4. Set up Supabase database
1. Go to your Supabase dashboard
2. Run the SQL scripts from `scripts/` folder:
   - `scripts/create-tables.sql`
   - `scripts/create-functions.sql`

### 5. Run the development server
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

#### Option 1: One-Click Deploy
Click the "Deploy with Vercel" button above.

#### Option 2: Manual Deploy
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

#### Option 3: Vercel CLI
\`\`\`bash
npm i -g vercel
vercel login
vercel --prod
\`\`\`

### Environment Variables for Production
Add these in your Vercel dashboard:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
\`\`\`

## 🗄️ Database Setup

### Supabase Configuration
1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings → API to get your credentials
3. Run the SQL scripts to create tables and functions
4. Configure authentication URLs in Supabase dashboard

### Required Tables
- `user_profiles` - User information and statistics
- `question_attempts` - Practice session records

## 🔐 Authentication Setup

### Supabase Auth Configuration
1. Go to Authentication → URL Configuration
2. Add your domains:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/**`

## 📱 Features Overview

### 🏠 Dashboard
- Personal statistics and progress tracking
- Quick access to practice modes
- Recent activity overview

### 💻 Practice Mode
- AI-generated coding questions
- Multiple difficulty levels
- Real-time code analysis and feedback

### 🎯 Mock Interviews
- Simulated technical interviews
- Timestamped notes and remarks
- AI-powered feedback on responses

### 📚 Question Library
- Review past attempts
- Filter by difficulty and topic
- Track improvement over time

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 [Documentation](https://github.com/yourusername/codeprep-ai/wiki)
- 🐛 [Report Issues](https://github.com/yourusername/codeprep-ai/issues)
- 💬 [Discussions](https://github.com/yourusername/codeprep-ai/discussions)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [Vercel](https://vercel.com/) - Deployment platform
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Google Gemini](https://ai.google.dev/) - AI-powered question generation

---

Made with ❤️ for developers preparing for coding interviews.
