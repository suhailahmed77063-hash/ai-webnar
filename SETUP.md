# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1️⃣ Get Clerk Keys (2 min)

1. Go to [clerk.com](https://clerk.com) → Sign Up
2. Create a new application
3. Copy API keys from Dashboard → API Keys

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
```

### 2️⃣ Get OpenAI Key (1 min)

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy the key (starts with `sk-`)

```
OPENAI_API_KEY=sk-xxxxx
```

### 3️⃣ Configure Environment (1 min)

Create `.env` file in project root:

```env
DATABASE_URL="file:./db/custom.db"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key
CLERK_SECRET_KEY=sk_test_your_key
OPENAI_API_KEY=sk-your_openai_key
```

### 4️⃣ Initialize Database (30 sec)

```bash
bun run db:push
bunx tsx prisma/seed.ts
```

### 5️⃣ Start Server (30 sec)

```bash
bun run dev
```

Open http://localhost:3000 in your browser!

---

## 📱 What You Get

- ✅ User Authentication (Clerk)
- ✅ AI Code Generation (OpenAI GPT-4)
- ✅ Credit System (100 free credits)
- ✅ Code Editor with Preview
- ✅ Project Management
- ✅ Dark Mode

## 💰 Credit Costs

| Action | Credits |
|--------|---------|
| GPT-4o Generation | 5 |
| GPT-4 Generation | 5 |
| GPT-3.5 Generation | 2 |
| Deploy Project | 10 |

## 🔗 Useful Links

- [Clerk Dashboard](https://dashboard.clerk.com)
- [OpenAI Platform](https://platform.openai.com)
- [OpenAI API Keys](https://platform.openai.com/api-keys)

---

Need help? Check the full [README.md](./README.md) for detailed documentation.
