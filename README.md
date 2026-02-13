# AI Builder - Full-Stack AI Code Generator

A production-ready AI-powered website builder that generates complete full-stack applications from natural language prompts.

![AI Builder](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green) ![Clerk](https://img.shields.io/badge/Clerk-Auth-purple)

## 🚀 Features

- **AI-Powered Generation**: Generate complete Next.js applications using OpenAI GPT-4 models
- **Multiple AI Models**: GPT-4o, GPT-4 Turbo, GPT-4, GPT-3.5 Turbo
- **Clerk Authentication**: Secure user authentication with automatic user creation
- **Credit System**: Pay-per-use credit system with usage tracking
- **Code Editor**: File tree, syntax highlighting, and live preview
- **One-Click Deploy**: Deploy projects instantly
- **Dark Mode**: Built-in theme support
- **Responsive Design**: Mobile-first approach

## 📋 Prerequisites

Before you begin, ensure you have the following:

- **Node.js** 18.17 or later
- **Bun** (recommended) or npm
- **Clerk Account** - [Sign up free](https://clerk.com)
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)

## 🛠️ Installation

### Step 1: Clone or Download

```bash
# If you have the project files, navigate to the directory
cd ai-builder
```

### Step 2: Install Dependencies

```bash
# Using Bun (recommended)
bun install

# Or using npm
npm install
```

### Step 3: Environment Configuration

Create a `.env` file in the root directory:

```env
# ============================================
# Database Configuration
# ============================================
DATABASE_URL="file:./db/custom.db"

# ============================================
# Clerk Authentication (Required)
# ============================================
# Get these from: https://dashboard.clerk.com/
# 1. Go to your application
# 2. Navigate to API Keys
# 3. Copy the Publishable Key and Secret Key

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here

# ============================================
# OpenAI API (Required for AI Generation)
# ============================================
# Get your API key from: https://platform.openai.com/api-keys
# 1. Sign in to OpenAI Platform
# 2. Go to API Keys section
# 3. Create a new secret key

OPENAI_API_KEY=sk-your_openai_api_key_here

# ============================================
# Clerk URLs (Optional - defaults shown)
# ============================================
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

### Step 4: Database Setup

Initialize the SQLite database and seed pricing plans:

```bash
# Generate Prisma client
bun run db:generate

# Push database schema
bun run db:push

# Seed pricing plans (Free, Pro, Enterprise)
bunx tsx prisma/seed.ts
```

### Step 5: Start Development Server

```bash
bun run dev
```

The application will be available at `http://localhost:3000`

## 🔑 Getting Your API Keys

### Clerk Authentication Setup

1. **Create a Clerk Account**
   - Go to [clerk.com](https://clerk.com)
   - Click "Sign Up" and create your account

2. **Create a New Application**
   - In the Clerk Dashboard, click "Create Application"
   - Choose a name (e.g., "AI Builder")
   - Select your preferred sign-in options (Email, Google, GitHub, etc.)
   - Click "Create Application"

3. **Copy API Keys**
   - In your application dashboard, go to **API Keys**
   - Copy the following:
     - **Publishable Key** (starts with `pk_test_`)
     - **Secret Key** (starts with `sk_test_`)

4. **Configure Environment**
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
   CLERK_SECRET_KEY=sk_test_xxxxx
   ```

### OpenAI API Setup

1. **Create an OpenAI Account**
   - Go to [platform.openai.com](https://platform.openai.com)
   - Sign up or log in

2. **Add Payment Method** (Required for API access)
   - Go to Settings → Billing
   - Add a payment method
   - OpenAI offers pay-as-you-go pricing starting at $0.002/1K tokens

3. **Generate API Key**
   - Go to [API Keys](https://platform.openai.com/api-keys)
   - Click "Create new secret key"
   - Give it a name (e.g., "AI Builder")
   - Copy the key immediately (it won't be shown again)

4. **Configure Environment**
   ```env
   OPENAI_API_KEY=sk-xxxxx
   ```

## 📁 Project Structure

```
ai-builder/
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seeding
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── user/        # User management
│   │   │   ├── projects/    # Project CRUD
│   │   │   ├── generate/    # AI generation
│   │   │   ├── deploy/      # Deployment
│   │   │   └── plans/       # Pricing plans
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main application
│   ├── components/
│   │   └── ui/              # shadcn/ui components
│   ├── hooks/               # Custom hooks
│   └── lib/
│       ├── auth.ts          # Authentication utilities
│       ├── db.ts            # Database client
│       └── utils.ts         # Utility functions
├── public/                  # Static assets
├── .env                     # Environment variables
├── .env.example             # Environment template
└── package.json
```

## 💳 Credit System

### Credit Costs

| Model | Credits | Quality |
|-------|---------|---------|
| GPT-4o | 5 | Best quality, recommended |
| GPT-4 Turbo | 5 | Fast GPT-4 |
| GPT-4 | 5 | Standard GPT-4 |
| GPT-3.5 Turbo | 2 | Fast and economical |
| Deployment | 10 | Deploy to cloud |

### Pricing Plans

| Plan | Price | Credits | Features |
|------|-------|---------|----------|
| Free | $0 | 100/month | Basic models, 5 projects |
| Pro | $29 | 1,000/month | All models, unlimited projects |
| Enterprise | $99 | 5,000/month | Priority support, API access |

## 🎯 Usage

### Creating a Project

1. **Sign Up / Sign In**
   - Use the Clerk authentication modal
   - Choose your preferred sign-in method

2. **Create New Project**
   - Click "New Project" button
   - Enter a project name
   - Select an AI model
   - Describe your application in detail

3. **Example Prompt**
   ```
   Create a modern SaaS dashboard with:
   - User authentication with Clerk
   - Analytics charts using Recharts
   - Billing integration with Stripe
   - Settings page for user preferences
   - Dark/light mode toggle
   - Responsive design with Tailwind CSS
   ```

4. **View Generated Code**
   - Browse files in the file tree
   - View code with syntax highlighting
   - Download project as JSON
   - Deploy to cloud

### Best Practices for Prompts

- **Be Specific**: Include exact features, libraries, and components
- **Mention Tech Stack**: Specify Next.js 14, Tailwind, TypeScript
- **Include UI Details**: Describe layouts, colors, and interactions
- **List All Pages**: Dashboard, Settings, Auth, etc.

## 🔧 Available Scripts

```bash
# Development
bun run dev          # Start dev server on port 3000

# Database
bun run db:push      # Push schema changes to database
bun run db:generate  # Generate Prisma client
bun run db:migrate   # Run migrations
bun run db:reset     # Reset database (deletes all data)

# Linting
bun run lint         # Run ESLint

# Production
bun run build        # Build for production
bun run start        # Start production server
```

## 🐛 Troubleshooting

### Common Issues

#### "Clerk Publishable Key not valid"
- Ensure your `.env` file has the correct keys
- Restart the development server after updating `.env`
- Verify the key starts with `pk_test_` or `pk_live_`

#### "OpenAI API Error"
- Verify your API key is correct
- Ensure you have credits in your OpenAI account
- Check that the key starts with `sk-`

#### "Database Error"
- Run `bun run db:push` to sync the schema
- Run `bunx tsx prisma/seed.ts` to seed plans
- Check `DATABASE_URL` in `.env`

#### "Insufficient Credits"
- Users start with 100 credits
- GPT-4 models require 5 credits
- GPT-3.5 Turbo requires 2 credits
- Check your credit balance in the dashboard

### Reset Database

```bash
bunx prisma db push --force-reset
bunx tsx prisma/seed.ts
```

## 🔒 Security Notes

- Never commit `.env` file to version control
- Keep your OpenAI API key secure
- Use environment variables for all secrets
- Enable rate limiting in production
- Review generated code before deployment

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙋 Support

- **Documentation**: This README
- **Issues**: Open an issue in the repository
- **Clerk Docs**: [clerk.com/docs](https://clerk.com/docs)
- **OpenAI Docs**: [platform.openai.com/docs](https://platform.openai.com/docs)

---

Built with ❤️ using Next.js, Clerk, and OpenAI
